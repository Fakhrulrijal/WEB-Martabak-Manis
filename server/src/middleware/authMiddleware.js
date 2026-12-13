const jwt = require('jsonwebtoken');

/**
 * Middleware untuk melindungi endpoint khusus admin menggunakan JWT Bearer token.
 */
function requireAdmin(req, res, next) {
  const jwtSecret = process.env.JWT_SECRET;
  if (!jwtSecret) {
    return res.status(500).json({
      status: 'error',
      message: 'Konfigurasi JWT_SECRET belum diatur di file .env server.',
    });
  }

  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      status: 'error',
      message: 'Akses ditolak. Token autentikasi admin wajib disertakan.',
    });
  }

  const token = authHeader.slice(7).trim();
  if (!token) {
    return res.status(401).json({
      status: 'error',
      message: 'Token autentikasi tidak valid.',
    });
  }

  try {
    const decoded = jwt.verify(token, jwtSecret);
    req.admin = {
      id: decoded.id,
      username: decoded.username,
      full_name: decoded.full_name,
    };
    return next();
  } catch (error) {
    return res.status(401).json({
      status: 'error',
      message: 'Sesi login tidak valid atau sudah kedaluwarsa. Silakan login kembali.',
    });
  }
}

module.exports = {
  requireAdmin,
};
