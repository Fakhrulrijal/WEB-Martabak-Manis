# DESIGN.md - Martabak Manis Online Store

> Dokumentasi desain, arsitektur frontend, pemetaan API, aturan bisnis, dan standar kualitas resmi untuk Website Pemesanan **Martabak Manis Online** (wilayah layanan **Kecamatan Sekaran, Kabupaten Lamongan, Jawa Timur**).
>
> **Acuan Visual:** Ekspor Google Stitch (`design-reference/stitch-export/stitch_martabak_manis_online_store/`).
> **Standar Kualitas:** Anti-Slop (Mode: **DURING**).
> **Prinsip Integrasi:** Seluruh celah antara desain Stitch dan backend (`server/`) diselesaikan melalui penyesuaian frontend tanpa mengubah backend.

---

## 1. Arah Desain & Liveliness Dials (Anti-Slop)

- **Design Read:** Storefront kuliner lokal dan panel admin toko untuk warga Kecamatan Sekaran, Kab. Lamongan, dengan gaya *Warm Artisanal Storefront* (permukaan krem hangat, cokelat tua, aksen oranye karamel, tipografi editorial serif + sans-serif bersih).
- **Dial:** `ENERGY 2 / RHYTHM 2 / MOTION 1`
  - **ENERGY 2 (Balanced):** Hangat dan mengundang lewat fotografi makanan dan CTA oranye karamel, tetap bersih dan mudah dipindai di ponsel.
  - **RHYTHM 2 (Consistent with breaks):** Halaman publik memvariasikan ritme antar bagian (Hero 2 kolom -> Kategori 2 kolom -> Grid Menu 3 kolom -> Cara Pesan + Info Pengantaran asimetris 7:5), sedangkan halaman admin menjaga konsistensi sidebar + metrik + tabel.
  - **MOTION 1 (Calm):** Hanya transisi hover/active/state-change (`120ms ease-out`) dan surface-enter (`240ms cubic-bezier(0.2, 0, 0, 1)`), tanpa animasi berulang/memantul. Menghormati `prefers-reduced-motion: reduce`.
- **Identity Motif:** Lapisan tonal hangat (`#F6EBDD` -> `#FAEFE1` -> `#FFFBFF`) dengan garis tepi tipis `#CFC5B8`, sudut membulat lembut (`12px` - `16px`) menyerupai tekstur adonan martabak, serta ikon merek `bakery_dining` dalam lingkaran cokelat tua (`#57351F`).

---

## 2. Palet Warna (Color Tokens)

Dibatasi pada 3 warna inti merek (`primary`, `caramel-orange`, `secondary`) + warna semantik (`success`, `error`) + netral hangat (`surface` tiers) sesuai Anti-Slop R-29.

| Token | Hex | Peran & Alasan Penggunaan (R-31) |
|---|---|---|
| `primary` | `#57351F` | Cokelat tua: warna utama merek, judul, tombol aksi kartu, dan sidebar admin agar terasa seperti cokelat martabak. |
| `on-primary` | `#FFFFFF` | Teks/ikon di atas `primary` (kontras WCAG AA >= 4.5:1). |
| `primary-container` | `#FFDBC8` | Latar kotak konfirmasi alamat dan badge status `Pesanan Dikonfirmasi`. |
| `on-primary-container` | `#2F1403` | Teks di atas `primary-container`. |
| `caramel-orange` | `#D99048` | Aksen tunggal untuk CTA utama (`Pesan Sekarang`, `Buat Pesanan`, `Masuk`, `Tambah Produk`), badge keranjang, dan status aktif. |
| `on-caramel-orange` | `#2D1600` | Teks cokelat sangat gelap di atas `caramel-orange` untuk menjamin kontras WCAG AA (R-25). |
| `secondary` | `#8B5009` | Karamel gelap untuk hover CTA utama dan teks tautan sekunder. |
| `on-secondary` | `#FFFFFF` | Teks di atas `secondary`. |
| `secondary-container` | `#FFDCC0` | Latar badge `Kombinasi`, `Siap Dikirim`, dan ikon langkah cara pesan. |
| `on-secondary-container` | `#2D1600` | Teks di atas `secondary-container`. |
| `surface` | `#F6EBDD` | Kanvas utama krem hangat (seperti mentega/kertas roti), menggantikan putih polos agar identitas kuliner kuat. |
| `on-surface` | `#201B13` | Teks utama gelap hangat. |
| `surface-container-low` | `#FAEFE1` | Latar band selang-seling, header tabel, dan input form. |
| `surface-container` | `#FFFBFF` | Permukaan kartu produk, modal, dan ringkasan pesanan untuk memisahkan lapisan tanpa bayangan berat. |
| `surface-container-high` | `#ECE1D3` | Latar footer, badge `Non-Kombinasi`, `Menunggu Konfirmasi`, dan tahap timeline yang belum dilewati. |
| `on-surface-variant` | `#4C463C` | Teks deskripsi dan label sekunder (kontras aman di atas `#F6EBDD` dan `#FFFBFF`). |
| `outline` | `#7E766B` | Placeholder input dan pembatas di sidebar gelap. |
| `outline-variant` | `#CFC5B8` | Garis tepi `1px solid` pada kartu, header, footer, dan tabel (tonal layering). |
| `success` | `#254D52` | Status `Tersedia`, `Pesanan Selesai`, dan titik indikator layanan aktif. |
| `on-success` | `#FFFFFF` | Teks di atas `success`. |
| `error` | `#BA1A1A` | Status `Tidak Tersedia`, `Dibatalkan`, tombol hapus, dan pesan error validasi/login. |
| `on-error` | `#FFFFFF` | Teks di atas `error`. |

