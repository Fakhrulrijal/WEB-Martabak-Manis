import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { PublicLayout } from '../components/layout/PublicLayout';
import { ProductCard } from '../components/storefront/ProductCard';
import { FoodImage } from '../components/ui/FoodImage';
import { EmptyState, ErrorState, ProductGridSkeleton } from '../components/ui/StateFeedback';
import { useCart } from '../context/CartContext';
import { api } from '../services/api';
import { STITCH_IMAGES } from '../utils/constants';

export function HomePage() {
  const { addItem } = useCart();
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeCategory, setActiveCategory] = useState('Semua');

  const fetchProducts = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const res = await api.getProducts();
      setProducts(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      setError(err.message || 'Gagal memuat daftar menu.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const filteredProducts = useMemo(() => {
    const list =
      activeCategory === 'Semua'
        ? products
        : products.filter((p) => p.category === activeCategory);
    return list.slice(0, 6);
  }, [products, activeCategory]);

  const handleSelectCategoryCard = (category) => {
    setActiveCategory(category);
    const el = document.getElementById('menu');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <PublicLayout>
      {/* Hero Section */}
      <section id="beranda" className="py-section-sm md:py-section-lg">
        <div className="max-w-6xl mx-auto px-page-margin md:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
            <div className="lg:col-span-6 flex flex-col items-start gap-gutter-lg">
              <div className="inline-flex items-center gap-gutter-sm px-3 py-1.5 rounded-full bg-surface-container border border-outline-variant">
                <span
                  role="status"
                  aria-label="Buka hari ini"
                  className="inline-block w-2.5 h-2.5 rounded-full bg-success"
                />
                <span className="font-label text-label-sm text-on-surface-variant">
                  Khusus Kecamatan Sekaran, Kab. Lamongan
                </span>
              </div>

              <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-primary text-balance">
                Martabak Manis Favoritmu, Kini Bisa Dipesan Online!
              </h1>

              <p className="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
                Nikmati martabak manis bersarang lembut dengan pinggiran renyah dan taburan melimpah,
                dipanggang hangat setiap sore dan langsung diantar ke rumahmu tanpa perlu buat akun.
              </p>

              <div className="flex flex-wrap items-center gap-gutter-md">
                <a
                  href="#menu"
                  className="inline-flex items-center justify-center gap-gutter-sm min-h-[44px] bg-caramel-orange text-on-caramel-orange font-label text-label-lg px-gutter-lg py-3.5 rounded-full transition-colors duration-state-change ease-state-change hover:bg-secondary hover:text-on-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>Pesan Sekarang</span>
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    arrow_forward
                  </span>
                </a>

                <a
                  href="#cara-pesan"
                  className="inline-flex items-center justify-center gap-gutter-sm min-h-[44px] bg-surface-container text-primary border border-outline-variant font-label text-label-lg px-gutter-lg py-3.5 rounded-full transition-colors duration-state-change ease-state-change hover:bg-primary hover:text-on-primary hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>Cara Pemesanan</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="bg-surface-container border border-outline-variant rounded-lg p-gutter-sm">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-md bg-surface-container-low">
                  <FoodImage
                    src={STITCH_IMAGES.hero}
                    alt="Martabak manis hangat dengan taburan cokelat meses dan keju parut di atas talenan kayu"
                    placeholderLabel="Foto Martabak Manis Hangat"
                    width="800"
                    height="500"
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Category Section */}
      <section className="py-section-sm md:py-section-lg bg-surface-container-low border-y border-outline-variant">
        <div className="max-w-6xl mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h2 className="font-headline text-headline-lg text-primary text-balance">
              Pilih Kategori Martabak
            </h2>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Tersedia dalam dua pilihan kategori sesuai selera: satu rasa klasik yang fokus atau
              paduan dua hingga lebih topping favorit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            <button
              type="button"
              onClick={() => handleSelectCategoryCard('nonkombinasi')}
              className="text-left bg-surface-container border border-outline-variant rounded-md p-gutter-md grid grid-cols-1 sm:grid-cols-12 gap-gutter-md items-center transition-colors duration-state-change ease-state-change hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary h-full"
            >
              <div className="sm:col-span-5 aspect-[4/3] w-full overflow-hidden rounded bg-surface-container-low">
                <FoodImage
                  src={STITCH_IMAGES.catNonKombinasi}
                  alt="Martabak manis Non-Kombinasi satu topping klasik"
                  placeholderLabel="Non-Kombinasi"
                  width="320"
                  height="240"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-7 flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <h3 className="font-headline text-headline-md text-primary">Non-Kombinasi</h3>
                  <span
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-secondary-container text-on-secondary-container shrink-0"
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined text-title-md">arrow_forward</span>
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                  Satu pilihan topping klasik (cokelat meses atau keju parut) dengan cita rasa
                  autentik yang tak pernah salah.
                </p>
                <span className="font-label text-label-sm text-secondary">Mulai Rp 20.000</span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => handleSelectCategoryCard('kombinasi')}
              className="text-left bg-surface-container border border-outline-variant rounded-md p-gutter-md grid grid-cols-1 sm:grid-cols-12 gap-gutter-md items-center transition-colors duration-state-change ease-state-change hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary h-full"
            >
              <div className="sm:col-span-5 aspect-[4/3] w-full overflow-hidden rounded bg-surface-container-low">
                <FoodImage
                  src={STITCH_IMAGES.catKombinasi}
                  alt="Martabak manis Kombinasi paduan dua topping favorit"
                  placeholderLabel="Kombinasi"
                  width="320"
                  height="240"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="sm:col-span-7 flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <h3 className="font-headline text-headline-md text-primary">Kombinasi</h3>
                  <span
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-secondary-container text-on-secondary-container shrink-0"
                    aria-hidden="true"
                  >
                    <span className="material-symbols-outlined text-title-md">arrow_forward</span>
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                  Perpaduan dua hingga empat topping spesial (cokelat, kacang sangrai, keju cheddar,
                  hingga pandan) dalam satu loyang.
                </p>
                <span className="font-label text-label-sm text-secondary">Mulai Rp 25.000</span>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section id="menu" className="py-section-sm md:py-section-lg">
        <div className="max-w-6xl mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-gutter-xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
            <div className="flex flex-col gap-gutter-sm">
              <h2 className="font-headline text-headline-lg text-primary text-balance">
                Menu Unggulan Hari Ini
              </h2>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Dipanggang sesuai pesanan agar tiba hangat di tangan Anda.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Filter kategori menu">
              {[
                { key: 'Semua', label: 'Semua Menu' },
                { key: 'nonkombinasi', label: 'Non-Kombinasi' },
                { key: 'kombinasi', label: 'Kombinasi' },
              ].map((tab) => {
                const isActive = activeCategory === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setActiveCategory(tab.key)}
                    className={`font-label text-label-sm px-4 py-2.5 min-h-[44px] rounded-full transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      isActive
                        ? 'bg-primary text-on-primary'
                        : 'bg-surface-container text-on-surface-variant border border-outline-variant hover:border-primary'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {isLoading ? (
            <ProductGridSkeleton count={6} />
          ) : error ? (
            <ErrorState title="Gagal memuat menu" message={error} onRetry={fetchProducts} />
          ) : filteredProducts.length === 0 ? (
            <EmptyState
              icon="bakery_dining"
              title="Menu belum tersedia"
              description="Belum ada varian martabak pada kategori ini."
              actionLabel="Tampilkan Semua Menu"
              onAction={() => setActiveCategory('Semua')}
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} onAddToCart={addItem} />
              ))}
            </div>
          )}

          <div className="flex justify-center">
            <Link
              to="/menu"
              className="inline-flex items-center justify-center gap-gutter-sm min-h-[44px] bg-surface-container text-primary border border-outline-variant font-label text-label-lg px-gutter-lg py-3 rounded-full transition-colors duration-state-change ease-state-change hover:bg-primary hover:text-on-primary hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span>Lihat Menu Lengkap</span>
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_forward
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Easy Online Ordering & Delivery Information Section */}
      <section
        id="cara-pesan"
        className="py-section-sm md:py-section-lg bg-surface-container-low border-t border-outline-variant"
      >
        <div className="max-w-6xl mx-auto px-page-margin md:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
              <div className="flex flex-col gap-gutter-sm">
                <h2 className="font-headline text-headline-lg text-primary text-balance">
                  Pesan Online Mudah, Tanpa Buat Akun
                </h2>
                <p className="font-body text-body-md text-on-surface-variant text-pretty">
                  Tidak perlu daftar atau login. Cukup pilih varian martabak favoritmu dan kirim
                  pesanan langsung dalam hitungan menit.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md items-stretch">
                <article className="bg-surface-container border border-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm h-full">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      restaurant_menu
                    </span>
                  </span>
                  <h3 className="font-title text-title-md text-primary">Pilih Varian</h3>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    Tentukan martabak Non-Kombinasi atau Kombinasi yang diinginkan.
                  </p>
                </article>

                <article className="bg-surface-container border border-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm h-full">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      shopping_bag
                    </span>
                  </span>
                  <h3 className="font-title text-title-md text-primary">Isi Keranjang</h3>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    Masukkan jumlah loyang ke keranjang tanpa perlu login atau daftar.
                  </p>
                </article>

                <article className="bg-surface-container border border-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-sm h-full">
                  <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-secondary-container text-on-secondary-container">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      local_shipping
                    </span>
                  </span>
                  <h3 className="font-title text-title-md text-primary">Antar Hangat</h3>
                  <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                    Kami panggang segar dan antar langsung ke alamat Anda di Sekaran.
                  </p>
                </article>
              </div>
            </div>

            <div
              id="tentang-kami"
              className="lg:col-span-5 bg-primary text-on-primary rounded-md p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-md"
            >
              <div className="inline-flex items-center gap-gutter-sm">
                <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-caramel-orange text-on-caramel-orange shrink-0">
                  <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                    location_on
                  </span>
                </span>
                <h2 className="font-headline text-headline-md text-on-primary">
                  Informasi Pengantaran
                </h2>
              </div>

              <p className="font-body text-body-md text-primary-container text-pretty">
                Layanan pesan antar saat ini tersedia khusus untuk wilayah{' '}
                <strong className="font-bold text-on-primary">
                  Kecamatan Sekaran, Kabupaten Lamongan
                </strong>
                , Jawa Timur.
              </p>

              <div className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-outline">
                <div className="flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-title-md text-caramel-orange" aria-hidden="true">
                    schedule
                  </span>
                  <span className="font-body text-body-sm text-on-primary">
                    Jam operasional akan diinformasikan saat pemesanan dibuka
                  </span>
                </div>
                <div className="flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-title-md text-caramel-orange" aria-hidden="true">
                    delivery_dining
                  </span>
                  <span className="font-body text-body-sm text-on-primary">
                    Dipanggang hangat sesuai pesanan sebelum diantar
                  </span>
                </div>
                <div className="flex items-center gap-gutter-sm">
                  <span className="material-symbols-outlined text-title-md text-caramel-orange" aria-hidden="true">
                    payments
                  </span>
                  <span className="font-body text-body-sm text-on-primary">
                    Informasi metode pembayaran dikonfirmasi saat pemesanan
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
