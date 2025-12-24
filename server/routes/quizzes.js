const express = require('express');
const {
    getCourseQuiz,
    upsertQuiz,
    addQuestion,
    deleteQuestion
} = require('../controllers/quizzes');

const router = express.Router({ mergeParams: true });

const { protect, authorize } = require('../middleware/auth');

router
    .route('/')
    .get(protect, getCourseQuiz)
    .post(protect, authorize('instructor', 'admin'), upsertQuiz);

module.exports = router;
