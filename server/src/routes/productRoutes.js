const express = require('express');
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  updateProductAvailability,
  deleteProduct,
} = require('../controllers/productController');
const { requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

// Endpoint publik untuk melihat daftar dan detail menu martabak
router.get('/', getAllProducts);
router.get('/:id', getProductById);

// Endpoint khusus admin (dilindungi JWT)
router.post('/', requireAdmin, createProduct);
router.put('/:id', requireAdmin, updateProduct);
router.patch('/:id/availability', requireAdmin, updateProductAvailability);
router.delete('/:id', requireAdmin, deleteProduct);

module.exports = router;
