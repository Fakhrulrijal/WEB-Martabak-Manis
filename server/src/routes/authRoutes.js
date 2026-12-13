const express = require('express');
const { login, getMe } = require('../controllers/authController');
const { requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

// POST /api/auth/login
router.post('/login', login);

// GET /api/auth/me (dilindungi JWT admin)
router.get('/me', requireAdmin, getMe);

module.exports = router;
