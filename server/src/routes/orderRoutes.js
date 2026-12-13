const express = require('express');
const {
  createOrder,
  trackOrderByCode,
  getAllOrders,
  getOrderById,
  updateOrderStatus,
} = require('../controllers/orderController');
const { requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

// Endpoint publik pelanggan (tanpa login)
router.post('/', createOrder);
router.get('/track/:orderCode', trackOrderByCode);

// Endpoint khusus admin (dilindungi JWT)
router.get('/', requireAdmin, getAllOrders);
router.get('/:id', requireAdmin, getOrderById);
router.patch('/:id/status', requireAdmin, updateOrderStatus);

module.exports = router;
