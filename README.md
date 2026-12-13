# WEB Martabak Manis Online

> Membantu UMK memecahkan masalahnya dengan membuat web pemesanan sederhana, rapi, dan mudah digunakan.

Website pemesanan **Martabak Manis Online** untuk wilayah layanan **Kecamatan Sekaran, Kabupaten Lamongan**, dengan pengantaran langsung oleh pemilik usaha.

---

## Ringkasan Aturan Bisnis

- **Pelanggan tanpa login:** Pelanggan dapat langsung memilih menu dan membuat pesanan tanpa harus mendaftar akun.
- **Login khusus admin:** Hanya pemilik/admin usaha yang memiliki akun login untuk mengelola menu dan status pesanan.
- **Produk harga tetap:** Tersedia kategori **kombinasi** dan **nonkombinasi** dengan harga tetap.
- **Multi-item per pesanan:** Satu pesanan dapat berisi beberapa produk berbeda sekaligus.
- **Riwayat harga terjaga:** Perubahan harga produk di masa depan tidak mengubah rincian harga pada pesanan lama.
- **Lokasi pengantaran wajib:** Pelanggan melampirkan nama, nomor WhatsApp, desa, dusun, RT, serta titik koordinat (`latitude` & `longitude` dari GPS atau pilih manual di peta).
- **7 Status Pesanan Resmi:**
  1. `Menunggu Konfirmasi`
  2. `Pesanan Dikonfirmasi`
  3. `Sedang Dibuat`
  4. `Siap Dikirim`
  5. `Dalam Perjalanan`
  6. `Pesanan Selesai`
  7. `Dibatalkan`

---

## Teknologi yang Digunakan

- **Frontend *(tahap berikutnya)*:** React + Vite + Tailwind CSS
- **Backend:** Node.js + Express (`express`, `pg`, `cors`, `dotenv`)
- **Database:** PostgreSQL 17 (`martabak_db`)

---

## Struktur Repository

```text
WEB-Martabak-Manis/
├── .gitignore                        # Mengecualikan node_modules dan .env agar kredensial aman
├── README.md                         # Dokumentasi utama proyek & progres pengembangan
├── client/                           # Frontend React + Vite + Tailwind CSS (akan dibuat pada tahap frontend)
└── server/                           # Backend Node.js + Express + PostgreSQL
    ├── .env.example                  # Template variabel environment (tanpa password asli)
    ├── package.json                  # Daftar dependensi dan script backend (start, dev, create-admin)
    ├── package-lock.json
    ├── server.js                     # Entry point untuk menjalankan server Express
    ├── sql/
    │   └── schema.sql                # Skrip DDL pembuatan 4 tabel utama di martabak_db
    └── src/
        ├── app.js                    # Konfigurasi Express (CORS, JSON parser, routing, error handler)
        ├── config/
        │   └── db.js                 # Konfigurasi Pool koneksi PostgreSQL & fungsi testConnection()
        ├── controllers/
        │   ├── authController.js     # Login admin (bcrypt + JWT) & profil admin aktif
        │   ├── healthController.js   # Handler endpoint GET /api/health
        │   ├── orderController.js    # Pembuatan pesanan (transaksi SQL), lacak, & kelola status
        │   └── productController.js  # CRUD menu produk martabak manis & validasi harga/kategori
        ├── middleware/
        │   └── authMiddleware.js     # Middleware requireAdmin (verifikasi JWT Bearer)
        ├── routes/
        │   ├── authRoutes.js         # Route /api/auth
        │   ├── healthRoutes.js       # Route /api/health
        │   ├── orderRoutes.js        # Route /api/orders
        │   └── productRoutes.js      # Route /api/products
        └── scripts/
            └── createAdmin.js        # Skrip CLI lokal untuk membuat akun admin ter-hash
```

---

## Skema Database (`martabak_db`)

Skema lengkap tersedia di [`server/sql/schema.sql`](server/sql/schema.sql) dan terdiri dari 4 tabel:

1. **`admins`** — Akun admin untuk login (`password_hash`, tanpa menyimpan password teks asli).
2. **`products`** — Daftar menu martabak manis (`category`: `'kombinasi'` / `'nonkombinasi'`, `price`, `is_available`).
3. **`orders`** — Data pesanan pelanggan, alamat di Kec. Sekaran (`desa`, `dusun`, `rt`), koordinat (`latitude`, `longitude`), `total_amount`, dan `status`.
4. **`order_items`** — Rincian item tiap pesanan dengan snapshot `product_name`, `unit_price`, `quantity`, `subtotal`, constraint `UNIQUE (order_id, product_id)`, serta `ON DELETE RESTRICT` untuk melindungi riwayat transaksi.

---

## Progres Pengembangan (Bertahap)

- [x] **Tahap 1:** Pemeriksaan workspace & tools, serta perancangan struktur folder proyek
- [x] **Tahap 2:** Setup awal backend (`server/`, Express, `pg`, `cors`, `dotenv`, `.gitignore`, `.env.example`)
- [x] **Tahap 3:** Perancangan skema database PostgreSQL sesuai aturan bisnis
- [x] **Tahap 4:** Pembuatan skrip SQL [`server/sql/schema.sql`](server/sql/schema.sql) dan penerapan tabel di `martabak_db`
- [x] **Tahap 5–6:** Persiapan environment `.env` lokal dan verifikasi kesiapan koneksi backend ke PostgreSQL
- [x] **Tahap 7–10:** Perancangan, implementasi, dan pengujian API Manajemen Produk (`/api/products`)
- [x] **Tahap Backend Lengkap:** Implementasi & verifikasi Autentikasi Admin (`/api/auth`), proteksi endpoint admin, dan API Pemesanan + Pelacakan (`/api/orders`)
- [ ] **Tahap Berikutnya:** Pengembangan Frontend (`client/` dengan React + Vite + Tailwind CSS) & integrasi penuh

---

## Panduan Setup Lokal (Backend)

1. **Siapkan Database PostgreSQL**
   - Buat database bernama `martabak_db` di PostgreSQL.
   - Jalankan skrip tabel dari [`server/sql/schema.sql`](server/sql/schema.sql):
     ```powershell
     psql -U postgres -d martabak_db -f "server/sql/schema.sql"
     ```

2. **Instal Dependensi Backend**
   ```powershell
   cd server
   npm install
   ```

3. **Buat File `.env` Lokal**
   Salin `.env.example` menjadi `.env`, lalu isi `DB_PASSWORD` dan `JWT_SECRET`:
   ```powershell
   Copy-Item .env.example .env
   ```

4. **Buat Akun Admin (Opsional untuk Login Dashboard)**
   ```powershell
   npm run create-admin -- admin passwordku123 "Pemilik Martabak"
   ```

5. **Jalankan Server Backend**
   ```powershell
   npm run dev
   ```
   Buka `http://localhost:5000/api/health` untuk memastikan Express dan `martabak_db` terhubung dengan baik.
