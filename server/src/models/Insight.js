const mongoose = require('mongoose');

const insightSchema = new mongoose.Schema({
  type: { type: String, enum: ['Student', 'Class', 'Institution'], required: true },
  title: { type: String, required: true },
  description: { type: String, required: true },
  severity: { type: String, enum: ['Info', 'Warning', 'Critical'], required: true },
  generatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Insight', insightSchema);
