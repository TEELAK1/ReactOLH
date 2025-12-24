const express = require('express');
const {
    getEligibleEnrollments,
    issueCertificate,
    getCertificates
} = require('../controllers/certificates');

const router = express.Router();

const { protect, authorize } = require('../middleware/auth');

router.use(protect);
router.use(authorize('admin'));

router
    .route('/')
    .get(getCertificates)
    .post(issueCertificate);

router.get('/eligible', getEligibleEnrollments);

module.exports = router;
