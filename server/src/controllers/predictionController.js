const axios = require('axios');
const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:8000';

const getPrediction = async (req, res, next) => {
  try {
    // In a real app, you would fetch student data from DB first
    // const student = await Student.findById(req.params.id);
    
    // Call Python AI Service
    const aiResponse = await axios.post(`${'https://gradegenie-ai.onrender.com'}/api/predict`, {
      attendance: 75, // placeholder
      marks: 60      // placeholder
    });
    
    res.status(200).json({ success: true, data: aiResponse.data });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getPrediction
};
