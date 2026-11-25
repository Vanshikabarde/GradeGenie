const express = require('express');
const router = express.Router();
const uploadMiddleware = require('../middlewares/uploadMiddleware');
const { processCSVUpload } = require('../controllers/uploadController');

// POST /api/upload
router.post('/', uploadMiddleware.single('file'), processCSVUpload);

module.exports = router;