---

## 3. Tipografi (Typography Scale)

Pasangan font: **Alike** (editorial serif hangat untuk judul merek dan heading), **Lato** (sans-serif bersih untuk isi, harga, dan tombol), dan **Source Code Pro** (monospace untuk kode pesanan dan koordinat).

| Token | Font Family | Size / Line-Height | Weight | Letter Spacing | Penggunaan |
|---|---|---|---|---|---|
| `display-lg` | Alike | 44px / 52px | 400 | -0.5px | H1 Hero & Page Header (Desktop) |
| `display-lg-mobile` | Alike | 30px / 38px | 400 | -0.25px | H1 Hero & Page Header (Mobile `< 768px`) |
| `headline-lg` | Alike | 32px / 40px | 400 | -0.25px | Judul Section & Header Halaman Admin |
| `headline-md` | Alike | 24px / 32px | 400 | 0px | Nama Brand Header/Footer, Judul Kartu/Modal |
| `title-lg` | Lato | 20px / 28px | 700 | 0px | Nama Produk di Kartu, Harga Total |
| `title-md` | Lato | 16px / 24px | 700 | 0.1px | Subjudul, Nama Pelanggan di Tabel, Harga Item |
| `body-lg` | Lato | 18px / 28px | 400 | 0px | Lead paragraph di Hero |
| `body-md` | Lato | 16px / 24px | 400 | 0.15px | Paragraf deskripsi halaman & input form |
| `body-sm` | Lato | 14px / 20px | 400 | 0.15px | Deskripsi kartu produk, teks footer, sel tabel |
| `label-lg` | Lato | 15px / 20px | 700 | 0.1px | Teks tombol CTA & link navigasi |
| `label-sm` | Lato | 12px / 16px | 700 | 0.2px | Label form, badge kategori/status, filter pill |
| `mono-sm` | Source Code Pro | 13px / 18px | 500 | 0px | Kode pesanan (`MTB-...`), nomor WA, koordinat |

**Aturan Angka:** Semua harga Rupiah (`Rp 25.000`) dan kuantitas wajib memakai `tabular-nums`.

---

## 4. Tata Letak, Spasi, Bentuk & Responsivitas

