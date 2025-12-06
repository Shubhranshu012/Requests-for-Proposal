const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();
const emailReceiver = require('./services/emailReceiver');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.DB_URI || 'mongodb://localhost:27017/rfp_management');
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    process.exit(1);
  }
};

connectDB();

// Routes
app.use('/api/rfps', require('./routes/rfps'));
app.use('/api/vendors', require('./routes/vendors'));
app.use('/api/proposals', require('./routes/proposals'));
app.use('/api/comparisons', require('./routes/comparisons'));

// Error handling middleware
app.use((err, req, res, next) => {
  res.status(500).json({ message: 'Something went wrong!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  emailReceiver.startEmailPolling();
});