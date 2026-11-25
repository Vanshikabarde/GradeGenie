const mongoose = require('mongoose');

const predictionSchema = new mongoose.Schema({
  studentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Student', required: true },
  predictedScore: { type: Number, required: true },
  riskLevel: { type: String, enum: ['Safe', 'Moderate', 'High Risk'], required: true },
  confidence: { type: Number, required: true },
  generatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Prediction', predictionSchema);