- **Container:** `max-w-6xl` (`1152px`), padding horizontal `20px` (`page-margin`) di mobile dan `32px` (`gutter-xl`) di desktop (`md:`).
- **Spacing Scale (basis 8px):** `gutter-xs: 4px`, `gutter-sm: 8px`, `gutter-md: 16px`, `gutter-lg: 24px`, `gutter-xl: 32px`, `section-sm: 40px`, `section-lg: 64px`.
- **Border Radius:** `sm: 6px`, `DEFAULT: 12px` (input, tombol kartu, gambar dalam kartu, baris keranjang, nav sidebar), `md: 16px` (kartu produk, kategori, modal, tabel), `lg: 24px` (bingkai foto Hero), `full: 9999px` (CTA utama/sekunder, filter pills, badge).
- **Breakpoint Responsif (R-03):**
  - **Mobile (`< 640px` / `< 768px`):** Stack 1 kolom, tap target minimal `44px` (`h-11` / `min-h-[44px]`), tabel menggunakan kontainer `overflow-x-auto` agar tidak terjadi overflow horizontal pada halaman, navigasi publik via mobile drawer, navigasi admin via mobile top bar + drawer.
  - **Tablet (`640px` - `1023px`):** Grid produk 2 kolom (`sm:grid-cols-2`), kategori 2 kolom (`md:grid-cols-2`), metrik dashboard 2 kolom (`sm:grid-cols-2`).
  - **Desktop (`>= 1024px`):** Grid produk 3 kolom (`lg:grid-cols-3`), Hero 12 kolom (6:6), Keranjang & Checkout 12 kolom (8:4 sticky summary), Tracking 12 kolom (7:5), Admin sidebar permanen `lg:w-64` + area konten `flex-1 min-w-0`.

---

## 5. Struktur Komponen Frontend

```text
client/src/
├── components/
│   ├── layout/
│   │   ├── PublicLayout.jsx      # Header sticky, Mobile Nav, Cart Drawer, Toast, Footer
│   │   ├── AdminLayout.jsx       # Mobile Top Bar, Sidebar Admin (4 menu + Logout), Guard Auth
│   │   └── ProtectedAdminRoute.jsx
│   ├── ui/
│   │   ├── Badge.jsx             # Badge kategori & 7 status resmi + ketersediaan
│   │   ├── Button.jsx            # Primary, Secondary, Icon, WithIcon (min 44px touch target)
│   │   ├── Modal.jsx             # Aksesibel: Escape key, backdrop click, focus management
│   │   ├── StateFeedback.jsx     # LoadingState, EmptyState, ErrorState (dengan tombol Coba Lagi)
│   │   └── Toast.jsx             # Notifikasi status singkat (role="status")
│   ├── storefront/
│   │   ├── ProductCard.jsx       # Kartu produk + badge habis jika is_available=false
│   │   ├── CartDrawer.jsx        # Slide-over keranjang dengan qty kontrol & link ke /keranjang & /checkout
│   │   └── DeliveryMapPicker.jsx # Peta vektor Kec. Sekaran interaktif (klik pin) + GPS Geolocation
│   └── admin/
│       ├── OrderDetailModal.jsx  # Detail pesanan + alamat + koordinat peta + ubah status (di Manajemen Pesanan)
│       └── ProductFormModal.jsx  # Modal Tambah/Edit produk (nama, kategori, harga, deskripsi, image_url, tersedia)
├── context/
│   ├── CartContext.jsx           # State keranjang persisten (localStorage) + sinkronisasi harga/item
│   └── AuthContext.jsx           # Token JWT admin (localStorage) + verifikasi GET /api/auth/me
├── services/
│   └── api.js                    # Fetch wrapper (base URL VITE_API_URL, Bearer token, error normalization)
├── utils/
│   ├── format.js                 # formatRupiah, formatTanggalIndo, mapCategoryLabel
│   └── constants.js              # 21 Desa Kec. Sekaran, 7 Status Pesanan Resmi, Gambar fallback
└── pages/
    ├── HomePage.jsx              # /
    ├── MenuPage.jsx              # /menu
    ├── CartPage.jsx              # /keranjang
    ├── CheckoutPage.jsx          # /checkout
    ├── TrackingPage.jsx          # /lacak & /lacak/:orderCode
    └── admin/
        ├── AdminLoginPage.jsx    # /admin/login
        ├── AdminDashboardPage.jsx# /admin
        ├── AdminOrdersPage.jsx   # /admin/pesanan
        ├── AdminProductsPage.jsx # /admin/produk
        └── AdminHistoryPage.jsx  # /admin/riwayat
```

---

## 6. Alur Navigasi & Resolusi Celah Desain vs Backend

### 6.1 Peta Rute & Alur Pengguna

