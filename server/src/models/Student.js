const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rollNo: { type: String, required: true, unique: true },
  className: { type: String },
  attendance: { type: Number, required: true },
  department: { type: String },
  semester: { type: String },
  subjects: [{
    subjectName: String,
    marks: Number,
    internalMarks: Number,
    attendance: Number
  }],
  assignments: [{
    title: String,
    score: Number
  }],
  riskLevel: { type: String, enum: ['Safe', 'Moderate', 'High Risk'], default: 'Safe' }
}, { timestamps: true });

module.exports = mongoose.model('Student', studentSchema);
