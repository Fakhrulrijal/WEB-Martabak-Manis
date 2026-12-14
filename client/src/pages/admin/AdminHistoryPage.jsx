import { useCallback, useEffect, useMemo, useState } from 'react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { OrderDetailModal } from '../../components/admin/OrderDetailModal';
import { OrderStatusBadge } from '../../components/ui/Badge';
import { EmptyState, ErrorState, TableSkeleton } from '../../components/ui/StateFeedback';
import { api } from '../../services/api';
import { formatDateTimeId, formatRupiah, toLocalDateKey } from '../../utils/format';

const ARCHIVE_STATUSES = ['Pesanan Selesai', 'Dibatalkan'];

export function AdminHistoryPage() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeStatus, setActiveStatus] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [dateStart, setDateStart] = useState('');
  const [dateEnd, setDateEnd] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const fetchOrders = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const res = await api.getOrders();
      const all = Array.isArray(res.data) ? res.data : [];
      setOrders(all.filter((o) => ARCHIVE_STATUSES.includes(o.status)));
    } catch (err) {
      setError(err.message || 'Gagal memuat riwayat pesanan.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const filteredHistory = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((order) => {
      const matchStatus = activeStatus === 'Semua' || order.status === activeStatus;
      const matchSearch =
        !q ||
        (order.order_code || '').toLowerCase().includes(q) ||
        (order.customer_name || '').toLowerCase().includes(q);
      const dateKey = toLocalDateKey(order.created_at);
      const matchStart = !dateStart || dateKey >= dateStart;
      const matchEnd = !dateEnd || dateKey <= dateEnd;
      return matchStatus && matchSearch && matchStart && matchEnd;
    });
  }, [orders, activeStatus, searchQuery, dateStart, dateEnd]);

  const summary = useMemo(() => {
    const completed = filteredHistory.filter((o) => o.status === 'Pesanan Selesai');
    const totalSales = completed.reduce((sum, o) => sum + Number(o.total_amount || 0), 0);
    return {
      completedCount: completed.length,
      totalSales,
    };
  }, [filteredHistory]);

  const resetAllFilters = () => {
    setActiveStatus('Semua');
    setSearchQuery('');
    setDateStart('');
    setDateEnd('');
  };

  return (
    <AdminLayout>
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md border-b border-outline-variant pb-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-primary">Riwayat Pesanan</h1>
          <p className="font-body text-body-md text-on-surface-variant">
            Tinjau arsip pesanan pelanggan yang telah selesai maupun dibatalkan beserta ringkasan
            penjualan.
          </p>
        </div>

        <div className="inline-flex items-center gap-gutter-sm self-start sm:self-auto shrink-0 whitespace-nowrap px-3.5 py-2 rounded-full bg-surface-container border border-outline-variant">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-success shrink-0" aria-hidden="true" />
          <span className="font-label text-label-sm text-primary">Kec. Sekaran, Kab. Lamongan</span>
        </div>
      </header>

      {/* Period Summary Cards */}
      <section aria-label="Ringkasan periode dipilih" className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
        <article className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-on-surface-variant">
              Total Pesanan Selesai (Periode Dipilih)
            </span>
            <span className="font-headline text-headline-lg text-primary tabular-nums">
              {isLoading ? '-' : `${summary.completedCount} Pesanan`}
            </span>
            <span className="font-body text-body-sm text-on-surface-variant">
              Pesanan yang berhasil diselesaikan
            </span>
          </div>
          <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-container text-on-primary-container shrink-0">
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              task_alt
            </span>
          </span>
        </article>

        <article className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex items-center justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <span className="font-label text-label-sm text-on-surface-variant">
              Total Penjualan (Periode Dipilih)
            </span>
            <span className="font-headline text-headline-lg text-primary tabular-nums">
              {isLoading ? '-' : formatRupiah(summary.totalSales)}
            </span>
            <span className="font-body text-body-sm text-on-surface-variant">
              Tidak termasuk pesanan yang dibatalkan
            </span>
          </div>
          <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-caramel-orange text-on-caramel-orange shrink-0">
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              payments
            </span>
          </span>
        </article>
      </section>

      {/* Search, Status Filter & Date Range Filter */}
      <section
        aria-label="Filter dan pencarian riwayat pesanan"
        className="bg-surface-container border border-outline-variant rounded-md p-gutter-md flex flex-col gap-gutter-md"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs w-full lg:w-80">
            <label htmlFor="history-search-input" className="font-label text-label-sm text-primary">
              Cari Pesanan
            </label>
            <div className="relative">
              <span
                className="material-symbols-outlined text-title-md text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                id="history-search-input"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Nomor pesanan atau nama..."
                className="w-full min-h-[44px] bg-surface-container border border-outline-variant rounded-full pl-10 pr-4 py-2 font-body text-body-sm text-on-surface placeholder:text-on-surface-variant focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-end gap-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="date-start-input" className="font-label text-label-sm text-primary">
                Dari Tanggal
              </label>
              <input
                id="date-start-input"
                type="date"
                value={dateStart}
                onChange={(e) => setDateStart(e.target.value)}
                className="min-h-[44px] bg-surface-container border border-outline-variant rounded px-3 py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="date-end-input" className="font-label text-label-sm text-primary">
                Sampai Tanggal
              </label>
              <input
                id="date-end-input"
                type="date"
                value={dateEnd}
                onChange={(e) => setDateEnd(e.target.value)}
                className="min-h-[44px] bg-surface-container border border-outline-variant rounded px-3 py-2 font-body text-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </div>
            <button
              type="button"
              onClick={() => {
                setDateStart('');
                setDateEnd('');
              }}
              className="inline-flex items-center gap-gutter-xs min-h-[44px] bg-surface-container-low text-primary border border-outline-variant font-label text-label-sm px-3.5 py-2 rounded-full hover:bg-primary hover:text-on-primary transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                restart_alt
              </span>
              <span>Reset Tanggal</span>
            </button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
          <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Filter status akhir pesanan">
            {[
              { key: 'Semua', label: 'Semua Riwayat' },
              { key: 'Pesanan Selesai', label: 'Pesanan Selesai' },
              { key: 'Dibatalkan', label: 'Dibatalkan' },
            ].map((tab) => {
              const isActive = activeStatus === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => setActiveStatus(tab.key)}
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
            Menampilkan {filteredHistory.length} riwayat pesanan
          </span>
        </div>
      </section>

      {/* Order History Table */}
      <section aria-label="Tabel riwayat pesanan" className="bg-surface-container border border-outline-variant rounded-md flex flex-col">
        {isLoading ? (
          <TableSkeleton rows={5} cols={7} />
        ) : error ? (
          <div className="p-gutter-lg">
            <ErrorState title="Gagal memuat riwayat pesanan" message={error} onRetry={fetchOrders} />
          </div>
        ) : filteredHistory.length === 0 ? (
          <div className="p-gutter-lg">
            <EmptyState
              icon="history_toggle_off"
              title="Riwayat tidak ditemukan"
              description="Coba ubah rentang tanggal, kata kunci pencarian, atau pilih Semua Riwayat."
              actionLabel="Reset Filter"
              onAction={resetAllFilters}
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low border-b border-outline-variant">
                  <th scope="col" className="px-3 py-3.5 font-label text-label-sm text-primary whitespace-nowrap">
                    Nomor Pesanan
                  </th>
                  <th scope="col" className="px-3 py-3.5 font-label text-label-sm text-primary whitespace-nowrap">
                    Nama Pelanggan
                  </th>
                  <th scope="col" className="px-3 py-3.5 font-label text-label-sm text-primary whitespace-nowrap">
                    Tanggal Pesanan
                  </th>
                  <th scope="col" className="px-3 py-3.5 font-label text-label-sm text-primary whitespace-nowrap">
                    Produk Dipesan
                  </th>
                  <th scope="col" className="px-3 py-3.5 font-label text-label-sm text-primary whitespace-nowrap">
                    Total Harga
                  </th>
                  <th scope="col" className="px-3 py-3.5 font-label text-label-sm text-primary whitespace-nowrap">
                    Status Akhir
                  </th>
                  <th scope="col" className="px-3 py-3.5 font-label text-label-sm text-primary text-right whitespace-nowrap">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {filteredHistory.map((order) => (
                  <tr
                    key={order.id}
                    className="hover:bg-surface-container-low transition-colors duration-state-change ease-state-change"
                  >
                    <td className="px-3 py-4 font-mono text-mono-sm text-primary whitespace-nowrap">
                      {order.order_code}
                    </td>
                    <td className="px-3 py-4 font-title text-title-md text-on-surface whitespace-nowrap">
                      {order.customer_name}
                    </td>
                    <td className="px-3 py-4 font-body text-body-sm text-on-surface-variant whitespace-nowrap tabular-nums">
                      {formatDateTimeId(order.created_at)}
                    </td>
                    <td className="px-3 py-4 font-body text-body-sm text-on-surface">
                      {(order.items || [])
                        .map((i) => `${i.quantity}x ${i.product_name}`)
                        .join(', ')}
                    </td>
                    <td className="px-3 py-4 font-title text-title-md text-primary whitespace-nowrap tabular-nums">
                      {formatRupiah(order.total_amount)}
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap">
                      <OrderStatusBadge status={order.status} />
                    </td>
                    <td className="px-3 py-4 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(order)}
                        className="inline-flex items-center gap-gutter-xs bg-surface-container text-primary border border-outline-variant font-label text-label-sm px-3.5 py-2 rounded-full hover:bg-primary hover:text-on-primary transition-colors duration-state-change ease-state-change"
                      >
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          visibility
                        </span>
                        <span>Lihat Detail</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <OrderDetailModal
        order={selectedOrder}
        isOpen={Boolean(selectedOrder)}
        onClose={() => setSelectedOrder(null)}
      />
    </AdminLayout>
  );
}