- **Alur Pelanggan (Tanpa Login):**
  1. `/` (Beranda) -> klik kategori atau `Pesan Sekarang` -> `#menu` atau `/menu`.
  2. Tambah produk ke keranjang -> buka **Cart Drawer** -> pilih **Lihat Keranjang** (`/keranjang`) atau **Lanjut ke Checkout** (`/checkout`).
  3. `/keranjang` -> atur jumlah loyang / hapus item -> klik **Lanjut ke Checkout** (`/checkout`) (data nama, WA, desa, catatan yang sudah diisi di keranjang diteruskan otomatis ke `/checkout`, plus opsi kirim ringkasan via WhatsApp tetap tersedia).
  4. `/checkout` -> lengkapi Data Pemesan (`customer_name`, `whatsapp_number`), Alamat Kec. Sekaran (`desa`, `dusun`, `rt`, `notes` patokan/catatan), koordinat (`latitude`, `longitude` via klik peta atau tombol GPS) -> klik **Buat Pesanan** (`POST /api/orders`).
  5. Panel Konfirmasi Sukses menampilkan `order_code` asli dari server (`MTB-YYYYMMDD-XXXXXX`), status `Menunggu Konfirmasi`, total harga, dan tombol langsung **Lacak Status Pesanan** (`/lacak?code=MTB-...`).
  6. `/lacak` -> cari kode pesanan (`GET /api/orders/track/:orderCode`) -> tampilkan linimasa progres atau banner status `Dibatalkan`, detail item, dan peta lokasi tujuan.
- **Alur Admin:**
  1. `/admin/login` -> login dengan `username` & `password` (`POST /api/auth/login`) -> simpan JWT -> redirect ke `/admin`.
  2. Sidebar admin menavigasi ke: `/admin` (Dashboard), `/admin/pesanan` (Manajemen Pesanan), `/admin/produk` (Manajemen Produk), `/admin/riwayat` (Riwayat Pesanan), dan `Logout` (hapus token -> `/admin/login`).

### 6.2 Keputusan Penyesuaian Frontend (Tanpa Mengubah Backend)

1. **Kategori Produk:** Backend memakai `'kombinasi'` dan `'nonkombinasi'`. Frontend menyimpan nilai asli API di state/payload dan menggunakan helper `mapCategoryLabel()` untuk menampilkan `'Kombinasi'` dan `'Non-Kombinasi'` di UI.
2. **Kode Pesanan:** Mengganti seluruh contoh `MM-2026-XXXX` dengan `order_code` asli dari backend (`MTB-YYYYMMDD-XXXXXX`).
3. **7 Status Pesanan Resmi:**
   - Daftar resmi: `Menunggu Konfirmasi`, `Pesanan Dikonfirmasi`, `Sedang Dibuat`, `Siap Dikirim`, `Dalam Perjalanan`, `Pesanan Selesai`, `Dibatalkan`.
   - `/lacak`: Jika status `Dibatalkan`, tampilkan banner status error (`bg-error text-on-error`) yang jelas sebagai pengganti tahap aktif linimasa 6 langkah.
   - `/admin/pesanan`: Menambahkan filter pill `Dibatalkan` dan kontrol dropdown/aksi **Ubah Status** di tabel maupun modal detail yang memanggil `PATCH /api/orders/:id/status`.
   - `/admin/riwayat`: Filter status akhir menggunakan nilai resmi `'Pesanan Selesai'` dan `'Dibatalkan'` (menyelaraskan label `'Pesanan Dibatalkan'` di Stitch agar cocok dengan enum backend).
4. **Checkout & Metode Pembayaran:**
   - Karena `POST /api/orders` tidak memiliki field `payment_method`, pilihan metode pembayaran di `/checkout` ditampilkan sebagai informasi konfirmasi lokal (placeholder) dan jika dipilih dapat disematkan di akhir `notes` hanya bila relevan, atau ditampilkan di ringkasan konfirmasi tanpa mengubah struktur payload backend.
   - `notes` pada `POST /api/orders` menggabungkan patokan rumah dan catatan pesanan pelanggan jika keduanya diisi.
5. **Login Admin:** Label input diubah dari *"Username atau Email"* menjadi **"Username"** dengan placeholder `admin` agar sesuai tabel `admins` di backend.
6. **Statistik Dashboard & Filter Tanggal Riwayat:** Karena backend hanya menyediakan `GET /api/orders`, metrik 4 kartu di `/admin` dan filter rentang tanggal + ringkasan penjualan di `/admin/riwayat` dihitung di frontend dari array pesanan yang dikembalikan `GET /api/orders`.
7. **Manajemen Produk & Gambar:**
   - Form Tambah/Edit di `/admin/produk` menerima `image_url` berupa input teks URL gambar (dengan pratinjau langsung + pilihan preset gambar Stitch sebagai opsi cepat) sehingga kompatibel dengan kolom `image_url TEXT` di database.
   - Menambahkan toggle cepat `is_available` pada tabel produk yang memanggil `PATCH /api/products/:id/availability`.
   - Menangani HTTP `409 Conflict` saat `DELETE /api/products/:id` dengan dialog/pesan jelas yang menyarankan menonaktifkan produk (`is_available = false`).
