const mongoose = require('mongoose');

const MaterialSchema = new mongoose.Schema({
    lesson: {
        type: mongoose.Schema.ObjectId,
        ref: 'Lesson',
        required: true
    },
    title: {
        type: String,
        required: [true, 'Please add a material title']
    },
    type: {
        type: String,
        enum: ['pdf', 'image', 'document', 'link', 'video'],
        required: true
    },
    url: {
        type: String,
        required: [true, 'Please add a URL or file path']
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Material', MaterialSchema);
