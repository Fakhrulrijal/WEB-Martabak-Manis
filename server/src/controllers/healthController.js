const { testConnection } = require('../config/db');

/**
 * Endpoint pengecekan kesehatan server dan koneksi database PostgreSQL.
 */
async function checkHealth(req, res) {
  try {
    const dbInfo = await testConnection();
    res.json({
      status: 'ok',
      message: 'Backend Express berjalan dan terhubung ke PostgreSQL.',
      database: dbInfo.database_name,
      serverTime: dbInfo.server_time,
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: 'Backend berjalan, tetapi koneksi ke PostgreSQL gagal.',
      detail: error.message,
    });
  }
}

module.exports = {
  checkHealth,
};
