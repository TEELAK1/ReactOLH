const mongoose = require('mongoose');

const QuizSchema = new mongoose.Schema({
    course: {
        type: mongoose.Schema.ObjectId,
        ref: 'Course',
        required: true
    },
    title: {
        type: String,
        required: [true, 'Please add a quiz title']
    },
    description: {
        type: String
    },
    passingScore: {
        type: Number,
        default: 70
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Quiz', QuizSchema);
