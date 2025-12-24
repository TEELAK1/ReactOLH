const mongoose = require('mongoose');

const CertificateSchema = new mongoose.Schema({
    student: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    course: {
        type: mongoose.Schema.ObjectId,
        ref: 'Course',
        required: true
    },
    enrollment: {
        type: mongoose.Schema.ObjectId,
        ref: 'Enrollment',
        required: true,
        unique: true
    },
    certificateId: {
        type: String,
        required: true,
        unique: true
    },
    issuedBy: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
    },
    issuedAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Certificate', CertificateSchema);
