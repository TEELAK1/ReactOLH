const mongoose = require('mongoose');

const UnitSchema = new mongoose.Schema({
    course: {
        type: mongoose.Schema.ObjectId,
        ref: 'Course',
        required: true
    },
    title: {
        type: String,
        required: [true, 'Please add a unit title'],
        trim: true
    },
    description: {
        type: String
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

// Calculate total lessons on course whenever a unit is modified? 
// Maybe just keep it simple for now.

module.exports = mongoose.model('Unit', UnitSchema);