8. **Navigasi & Header Publik:** Menambahkan tautan `Lacak Pesanan` (`/lacak`) di navigasi header dan footer publik agar pelanggan dapat mengakses halaman pelacakan dari halaman mana pun (memenuhi Anti-Slop R-24).

---

## 7. Pemetaan API Lengkap

| Endpoint | Method | Auth | Request / Query | Response & Penanganan di Frontend |
|---|---|---|---|---|
| `/api/health` | `GET` | Publik | - | `{ status: 'ok', database, serverTime }` |
| `/api/products` | `GET` | Publik | `?category=&available=&search=` | `{ status: 'ok', total, data: Product[] }` |
| `/api/products/:id` | `GET` | Publik | Param `id` | `{ status: 'ok', data: Product }` |
| `/api/orders` | `POST` | Publik | `{ customer_name, whatsapp_number, desa, dusun, rt, latitude, longitude, notes, items: [{ product_id, quantity }] }` | `201 Created`: `{ status: 'ok', data: OrderWithItems }`; `409`: produk habis |
| `/api/orders/track/:orderCode` | `GET` | Publik | Param `orderCode` | `{ status: 'ok', data: OrderSummaryWithItems }`; `404`: tidak ditemukan |
| `/api/auth/login` | `POST` | Publik | `{ username, password }` | `{ status: 'ok', data: { token, admin } }`; `401`: kredensial salah |
| `/api/auth/me` | `GET` | Bearer JWT | Header `Authorization` | `{ status: 'ok', data: AdminProfile }`; `401`: redirect `/admin/login` |
| `/api/products` | `POST` | Bearer JWT | `{ name, category, description, price, image_url, is_available }` | `201 Created`: `{ status: 'ok', data: Product }` |
| `/api/products/:id` | `PUT` | Bearer JWT | Sama seperti POST | `{ status: 'ok', data: Product }` |
| `/api/products/:id/availability` | `PATCH` | Bearer JWT | `{ is_available: boolean }` | `{ status: 'ok', data: { id, name, is_available, updated_at } }` |
| `/api/products/:id` | `DELETE` | Bearer JWT | Param `id` | `200 OK` atau `409 Conflict` jika sudah pernah dipesan |
| `/api/orders` | `GET` | Bearer JWT | `?status=&search=` | `{ status: 'ok', total, data: OrderWithItems[] }` |
| `/api/orders/:id` | `GET` | Bearer JWT | Param `id` | `{ status: 'ok', data: OrderWithItems }` |
| `/api/orders/:id/status` | `PATCH` | Bearer JWT | `{ status: ValidOrderStatus }` | `{ status: 'ok', data: { id, order_code, customer_name, status, updated_at } }` |

---

## 8. Aturan Bisnis & UI States per Halaman (Anti-Slop R-27)

### Aturan Bisnis Inti
- Pelanggan memesan tanpa login/registrasi; hanya admin yang login via JWT.
- Wilayah pengantaran khusus **Kecamatan Sekaran, Kabupaten Lamongan** (21 desa tersedia di dropdown checkout).
- Koordinat `latitude` dan `longitude` wajib ada saat membuat pesanan (default pusat Sekaran `-7.0156, 112.2642` dapat disesuaikan klik peta atau GPS perangkat).
- Produk tidak tersedia (`is_available: false`) tetap bisa dilihat admin, dan di storefront tidak dapat ditambahkan ke keranjang.
- Harga selalu dihitung ulang oleh server saat `POST /api/orders`.

### Matriks Loading, Empty, dan Error State (Semua 10 Halaman)

