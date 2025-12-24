const Quiz = require('../models/Quiz');
const Question = require('../models/Question');
const Course = require('../models/Course');

// @desc    Get quiz for a course
// @route   GET /api/v1/courses/:courseId/quiz
// @access  Private
exports.getCourseQuiz = async (req, res) => {
    try {
        const quiz = await Quiz.findOne({ course: req.params.courseId });
        if (!quiz) {
            return res.status(200).json({ success: true, data: null });
        }

        const questions = await Question.find({ parent: quiz._id, parentModel: 'Quiz' });

        res.status(200).json({
            success: true,
            data: {
                ...quiz.toObject(),
                questions
            }
        });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Create/Update course quiz
// @route   POST /api/v1/courses/:courseId/quiz
// @access  Private (Instructor/Admin)
exports.upsertQuiz = async (req, res) => {
    try {
        const course = await Course.findById(req.params.courseId);
        if (!course) {
            return res.status(404).json({ success: false, error: 'Course not found' });
        }

        // Auth check
        if (course.instructor.toString() !== req.user.id && req.user.role !== 'admin') {
            return res.status(401).json({ success: false, error: 'Not authorized' });
        }

        let quiz = await Quiz.findOne({ course: req.params.courseId });

        if (quiz) {
            quiz = await Quiz.findByIdAndUpdate(quiz._id, req.body, { new: true });
        } else {
            req.body.course = req.params.courseId;
            quiz = await Quiz.create(req.body);
        }

        res.status(200).json({ success: true, data: quiz });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Add question to Lesson or Quiz
// @route   POST /api/v1/questions
// @access  Private
exports.addQuestion = async (req, res) => {
    try {
        const question = await Question.create(req.body);
        res.status(201).json({ success: true, data: question });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};

// @desc    Delete question
// @route   DELETE /api/v1/questions/:id
// @access  Private
exports.deleteQuestion = async (req, res) => {
    try {
        await Question.findByIdAndDelete(req.params.id);
        res.status(200).json({ success: true, data: {} });
    } catch (err) {
        res.status(400).json({ success: false, error: err.message });
    }
};
