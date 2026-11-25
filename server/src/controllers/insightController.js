const Insight = require('../models/Insight');

const getInsights = async (req, res, next) => {
  try {
    const insights = await Insight.find().sort({ generatedAt: -1 }).limit(20);
    res.status(200).json({ success: true, data: insights });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getInsights
};
