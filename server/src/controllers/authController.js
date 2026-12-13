const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { pool } = require('../config/db');

/**
 * POST /api/auth/login
 * Autentikasi admin menggunakan username dan password.
 */
async function login(req, res) {
  if (!req.body || typeof req.body !== 'object' || Array.isArray(req.body)) {
    return res.status(400).json({
      status: 'error',
      message: 'Body request harus berupa objek JSON yang valid.',
    });
  }

  const { username, password } = req.body;

  if (
    typeof username !== 'string' ||
    username.trim().length === 0 ||
    typeof password !== 'string' ||
    password.length === 0
  ) {
    return res.status(400).json({
      status: 'error',
      message: 'Username dan password wajib diisi.',
    });
  }

  const jwtSecret = process.env.JWT_SECRET;
  if (!jwtSecret) {
    return res.status(500).json({
      status: 'error',
      message: 'Konfigurasi JWT_SECRET belum diatur di file .env server.',
    });
  }

  try {
    const query = `
      SELECT id, username, full_name, password_hash
      FROM admins
      WHERE username = $1
    `;
    const result = await pool.query(query, [username.trim()]);

    if (result.rows.length === 0) {
      return res.status(401).json({
        status: 'error',
        message: 'Username atau password salah.',
      });
    }

    const admin = result.rows[0];
    const isMatch = await bcrypt.compare(password, admin.password_hash);

    if (!isMatch) {
      return res.status(401).json({
        status: 'error',
        message: 'Username atau password salah.',
      });
    }

    const payload = {
      id: admin.id,
      username: admin.username,
      full_name: admin.full_name,
    };

    const token = jwt.sign(payload, jwtSecret, { expiresIn: '12h' });

    return res.json({
      status: 'ok',
      message: 'Login admin berhasil.',
      data: {
        token,
        admin: payload,
      },
    });
  } catch (error) {
    console.error('Error login admin:', error.message);
    return res.status(500).json({
      status: 'error',
      message: 'Terjadi kesalahan pada server saat proses login.',
    });
  }
}

/**
 * GET /api/auth/me
 * Mengambil profil admin yang sedang login.
 */
async function getMe(req, res) {
  try {
    const query = `
      SELECT id, username, full_name, created_at
      FROM admins
      WHERE id = $1
    `;
    const result = await pool.query(query, [req.admin.id]);

    if (result.rows.length === 0) {
      return res.status(404).json({
        status: 'error',
        message: 'Akun admin tidak ditemukan.',
      });
    }

    return res.json({
      status: 'ok',
      data: result.rows[0],
    });
  } catch (error) {
    console.error('Error getMe:', error.message);
    return res.status(500).json({
      status: 'error',
      message: 'Terjadi kesalahan pada server saat mengambil profil admin.',
    });
  }
}

module.exports = {
  login,
  getMe,
};
