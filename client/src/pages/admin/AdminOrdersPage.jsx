import { useCallback, useEffect, useMemo, useState } from 'react';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { OrderDetailModal } from '../../components/admin/OrderDetailModal';
import { OrderStatusBadge } from '../../components/ui/Badge';
import { EmptyState, ErrorState, TableSkeleton } from '../../components/ui/StateFeedback';
import { api } from '../../services/api';
import { ORDER_STATUSES } from '../../utils/constants';
import { formatDateTimeId, formatRupiah } from '../../utils/format';

export function AdminOrdersPage() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeStatus, setActiveStatus] = useState('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [updatingId, setUpdatingId] = useState(null);
  const [actionError, setActionError] = useState('');

  const fetchOrders = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const res = await api.getOrders();
      setOrders(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      setError(err.message || 'Gagal memuat daftar pesanan.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const filteredOrders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return orders.filter((order) => {
      const matchStatus = activeStatus === 'Semua' || order.status === activeStatus;
      const matchSearch =
        !q ||
        (order.order_code || '').toLowerCase().includes(q) ||
        (order.customer_name || '').toLowerCase().includes(q) ||
        (order.whatsapp_number || '').toLowerCase().includes(q) ||
        (order.desa || '').toLowerCase().includes(q);
      return matchStatus && matchSearch;
    });
  }, [orders, activeStatus, searchQuery]);

  const handleStatusUpdate = async (orderId, newStatus) => {
    setUpdatingId(orderId);
    setActionError('');
    try {
      const res = await api.updateOrderStatus(orderId, newStatus);
      const updated = res.data;
      setOrders((prev) =>
        prev.map((o) =>
          o.id === orderId ? { ...o, status: updated.status, updated_at: updated.updated_at } : o
        )
      );
      setSelectedOrder((prev) =>
        prev && prev.id === orderId ? { ...prev, status: updated.status } : prev
      );
    } catch (err) {
      setActionError(err.message || 'Gagal memperbarui status pesanan.');
      throw err;
    } finally {
      setUpdatingId(null);
    }
  };

  return (
    <AdminLayout>
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md border-b border-outline-variant pb-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-primary">Manajemen Pesanan</h1>
          <p className="font-body text-body-md text-on-surface-variant">
            Kelola seluruh pesanan pelanggan yang masuk dan perbarui tahapan pemrosesannya.
          </p>
        </div>

        <div className="inline-flex items-center gap-gutter-sm self-start sm:self-auto px-3.5 py-2 rounded-full bg-surface-container border border-outline-variant">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-success" aria-hidden="true" />
          <span className="font-label text-label-sm text-primary">Kec. Sekaran, Kab. Lamongan</span>
        </div>
      </header>

      <section aria-label="Filter dan pencarian pesanan" className="flex flex-col gap-gutter-md">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-gutter-md">
          <div className="relative w-full md:w-96">
            <label htmlFor="order-search-input" className="sr-only">
              Cari nomor pesanan atau nama pelanggan
            </label>
            <span
              className="material-symbols-outlined text-title-md text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              id="order-search-input"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nomor pesanan, nama, atau desa..."
              className="w-full min-h-[44px] bg-surface-container border border-outline-variant rounded-full pl-10 pr-4 py-2.5 font-body text-body-sm text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
            />
          </div>

          <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
            Menampilkan {filteredOrders.length} pesanan
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-gutter-sm" role="group" aria-label="Filter status pesanan">
          {['Semua', ...ORDER_STATUSES].map((st) => {
            const isActive = activeStatus === st;
            return (
              <button
                key={st}
                type="button"
                onClick={() => setActiveStatus(st)}
                className={`font-label text-label-sm px-3.5 py-2 min-h-[40px] rounded-full transition-colors duration-state-change ease-state-change ${
                  isActive
                    ? 'bg-primary text-on-primary'
                    : 'bg-surface-container text-on-surface-variant border border-outline-variant hover:border-primary'
                }`}
              >
                {st === 'Semua' ? 'Semua Pesanan' : st}
              </button>
            );
          })}
        </div>
      </section>

      {actionError && <ErrorState title="Gagal memperbarui status" message={actionError} />}

      <section aria-label="Daftar pesanan pelanggan" className="bg-surface-container border border-outline-variant rounded-md flex flex-col">
        {isLoading ? (
          <TableSkeleton rows={6} cols={7} />
        ) : error ? (
          <div className="p-gutter-lg">
            <ErrorState title="Gagal memuat daftar pesanan" message={error} onRetry={fetchOrders} />
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="p-gutter-lg">
            <EmptyState
              icon="search_off"
              title="Pesanan tidak ditemukan"
              description="Coba kata kunci lain atau pilih filter Semua Pesanan."
              actionLabel="Reset Filter"
              onAction={() => {
                setActiveStatus('Semua');
                setSearchQuery('');
              }}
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
                    Nomor WhatsApp
                  </th>
                  <th scope="col" className="px-3 py-3.5 font-label text-label-sm text-primary whitespace-nowrap">
                    Tanggal Pesanan
                  </th>
                  <th scope="col" className="px-3 py-3.5 font-label text-label-sm text-primary whitespace-nowrap">
                    Total Harga
                  </th>
                  <th scope="col" className="px-3 py-3.5 font-label text-label-sm text-primary whitespace-nowrap">
                    Status Pesanan
                  </th>
                  <th scope="col" className="px-3 py-3.5 font-label text-label-sm text-primary text-right whitespace-nowrap">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {filteredOrders.map((order) => (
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
                    <td className="px-3 py-4 font-mono text-mono-sm text-on-surface-variant whitespace-nowrap tabular-nums">
                      {order.whatsapp_number}
                    </td>
                    <td className="px-3 py-4 font-body text-body-sm text-on-surface-variant whitespace-nowrap tabular-nums">
                      {formatDateTimeId(order.created_at)}
                    </td>
                    <td className="px-3 py-4 font-title text-title-md text-primary whitespace-nowrap tabular-nums">
                      {formatRupiah(order.total_amount)}
                    </td>
                    <td className="px-3 py-4 whitespace-nowrap">
                      <div className="flex flex-col gap-1">
                        <OrderStatusBadge status={order.status} />
                        <select
                          aria-label={`Ubah status pesanan ${order.order_code}`}
                          value={order.status}
                          disabled={updatingId === order.id}
                          onChange={(e) => handleStatusUpdate(order.id, e.target.value)}
                          className="bg-surface-container-low border border-outline-variant rounded px-2 py-1 font-body text-body-sm text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                        >
                          {ORDER_STATUSES.map((st) => (
                            <option key={st} value={st}>
                              {st}
                            </option>
                          ))}
                        </select>
                      </div>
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
        onStatusUpdate={handleStatusUpdate}
      />
    </AdminLayout>
  );
}
