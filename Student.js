const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
    name: String,
    course: {
        type: String,
        enum: ['BSIT', 'BSCE', 'BSED']
    },
    age: Number
}, 
{ 
    timestamps: { 
        createdAt: true, 
        updatedAt: false } 
});

module.exports = mongoose.model('Student', studentSchema);

