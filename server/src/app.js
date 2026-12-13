const express = require('express');
const cors = require('cors');
const healthRoutes = require('./routes/healthRoutes');
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const orderRoutes = require('./routes/orderRoutes');

const app = express();

// Middleware dasar
app.use(cors());
app.use(express.json());

// Menangani JSON body yang tidak valid agar mengembalikan 400 JSON rapi
app.use((err, req, res, next) => {
  if (err && err.type === 'entity.parse.failed') {
    return res.status(400).json({
      status: 'error',
      message: 'Format JSON pada body request tidak valid.',
    });
  }
  return next(err);
});

// Route dasar untuk memastikan server aktif
app.get('/', (req, res) => {
  res.json({
    message: 'API Pemesanan Martabak Manis Online aktif.',
    healthCheck: '/api/health',
  });
});

// Route pengecekan kesehatan & koneksi database
app.use('/api/health', healthRoutes);

// Route autentikasi admin
app.use('/api/auth', authRoutes);

// Route manajemen produk martabak manis
app.use('/api/products', productRoutes);

// Route pemesanan & pelacakan pesanan
app.use('/api/orders', orderRoutes);

// Handler 404 untuk route API yang tidak ditemukan
app.use('/api', (req, res) => {
  res.status(404).json({
    status: 'error',
    message: `Endpoint ${req.method} ${req.originalUrl} tidak ditemukan.`,
  });
});

module.exports = app;
