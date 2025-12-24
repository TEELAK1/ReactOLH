const express = require('express');
const {
    getLessons,
    getLesson,
    createLesson,
    updateLesson,
    deleteLesson
} = require('../controllers/lessons');

const { addMaterial, deleteMaterial } = require('../controllers/materials');
const { addQuestion, deleteQuestion } = require('../controllers/quizzes');

const router = express.Router({ mergeParams: true });

const { protect, authorize } = require('../middleware/auth');

router
    .route('/')
    .get(getLessons)
    .post(protect, authorize('instructor', 'admin'), createLesson);

router
    .route('/:id')
    .get(protect, getLesson)
    .put(protect, authorize('instructor', 'admin'), updateLesson)
    .delete(protect, authorize('instructor', 'admin'), deleteLesson);

// Nested routes for materials and questions
router.post('/:lessonId/materials', protect, authorize('instructor', 'admin'), addMaterial);
router.delete('/materials/:id', protect, authorize('instructor', 'admin'), deleteMaterial);

router.post('/questions', protect, authorize('instructor', 'admin'), addQuestion);
router.delete('/questions/:id', protect, authorize('instructor', 'admin'), deleteQuestion);

module.exports = router;
