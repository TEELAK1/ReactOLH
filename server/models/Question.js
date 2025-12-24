const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema({
    parent: {
        type: mongoose.Schema.ObjectId,
        required: true,
        refPath: 'parentModel'
    },
    parentModel: {
        type: String,
        required: true,
        enum: ['Lesson', 'Quiz']
    },
    questionText: {
        type: String,
        required: [true, 'Please add a question']
    },
    options: [{
        type: String,
        required: true
    }],
    correctOption: {
        type: Number, // Index of options array
        required: true
    },
    explanation: {
        type: String
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
});

module.exports = mongoose.model('Question', QuestionSchema);
