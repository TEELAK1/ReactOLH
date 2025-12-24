const Enrollment = require('../models/Enrollment');
const Course = require('../models/Course');

// @desc    Enroll in a course
// @route   POST /api/v1/enrollments
// @access  Private (Student)
exports.enrollCourse = async (req, res) => {
    try {
        const { courseId } = req.body;

        // Check if course exists
        const course = await Course.findById(courseId);
        if (!course) {
            return res.status(404).json({ success: false, error: 'Course not found' });
        }

        // Check if already enrolled
        const existingEnrollment = await Enrollment.findOne({
            student: req.user.id,
            course: courseId
        });

        if (existingEnrollment) {
            return res.status(400).json({ success: false, error: 'Already enrolled in this course' });
        }

        // Create enrollment
        const enrollment = await Enrollment.create({
            student: req.user.id,
            course: courseId
        });

        // Increment student count on course
        await Course.findByIdAndUpdate(courseId, {
            $inc: { students: 1 }
        });

        res.status(201).json({
            success: true,
            data: enrollment
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Get student's enrolled courses
// @route   GET /api/v1/enrollments/my-courses
// @access  Private (Student)
exports.getMyEnrollments = async (req, res) => {
    try {
        const enrollments = await Enrollment.find({ student: req.user.id })
            .populate({
                path: 'course',
                populate: {
                    path: 'instructor',
                    select: 'name'
                }
            })
            .sort('-enrolledAt');

        res.status(200).json({
            success: true,
            count: enrollments.length,
            data: enrollments
        });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};

// @desc    Update course progress
// @route   PUT /api/v1/enrollments/:id/progress
// @access  Private (Student)
exports.updateProgress = async (req, res) => {
    try {
        const { progress, completedLessons } = req.body;

        let enrollment = await Enrollment.findById(req.params.id);

        if (!enrollment) {
            return res.status(404).json({ success: false, error: 'Enrollment not found' });
        }

        // Make sure user owns this enrollment
        if (enrollment.student.toString() !== req.user.id) {
            return res.status(401).json({ success: false, error: 'Not authorized' });
        }

        enrollment = await Enrollment.findByIdAndUpdate(
            req.params.id,
            { progress, completedLessons, lastAccessed: Date.now() },
            { new: true, runValidators: true }
        );

        res.status(200).json({
            success: true,
            data: enrollment
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Get enrollment details
// @route   GET /api/v1/enrollments/:id
// @access  Private
exports.getEnrollment = async (req, res) => {
    try {
        const enrollment = await Enrollment.findById(req.params.id)
            .populate('course')
            .populate('student', 'name email');

        if (!enrollment) {
            return res.status(404).json({ success: false, error: 'Enrollment not found' });
        }

        res.status(200).json({
            success: true,
            data: enrollment
        });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
};
