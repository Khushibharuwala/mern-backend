const dns = require('dns');
// Force Node to use Google Public DNS servers
dns.setServers(['8.8.8.8', '8.8.4.4']); 

const mongoose = require('mongoose');

const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const connectDB = require('./config/db');

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());

// server.js mein connection wala part aise update karein:
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ MongoDB Connected Successfully!"))
  .catch(err => console.log("❌ Error:", err));



// Test Route
app.get('/', (req, res) => {
  res.json({ message: 'MERN Backend is running! 🚀' });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server is running on port ${PORT}`);
});