const express = require('express');
const cors = require('cors');
const path = require('path');
const userRoutes = require('./routes/userRoutes');
const productRoutes = require('./routes/productRoutes');

// middleware, static files, and API routes
const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// API is running
app.get('/', (req, res) => {
  res.json({ message: 'MERN API is running' });
});

app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);

module.exports = app;
