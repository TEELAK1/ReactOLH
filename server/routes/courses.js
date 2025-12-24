const express = require('express');
const {
    getCourses,
    getCourse,
    createCourse,
    updateCourse,
    deleteCourse,
    getInstructorCourses
} = require('../controllers/courses');

const { protect, authorize } = require('../middleware/auth');

// Include other resource routers
const unitRouter = require('./units');
const quizRouter = require('./quizzes');

const router = express.Router();

// Re-route into other resource routers
router.use('/:courseId/units', unitRouter);
router.use('/:courseId/quiz', quizRouter);

router.route('/')
    .get(getCourses)
    .post(protect, authorize('instructor', 'admin'), createCourse);

router.route('/instructor/my-courses')
    .get(protect, authorize('instructor', 'admin'), getInstructorCourses);

router.route('/:id')
    .get(getCourse)
    .put(protect, authorize('instructor', 'admin'), updateCourse)
    .delete(protect, authorize('instructor', 'admin'), deleteCourse);

module.exports = router;
