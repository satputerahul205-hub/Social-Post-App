
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const authRoutes = require('./routers/authRouter.js');
require('dotenv').config();
const postRoutes = require('./routers/postRoutes.js');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use('/api/auth',authRoutes);
app.use('/api/posts', postRoutes);

// Test route
app.get('/', (req, res) => {
  res.send('Social Post App Backend is Running!');
});

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Connected Successfully');

 const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

  })
  .catch((error) => {
    console.log('MongoDB Connection Error:', error.message);
  });
