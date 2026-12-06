-- =============================================================================
-- Skema Database: martabak_db
-- Proyek        : Website Pemesanan Martabak Manis Online (Kec. Sekaran, Lamongan)
-- Catatan       : Menggunakan transaksi BEGIN ... COMMIT agar seluruh tabel dan
--                 indeks dibuat secara konsisten (semua berhasil atau dibatalkan).
-- =============================================================================

BEGIN;

-- -----------------------------------------------------------------------------
-- 1. Tabel admins
-- Menyimpan akun admin/pemilik usaha untuk login dan mengelola menu/pesanan.
-- Pelanggan tidak memerlukan akun atau login.
-- Password TIDAK boleh disimpan sebagai teks asli; simpan hanya password_hash
-- hasil hashing aman (misalnya bcrypt/argon2) dari backend.
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS admins (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  full_name VARCHAR(100) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- -----------------------------------------------------------------------------
-- 2. Tabel products
-- Menyimpan daftar menu martabak manis dengan harga tetap.
-- Kategori dibatasi hanya 'kombinasi' atau 'nonkombinasi'.
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  category VARCHAR(20) NOT NULL
    CHECK (category IN ('kombinasi', 'nonkombinasi')),
  description TEXT NOT NULL DEFAULT '',
  price INTEGER NOT NULL
    CHECK (price >= 0),
  image_url TEXT,
  is_available BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- -----------------------------------------------------------------------------
-- 3. Tabel orders
-- Menyimpan transaksi pemesanan pelanggan beserta lokasi antar wajib
-- (latitude dan longitude NOT NULL, dari GPS atau pin manual di peta).
-- Status pesanan dibatasi tepat 7 nilai resmi sesuai alur bisnis.
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS orders (
  id SERIAL PRIMARY KEY,
  order_code VARCHAR(30) NOT NULL UNIQUE,
  customer_name VARCHAR(100) NOT NULL,
  whatsapp_number VARCHAR(20) NOT NULL,
  desa VARCHAR(100) NOT NULL,
  dusun VARCHAR(100) NOT NULL,
  rt VARCHAR(10) NOT NULL,
  latitude NUMERIC(10, 7) NOT NULL
    CHECK (latitude BETWEEN -90 AND 90),
  longitude NUMERIC(10, 7) NOT NULL
    CHECK (longitude BETWEEN -180 AND 180),
  notes TEXT,
  total_amount INTEGER NOT NULL
    CHECK (total_amount >= 0),
  status VARCHAR(30) NOT NULL DEFAULT 'Menunggu Konfirmasi'
    CHECK (
      status IN (
        'Menunggu Konfirmasi',
        'Pesanan Dikonfirmasi',
        'Sedang Dibuat',
        'Siap Dikirim',
        'Dalam Perjalanan',
        'Pesanan Selesai',
        'Dibatalkan'
      )
    ),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- -----------------------------------------------------------------------------
-- 4. Tabel order_items
-- Menyimpan rincian produk dalam setiap pesanan.
-- Aturan penting:
-- - ON DELETE RESTRICT pada order_id: melindungi riwayat transaksi agar pesanan
--   yang sudah tercatat tidak bisa dihapus sembarangan (pembatalan memakai
--   status 'Dibatalkan').
-- - ON DELETE RESTRICT pada product_id: produk yang sudah pernah dipesan tidak
--   bisa dihapus (jika habis/berhenti jual, ubah is_available = FALSE).
-- - product_name, unit_price, dan subtotal dikunci saat transaksi agar
--   perubahan harga menu di masa depan tidak mengubah riwayat pesanan lama.
-- - UNIQUE (order_id, product_id): produk yang sama dalam satu pesanan cukup
--   memiliki 1 baris dengan nilai quantity yang bertambah.
-- -----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS order_items (
  id SERIAL PRIMARY KEY,
  order_id INTEGER NOT NULL
    REFERENCES orders(id) ON DELETE RESTRICT,
  product_id INTEGER NOT NULL
    REFERENCES products(id) ON DELETE RESTRICT,
  product_name VARCHAR(120) NOT NULL,
  unit_price INTEGER NOT NULL
    CHECK (unit_price >= 0),
  quantity INTEGER NOT NULL
    CHECK (quantity > 0),
  subtotal INTEGER NOT NULL
    CHECK (subtotal = unit_price * quantity),
  CONSTRAINT uq_order_items_order_product UNIQUE (order_id, product_id)
);

-- -----------------------------------------------------------------------------
-- Indeks tambahan untuk mempercepat pencarian menu & daftar pesanan
-- -----------------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_products_category_available
  ON products (category, is_available);

CREATE INDEX IF NOT EXISTS idx_orders_status
  ON orders (status);

CREATE INDEX IF NOT EXISTS idx_orders_created_at
  ON orders (created_at DESC);

COMMIT;
