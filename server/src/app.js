const express = require('express');
const cors = require('cors');
const healthRoutes = require('./routes/healthRoutes');

const app = express();

// Middleware dasar
app.use(cors());
app.use(express.json());

// Route dasar untuk memastikan server aktif
app.get('/', (req, res) => {
  res.json({
    message: 'API Pemesanan Martabak Manis Online aktif.',
    healthCheck: '/api/health',
  });
});

// Route pengecekan kesehatan & koneksi database
app.use('/api/health', healthRoutes);

module.exports = app;
