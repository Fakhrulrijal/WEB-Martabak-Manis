import { useCallback, useEffect, useMemo, useState } from 'react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { ProductFormModal } from '../../components/admin/ProductFormModal';
import { AvailabilityBadge, CategoryBadge } from '../../components/ui/Badge';
import { FoodImage } from '../../components/ui/FoodImage';
import { EmptyState, ErrorState, TableSkeleton } from '../../components/ui/StateFeedback';
import { api } from '../../services/api';
import { formatRupiah, resolveProductImage } from '../../utils/format';

export function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [actionError, setActionError] = useState('');
  const [activeCategory, setActiveCategory] = useState('Semua');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const fetchProducts = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const res = await api.getProducts();
      setProducts(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      setError(err.message || 'Gagal memuat daftar produk.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'Semua') return products;
    return products.filter((p) => p.category === activeCategory);
  }, [products, activeCategory]);

  const handleSaveProduct = async (payload, productId) => {
    setActionError('');
    if (productId) {
      const res = await api.updateProduct(productId, payload);
      setProducts((prev) => prev.map((p) => (p.id === productId ? res.data : p)));
    } else {
      const res = await api.createProduct(payload);
      setProducts((prev) => [res.data, ...prev]);
    }
  };

  const handleToggleAvailability = async (product) => {
    setActionError('');
    try {
      const res = await api.updateProductAvailability(product.id, !product.is_available);
      setProducts((prev) =>
        prev.map((p) =>
          p.id === product.id ? { ...p, is_available: res.data.is_available } : p
        )
      );
    } catch (err) {
      setActionError(err.message || 'Gagal mengubah ketersediaan produk.');
    }
  };

  const handleDeleteProduct = async (product) => {
    setActionError('');
    try {
      await api.deleteProduct(product.id);
      setProducts((prev) => prev.filter((p) => p.id !== product.id));
    } catch (err) {
      setActionError(err.message || 'Gagal menghapus produk.');
    }
  };

  return (
    <AdminLayout>
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md border-b border-outline-variant pb-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-primary">Manajemen Produk</h1>
          <p className="font-body text-body-md text-on-surface-variant">
            Kelola daftar menu martabak, kategori, ketersediaan, serta harga jual resmi.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingProduct(null);
            setModalOpen(true);
          }}
          className="inline-flex items-center justify-center gap-gutter-xs self-start sm:self-auto min-h-[44px] bg-caramel-orange text-on-caramel-orange font-label text-label-lg px-5 py-3 rounded-full hover:bg-secondary hover:text-on-secondary transition-colors duration-state-change ease-state-change"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            add
          </span>
          <span>Tambah Produk</span>
        </button>
      </header>

      <section aria-label="Filter kategori produk" className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
        <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Kategori menu">
          {[
            { key: 'Semua', label: 'Semua Produk' },
            { key: 'nonkombinasi', label: 'Non-Kombinasi' },
            { key: 'kombinasi', label: 'Kombinasi' },
          ].map((tab) => {
            const isActive = activeCategory === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveCategory(tab.key)}
                className={`font-label text-label-sm px-4 py-2 min-h-[40px] rounded-full transition-colors duration-state-change ease-state-change ${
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

        <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
          Menampilkan {filteredProducts.length} produk
        </span>
      </section>

      {actionError && <ErrorState title="Aksi produk gagal" message={actionError} />}

      <section aria-label="Daftar menu martabak" className="bg-surface-container border border-outline-variant rounded-md flex flex-col">
        {isLoading ? (
          <TableSkeleton rows={6} cols={5} />
        ) : error ? (
          <div className="p-gutter-lg">
            <ErrorState title="Gagal memuat produk" message={error} onRetry={fetchProducts} />
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="p-gutter-lg">
            <EmptyState
              icon="restaurant_menu"
              title="Belum ada produk"
              description="Tambahkan menu martabak manis pertama Anda."
              actionLabel="Tambah Produk"
              onAction={() => {
                setEditingProduct(null);
                setModalOpen(true);
              }}
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low border-b border-outline-variant">
                  <th scope="col" className="px-3 py-3.5 font-label text-label-sm text-primary whitespace-nowrap">
                    Produk
                  </th>
                  <th scope="col" className="px-3 py-3.5 font-label text-label-sm text-primary whitespace-nowrap">
                    Kategori
                  </th>
                  <th scope="col" className="px-3 py-3.5 font-label text-label-sm text-primary whitespace-nowrap">
                    Harga
                  </th>
                  <th scope="col" className="px-3 py-3.5 font-label text-label-sm text-primary whitespace-nowrap">
                    Ketersediaan
                  </th>
                  <th scope="col" className="px-3 py-3.5 font-label text-label-sm text-primary text-right whitespace-nowrap">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {filteredProducts.map((product) => (
                  <tr
                    key={product.id}
                    className="hover:bg-surface-container-low transition-colors duration-state-change ease-state-change"
                  >
                    <td className="px-3 py-4">
                      <div className="flex items-center gap-gutter-sm">
                        <FoodImage
                          src={resolveProductImage(product)}
                          alt={product.name}
                          placeholderLabel={product.name}
                          width="56"
                          height="56"
                          className="w-14 h-14 rounded object-cover border border-outline-variant shrink-0 bg-surface-container-low"
                        />
                        <div className="flex flex-col">
                          <span className="font-title text-title-md text-on-surface">
                            {product.name}
                          </span>
                          <span className="font-body text-body-sm text-on-surface-variant line-clamp-1">
                            {product.description || '-'}
                          </span>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap">
                      <CategoryBadge category={product.category} />
                    </td>
                    <td className="px-3 py-4 font-title text-title-md text-primary whitespace-nowrap tabular-nums">
                      {formatRupiah(product.price)}
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => handleToggleAvailability(product)}
                        title="Klik untuk ubah ketersediaan"
                        className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        <AvailabilityBadge isAvailable={product.is_available} />
                      </button>
                    </td>
                    <td className="px-3 py-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-gutter-xs">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingProduct(product);
                            setModalOpen(true);
                          }}
                          className="inline-flex items-center gap-gutter-xs bg-surface-container text-primary border border-outline-variant font-label text-label-sm px-3 py-2 rounded-full hover:bg-primary hover:text-on-primary transition-colors duration-state-change ease-state-change"
                        >
                          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                            edit
                          </span>
                          <span>Edit</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteProduct(product)}
                          className="inline-flex items-center gap-gutter-xs bg-surface-container text-error border border-outline-variant font-label text-label-sm px-3 py-2 rounded-full hover:bg-error hover:text-on-error transition-colors duration-state-change ease-state-change"
                        >
                          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                            delete
                          </span>
                          <span>Hapus</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <ProductFormModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialProduct={editingProduct}
        onSave={handleSaveProduct}
      />
    </AdminLayout>
  );
}
