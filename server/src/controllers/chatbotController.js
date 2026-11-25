const axios = require('axios');
const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:8000';

const chat = async (req, res, next) => {
  try {
    const { message } = req.body;
    
    if (!message) {
        return res.status(400).json({ success: false, message: 'Message is required' });
    }

    // Proxy request to Python AI Service
    const aiResponse = await axios.post(`${AI_SERVICE_URL}/api/chat`, {
      query: message
    });

    res.status(200).json({ success: true, data: aiResponse.data });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  chat
};
