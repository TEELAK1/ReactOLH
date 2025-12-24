const mongoose = require('mongoose');

const LessonSchema = new mongoose.Schema({
    unit: {
        type: mongoose.Schema.ObjectId,
        ref: 'Unit',
        required: true
    },
    course: {
        type: mongoose.Schema.ObjectId,
        ref: 'Course',
        required: true
    },
    title: {
        type: String,
        required: [true, 'Please add a lesson title'],
        trim: true
    },
    content: {
        type: String,
        required: [true, 'Please add lesson content']
    },
    videoUrl: {
        type: String
    },
    type: {
        type: String,
        enum: ['video', 'text', 'quiz', 'assignment'],
        default: 'video'
    },
    duration: {
        type: Number, // in minutes
        default: 0
    },
    order: {
        type: Number,
        default: 0
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Lesson', LessonSchema);
