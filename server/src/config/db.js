const { Pool } = require('pg');
require('dotenv').config();

// Membuat pool koneksi PostgreSQL agar koneksi bisa dipakai ulang secara efisien
const pool = new Pool({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  database: process.env.DB_NAME || 'martabak_db',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD,
});

/**
 * Menguji koneksi ke database PostgreSQL tanpa mengubah tabel atau data apa pun.
 */
async function testConnection() {
  if (!process.env.DB_PASSWORD) {
    throw new Error(
      'DB_PASSWORD belum diisi. Salin file .env.example menjadi .env lalu isi password PostgreSQL Anda.'
    );
  }

  const result = await pool.query(
    'SELECT current_database() AS database_name, NOW() AS server_time'
  );
  return result.rows[0];
}

module.exports = {
  pool,
  testConnection,
};
