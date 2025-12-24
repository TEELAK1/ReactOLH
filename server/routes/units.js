const express = require('express');
const {
    getUnits,
    getUnit,
    createUnit,
    updateUnit,
    deleteUnit
} = require('../controllers/units');

// Include other resource routers
const lessonRouter = require('./lessons');

const router = express.Router({ mergeParams: true });

const { protect, authorize } = require('../middleware/auth');

// Re-route into other resource routers
router.use('/:unitId/lessons', lessonRouter);

router
    .route('/')
    .get(getUnits)
    .post(protect, authorize('instructor', 'admin'), createUnit);

router
    .route('/:id')
    .get(getUnit)
    .put(protect, authorize('instructor', 'admin'), updateUnit)
    .delete(protect, authorize('instructor', 'admin'), deleteUnit);

module.exports = router;
