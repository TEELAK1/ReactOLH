const express = require('express');
const {
    enrollCourse,
    getMyEnrollments,
    updateProgress,
    getEnrollment
} = require('../controllers/enrollments');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

router.use(protect); // All routes require authentication

router.route('/')
    .post(authorize('student'), enrollCourse);

router.route('/my-courses')
    .get(authorize('student'), getMyEnrollments);

router.route('/:id')
    .get(getEnrollment);

router.route('/:id/progress')
    .put(authorize('student'), updateProgress);

module.exports = router;
