const Unit = require('../models/Unit');
const Lesson = require('../models/Lesson');
const Course = require('../models/Course');

// @desc    Get units for a course
// @route   GET /api/v1/courses/:courseId/units
// @access  Public
exports.getUnits = async (req, res) => {
    try {
        const units = await Unit.find({ course: req.params.courseId }).sort('order');

        res.status(200).json({
            success: true,
            count: units.length,
            data: units
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Get single unit with its lessons
// @route   GET /api/v1/units/:id
// @access  Public
exports.getUnit = async (req, res) => {
    try {
        const unit = await Unit.findById(req.params.id);
        if (!unit) {
            return res.status(404).json({ success: false, error: 'Unit not found' });
        }

        const lessons = await Lesson.find({ unit: req.params.id }).sort('order');

        res.status(200).json({
            success: true,
            data: {
                ...unit.toObject(),
                lessons
            }
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Create unit
// @route   POST /api/v1/courses/:courseId/units
// @access  Private (Instructor/Admin)
exports.createUnit = async (req, res) => {
    try {
        req.body.course = req.params.courseId;

        // Check course ownership
        const course = await Course.findById(req.params.courseId);
        if (!course) {
            return res.status(404).json({ success: false, error: 'Course not found' });
        }

        if (course.instructor.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(401).json({ success: false, error: 'Not authorized' });
        }

        const unit = await Unit.create(req.body);

        res.status(201).json({
            success: true,
            data: unit
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Update unit
// @route   PUT /api/v1/units/:id
// @access  Private
exports.updateUnit = async (req, res) => {
    try {
        let unit = await Unit.findById(req.params.id);
        if (!unit) {
            return res.status(404).json({ success: false, error: 'Unit not found' });
        }

        // Auth check (instructor of course)
        const course = await Course.findById(unit.course);
        if (course.instructor.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(401).json({ success: false, error: 'Not authorized' });
        }

        unit = await Unit.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({ success: true, data: unit });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Delete unit
// @route   DELETE /api/v1/units/:id
// @access  Private
exports.deleteUnit = async (req, res) => {
    try {
        const unit = await Unit.findById(req.params.id);
        if (!unit) {
            return res.status(404).json({ success: false, error: 'Unit not found' });
        }

        // Auth check
        const course = await Course.findById(unit.course);
        if (course.instructor.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(401).json({ success: false, error: 'Not authorized' });
        }

        await unit.deleteOne();

        // Also delete associated lessons
        await Lesson.deleteMany({ unit: req.params.id });

        res.status(200).json({ success: true, data: {} });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
