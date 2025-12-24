const Lesson = require('../models/Lesson');
const Unit = require('../models/Unit');
const Course = require('../models/Course');
const Material = require('../models/Material');
const Question = require('../models/Question');

// @desc    Get lessons for a unit
// @route   GET /api/v1/units/:unitId/lessons
// @access  Public
exports.getLessons = async (req, res) => {
    try {
        const lessons = await Lesson.find({ unit: req.params.unitId }).sort('order');

        res.status(200).json({
            success: true,
            count: lessons.length,
            data: lessons
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Get single lesson with its materials and questions
// @route   GET /api/v1/lessons/:id
// @access  Private (Enrolled students/Admin/Instructor)
exports.getLesson = async (req, res) => {
    try {
        const lesson = await Lesson.findById(req.params.id);
        if (!lesson) {
            return res.status(404).json({ success: false, error: 'Lesson not found' });
        }

        const [materials, questions] = await Promise.all([
            Material.find({ lesson: req.params.id }),
            Question.find({ parent: req.params.id, parentModel: 'Lesson' })
        ]);

        res.status(200).json({
            success: true,
            data: {
                ...lesson.toObject(),
                materials,
                questions
            }
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Create lesson
// @route   POST /api/v1/units/:unitId/lessons
// @access  Private (Instructor/Admin)
exports.createLesson = async (req, res) => {
    try {
        req.body.unit = req.params.unitId;

        const unit = await Unit.findById(req.params.unitId);
        if (!unit) {
            return res.status(404).json({ success: false, error: 'Unit not found' });
        }

        req.body.course = unit.course;

        // Auth check
        const course = await Course.findById(unit.course);
        if (course.instructor.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(401).json({ success: false, error: 'Not authorized' });
        }

        const lesson = await Lesson.create(req.body);

        // Increment totalLessons on course
        await Course.findByIdAndUpdate(unit.course, { $inc: { totalLessons: 1 } });

        res.status(201).json({
            success: true,
            data: lesson
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Update lesson
// @route   PUT /api/v1/lessons/:id
// @access  Private
exports.updateLesson = async (req, res) => {
    try {
        let lesson = await Lesson.findById(req.params.id);
        if (!lesson) {
            return res.status(404).json({ success: false, error: 'Lesson not found' });
        }

        // Auth check
        const course = await Course.findById(lesson.course);
        if (course.instructor.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(401).json({ success: false, error: 'Not authorized' });
        }

        lesson = await Lesson.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true
        });

        res.status(200).json({ success: true, data: lesson });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Delete lesson
// @route   DELETE /api/v1/lessons/:id
// @access  Private
exports.deleteLesson = async (req, res) => {
    try {
        const lesson = await Lesson.findById(req.params.id);
        if (!lesson) {
            return res.status(404).json({ success: false, error: 'Lesson not found' });
        }

        const course = await Course.findById(lesson.course);
        if (course.instructor.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(401).json({ success: false, error: 'Not authorized' });
        }

        await lesson.deleteOne();

        // Decrement totalLessons
        await Course.findByIdAndUpdate(lesson.course, { $inc: { totalLessons: -1 } });

        // Cleanup materials and questions
        await Material.deleteMany({ lesson: req.params.id });
        await Question.deleteMany({ parent: req.params.id, parentModel: 'Lesson' });

        res.status(200).json({ success: true, data: {} });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
