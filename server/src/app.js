const express = require('express');
const cors = require('cors');
const errorMiddleware = require('./middlewares/errorMiddleware');

const uploadRoutes = require('./routes/uploadRoutes');
const studentRoutes = require('./routes/studentRoutes');
const chatbotRoutes = require('./routes/chatbotRoutes');
const insightRoutes = require('./routes/insightRoutes');
const predictionRoutes = require('./routes/predictionRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/upload', uploadRoutes);
app.use('/api/students', studentRoutes);
app.use('/api/chat', chatbotRoutes);
app.use('/api/insights', insightRoutes);
app.use('/api/predict', predictionRoutes);

// Global Error Handler
app.use(errorMiddleware);

module.exports = app;
