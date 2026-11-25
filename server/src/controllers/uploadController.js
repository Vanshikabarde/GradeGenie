const fs = require('fs');
const csv = require('csv-parser');
const Student = require('../models/Student');
const stream = require('stream');

const processCSVUpload = async (req, res, next) => {
  if (!req.file) {
    return res.status(400).json({ success: false, message: 'Please upload a CSV file' });
  }

  const results = [];
  const errors = [];

  try {
    const bufferStream = new stream.PassThrough();
    bufferStream.end(req.file.buffer);

    bufferStream
      .pipe(csv())
      .on('data', (data) => {
        // Validate required columns
        if (!data.Name || !data.RollNo || !data.Attendance) {
          errors.push(`Row missing required fields: ${JSON.stringify(data)}`);
          return;
        }

        // Format for Mongoose
        const student = {
          name: data.Name,
          rollNo: data.RollNo,
          attendance: parseFloat(data.Attendance),
          className: data.Class || 'Unknown',
          department: data.Department || 'General',
          semester: data.Semester || '1',
          subjects: []
        };

        // Extract subjects dynamically (assuming columns like Math_Marks, Science_Marks)
        Object.keys(data).forEach(key => {
          if (key.endsWith('_Marks')) {
            const subjectName = key.replace('_Marks', '');
            student.subjects.push({
              subjectName,
              marks: parseFloat(data[key]) || 0,
            });
          }
        });

        results.push(student);
      })
      .on('end', async () => {
        if (errors.length > 0) {
          return res.status(400).json({ success: false, message: 'Validation failed on some rows', errors });
        }

        try {
          // Bulk insert/update students
          const ops = results.map(student => ({
            updateOne: {
              filter: { rollNo: student.rollNo },
              update: { $set: student },
              upsert: true
            }
          }));

          const bulkResult = await Student.bulkWrite(ops);

          // TODO: Trigger AI Pipeline here

          res.status(200).json({
            success: true,
            message: 'Data uploaded and processed successfully',
            processedCount: results.length,
            insertedCount: bulkResult.upsertedCount,
            updatedCount: bulkResult.modifiedCount
          });
        } catch (dbError) {
          next(dbError);
        }
      })
      .on('error', (error) => {
        next(error);
      });

  } catch (err) {
    next(err);
  }
};

module.exports = {
  processCSVUpload
};
