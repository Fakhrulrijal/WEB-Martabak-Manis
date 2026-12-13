require('dotenv').config();
const bcrypt = require('bcryptjs');
const { pool } = require('../config/db');

/**
 * Skrip CLI untuk membuat akun admin secara lokal tanpa menyimpan password asli di kode.
 * Penggunaan:
 *   node src/scripts/createAdmin.js <username> <password> "<Nama Lengkap>"
 */
async function main() {
  const [, , rawUsername, rawPassword, rawFullName] = process.argv;

  if (!rawUsername || !rawPassword) {
    console.error(
      'Penggunaan: node src/scripts/createAdmin.js <username> <password> "<Nama Lengkap>"'
    );
    process.exit(1);
  }

  const username = rawUsername.trim();
  const fullName = (rawFullName || username).trim();

  if (username.length < 3 || username.length > 50) {
    console.error('Username harus terdiri dari 3 sampai 50 karakter.');
    process.exit(1);
  }

  if (rawPassword.length < 6) {
    console.error('Password minimal 6 karakter.');
    process.exit(1);
  }

  try {
    const passwordHash = await bcrypt.hash(rawPassword, 10);
    const query = `
      INSERT INTO admins (username, full_name, password_hash)
      VALUES ($1, $2, $3)
      RETURNING id, username, full_name, created_at
    `;
    const result = await pool.query(query, [username, fullName, passwordHash]);
    console.log('Akun admin berhasil dibuat:', result.rows[0]);
  } catch (error) {
    if (error.code === '23505') {
      console.error(`Username "${username}" sudah terdaftar.`);
    } else {
      console.error('Gagal membuat akun admin:', error.message);
    }
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}

main();
