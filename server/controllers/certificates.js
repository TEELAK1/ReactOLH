const Certificate = require('../models/Certificate');
const Enrollment = require('../models/Enrollment');
const crypto = require('crypto');

// @desc    Get all eligible enrollments for certificate (progress 100%)
// @route   GET /api/v1/certificates/eligible
// @access  Private/Admin
exports.getEligibleEnrollments = async (req, res, next) => {
    try {
        // Find enrollments with 100% progress
        const enrollments = await Enrollment.find({ progress: 100 })
            .populate('student', 'name email')
            .populate('course', 'title');

        // Filter out those that already have a certificate
        const issuedCertificates = await Certificate.find().select('enrollment');
        const issuedEnrollmentIds = issuedCertificates.map(c => c.enrollment.toString());

        const eligible = enrollments.filter(e => !issuedEnrollmentIds.includes(e._id.toString()));

        res.status(200).json({
            success: true,
            count: eligible.length,
            data: eligible
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Issue a certificate
// @route   POST /api/v1/certificates
// @access  Private/Admin
exports.issueCertificate = async (req, res, next) => {
    try {
        const { enrollmentId } = req.body;

        const enrollment = await Enrollment.findById(enrollmentId);
        if (!enrollment) {
            return res.status(404).json({ success: false, error: 'Enrollment not found' });
        }

        if (enrollment.progress < 100) {
            return res.status(400).json({ success: false, error: 'Course not completed yet' });
        }

        // Check if already issued
        const existingCert = await Certificate.findOne({ enrollment: enrollmentId });
        if (existingCert) {
            return res.status(400).json({ success: false, error: 'Certificate already issued' });
        }

        // Generate unique certificate ID
        const certificateId = 'CERT-' + crypto.randomBytes(4).toString('hex').toUpperCase();

        const certificate = await Certificate.create({
            student: enrollment.student,
            course: enrollment.course,
            enrollment: enrollmentId,
            certificateId,
            issuedBy: req.user.id
        });

        res.status(201).json({
            success: true,
            data: certificate
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Get all issued certificates
// @route   GET /api/v1/certificates
// @access  Private/Admin
exports.getCertificates = async (req, res, next) => {
    try {
        const certificates = await Certificate.find()
            .populate('student', 'name email')
            .populate('course', 'title')
            .populate('issuedBy', 'name');

        res.status(200).json({
            success: true,
            count: certificates.length,
            data: certificates
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
