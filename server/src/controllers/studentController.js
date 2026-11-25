const Student = require('../models/Student');

// Get all students
const getStudents = async (req, res, next) => {
  try {
    const filter = {};
    if (req.query.riskLevel) {
      filter.riskLevel = req.query.riskLevel;
    }
    const students = await Student.find(filter).sort({ attendance: 1 }); // Sorted by lowest attendance by default
    res.status(200).json({ success: true, data: students });
  } catch (error) {
    next(error);
  }
};

// Get single student by ID
const getStudentById = async (req, res, next) => {
  try {
    const student = await Student.findById(req.params.id);
    if (!student) {
      return res.status(404).json({ success: false, message: 'Student not found' });
    }
    res.status(200).json({ success: true, data: student });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getStudents,
  getStudentById
};