| Halaman | Loading State | Empty State | Error State |
|---|---|---|---|
| `/` Beranda | Skeleton kartu produk (6 kartu) di grid menu | Pesan kategori/menu belum tersedia jika API kosong | Banner error dengan tombol `Muat Ulang Menu` |
| `/menu` Menu Lengkap | Skeleton kartu produk (6 kartu) | `Varian tidak ditemukan` + tombol reset filter & cari | Banner error koneksi API + tombol `Coba Lagi` |
| `/keranjang` Keranjang | Indikator sinkronisasi ketersediaan item | `Keranjang masih kosong` + CTA `Lihat Menu Lengkap` | Alert jika item di keranjang sudah tidak tersedia / gagal muat |
| `/checkout` Checkout | Tombol submit disabled + spinner `Mengirim Pesanan...` | Redirect/banner keranjang kosong dengan CTA ke `/menu` | Alert validasi field atau pesan error server (`400`/`409`/`500`) |
| `/lacak` Tracking | Skeleton kartu banner & linimasa saat mencari | Instruksi awal masukkan kode pesanan (`MTB-...`) | Banner `Pesanan tidak ditemukan` (`404`) atau gagal terhubung |
| `/admin/login` Login | Tombol `Masuk` disabled + teks `Memproses...` | - (form langsung siap diisi) | Alert error yang dapat ditutup (`#login-error-alert`) untuk 400/401/500 |
| `/admin` Dashboard | Skeleton 4 kartu metrik & baris tabel | `Belum ada pesanan masuk` di tabel terbaru | Banner error muat data + tombol `Muat Ulang` |
| `/admin/pesanan` Manajemen Pesanan | Skeleton baris tabel pesanan | `Pesanan tidak ditemukan` + reset filter | Banner error muat/ubah status pesanan |
| `/admin/produk` Manajemen Produk | Skeleton baris tabel produk | `Belum ada produk` + CTA `Tambah Produk` | Banner error simpan/hapus (termasuk pesan `409 Conflict`) |
| `/admin/riwayat` Riwayat Pesanan | Skeleton kartu ringkasan & baris tabel | `Riwayat tidak ditemukan` + reset tanggal/filter | Banner error muat data riwayat |

---

## 9. Standar Anti-Slop (DURING) & Strategi Pengujian

### Kepatuhan Anti-Slop
- **R-02:** Tidak ada karakter em dash (`—`) pada seluruh teks UI, judul halaman (`<title>`), maupun label.
- **R-03:** Tidak ada overflow horizontal pada `375px` (mobile), `768px` (tablet), dan `1280px` (desktop); tap target minimal `44px`.
- **R-24:** Setiap tautan di navbar, sidebar, dan footer mengarah ke rute atau bagian halaman yang benar-benar ada.
- **R-25:** Kontras teks memenuhi WCAG AA (`>= 4.5:1` teks normal, `>= 3:1` teks besar).
- **R-26 & R-32 & R-39:** Seluruh modal/drawer dapat ditutup dengan `Escape`, fokus keyboard terlihat (`focus-visible:ring-2`), kontrol menggunakan elemen semantik (`<button>`, `<a href>`, `<label for>`), `cursor: pointer`, dan menghormati `prefers-reduced-motion`.
- **R-40:** Gambar memiliki `aspect-ratio` / dimensi eksplisit agar bebas CLS.

### Strategi Pengujian (Delivery Gate R-35)
1. **Build Verification:** Jalankan `npm run build` di `client/` dan pastikan tidak ada error TypeScript/Vite/CSS.
2. **Integrasi Backend Nyata:** Jalankan `server/` (`http://localhost:5000`) dan `client/` (`http://localhost:5173`), lalu uji alur end-to-end:
   - Pelanggan: Beranda -> filter kategori -> Menu -> search -> tambah ke keranjang -> Cart Drawer -> Keranjang -> Checkout (isi form + klik peta/GPS + submit `POST /api/orders`) -> salin kode `MTB-...` -> Lacak Pesanan (`GET /api/orders/track/:orderCode`).
   - Admin: Login (`/admin/login`) -> Dashboard -> Manajemen Pesanan (filter, cari, buka detail, ubah status via `PATCH /api/orders/:id/status`, verifikasi perubahan muncul di `/lacak`) -> Manajemen Produk (tambah, edit, toggle ketersediaan, uji `409 Conflict` saat hapus produk yang sudah dipesan) -> Riwayat Pesanan (filter tanggal & status `Pesanan Selesai` / `Dibatalkan`) -> Logout.
3. **Audit Visual & Responsif:** Uji di viewport mobile (`375px`), tablet (`768px`), dan desktop (`1280px`), cek console bebas error, serta cek navigasi keyboard (`Tab`, `Enter`, `Escape`).
