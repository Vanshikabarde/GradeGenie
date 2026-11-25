const express = require('express');
const router = express.Router();
const { getPrediction } = require('../controllers/predictionController');

router.post('/:id', getPrediction);

module.exports = router;
