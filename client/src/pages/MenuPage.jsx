import { useCallback, useEffect, useMemo, useState } from 'react';
import { PublicLayout } from '../components/layout/PublicLayout';
import { ProductCard } from '../components/storefront/ProductCard';
import { EmptyState, ErrorState, ProductGridSkeleton } from '../components/ui/StateFeedback';
import { useCart } from '../context/CartContext';
import { api } from '../services/api';

export function MenuPage() {
  const { addItem } = useCart();
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');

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

  const counts = useMemo(() => {
    const nonKombinasi = products.filter((p) => p.category === 'nonkombinasi').length;
    const kombinasi = products.filter((p) => p.category === 'kombinasi').length;
    return { total: products.length, nonKombinasi, kombinasi };
  }, [products]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return products.filter((p) => {
      const matchCat = activeCategory === 'Semua' || p.category === activeCategory;
      const matchSearch =
        !q ||
        (p.name || '').toLowerCase().includes(q) ||
        (p.description || '').toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [products, activeCategory, searchQuery]);

  const nonKombinasiList = useMemo(
    () => filteredProducts.filter((p) => p.category === 'nonkombinasi'),
    [filteredProducts]
  );

  const kombinasiList = useMemo(
    () => filteredProducts.filter((p) => p.category === 'kombinasi'),
    [filteredProducts]
  );

  const resetFilters = () => {
    setActiveCategory('Semua');
    setSearchQuery('');
  };

  return (
    <PublicLayout>
      <section className="py-section-sm md:py-section-lg bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-6xl mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <div className="inline-flex items-center gap-gutter-sm self-start px-3 py-1.5 rounded-full bg-surface-container border border-outline-variant">
              <span
                role="status"
                aria-label="Area layanan aktif"
                className="inline-block w-2.5 h-2.5 rounded-full bg-success"
              />
              <span className="font-label text-label-sm text-on-surface-variant">
                Khusus Kecamatan Sekaran, Kab. Lamongan
              </span>
            </div>

            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-primary text-balance">
              Menu Lengkap Martabak Manis
            </h1>

            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Pilih varian Non-Kombinasi atau Kombinasi favoritmu. Pesanan dapat langsung dimasukkan
              ke keranjang tanpa perlu buat akun.
            </p>
          </div>

          <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
            <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Filter kategori menu">
              {[
                { key: 'Semua', label: `Semua Menu (${counts.total})` },
                { key: 'nonkombinasi', label: `Non-Kombinasi (${counts.nonKombinasi})` },
                { key: 'kombinasi', label: `Kombinasi (${counts.kombinasi})` },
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

            <div className="relative w-full md:w-72">
              <label htmlFor="menu-search" className="sr-only">
                Cari varian martabak
              </label>
              <span
                className="material-symbols-outlined text-title-md text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                id="menu-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari varian rasa..."
                className="w-full min-h-[44px] bg-surface-container border border-outline-variant rounded-full pl-10 pr-4 py-2.5 font-body text-body-sm text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-section-sm md:py-section-lg">
        <div className="max-w-6xl mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-gutter-xl">
          {isLoading ? (
            <ProductGridSkeleton count={6} />
          ) : error ? (
            <ErrorState title="Gagal memuat menu lengkap" message={error} onRetry={fetchProducts} />
          ) : filteredProducts.length === 0 ? (
            <EmptyState
              icon="search_off"
              title="Varian tidak ditemukan"
              description="Coba kata kunci lain atau tampilkan semua menu."
              actionLabel="Tampilkan Semua Menu"
              onAction={resetFilters}
            />
          ) : (
            <>
              {nonKombinasiList.length > 0 && (
                <div className="flex flex-col gap-gutter-lg">
                  <div className="flex flex-col gap-gutter-xs border-b border-outline-variant pb-gutter-sm">
                    <h2 className="font-headline text-headline-lg text-primary">Non-Kombinasi</h2>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Satu pilihan topping klasik dengan cita rasa autentik.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
                    {nonKombinasiList.map((product) => (
                      <ProductCard key={product.id} product={product} onAddToCart={addItem} />
                    ))}
                  </div>
                </div>
              )}

              {kombinasiList.length > 0 && (
                <div className="flex flex-col gap-gutter-lg">
                  <div className="flex flex-col gap-gutter-xs border-b border-outline-variant pb-gutter-sm">
                    <h2 className="font-headline text-headline-lg text-primary">Kombinasi</h2>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Paduan dua hingga empat topping spesial dalam satu loyang hangat.
                    </p>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
                    {kombinasiList.map((product) => (
                      <ProductCard key={product.id} product={product} onAddToCart={addItem} />
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </PublicLayout>
  );
}
