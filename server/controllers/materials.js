const Material = require('../models/Material');
const Lesson = require('../models/Lesson');
const Course = require('../models/Course');

// @desc    Add material to lesson
// @route   POST /api/v1/lessons/:lessonId/materials
// @access  Private (Instructor/Admin)
exports.addMaterial = async (req, res) => {
    try {
        req.body.lesson = req.params.lessonId;

        const lesson = await Lesson.findById(req.params.lessonId);
        if (!lesson) {
            return res.status(404).json({ success: false, error: 'Lesson not found' });
        }

        // Auth check
        const course = await Course.findById(lesson.course);
        if (course.instructor.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(401).json({ success: false, error: 'Not authorized' });
        }

        const material = await Material.create(req.body);

        res.status(201).json({
            success: true,
            data: material
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Delete material
// @route   DELETE /api/v1/materials/:id
// @access  Private
exports.deleteMaterial = async (req, res) => {
    try {
        const material = await Material.findById(req.params.id);
        if (!material) {
            return res.status(404).json({ success: false, error: 'Material not found' });
        }

        const lesson = await Lesson.findById(material.lesson);
        const course = await Course.findById(lesson.course);
        if (course.instructor.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(401).json({ success: false, error: 'Not authorized' });
        }

        await material.deleteOne();

        res.status(200).json({ success: true, data: {} });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
