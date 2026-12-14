import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AdminLayout } from '../../components/layout/AdminLayout';
import { OrderDetailModal } from '../../components/admin/OrderDetailModal';
import { OrderStatusBadge } from '../../components/ui/Badge';
import { EmptyState, ErrorState, TableSkeleton } from '../../components/ui/StateFeedback';
import { useAuth } from '../../context/AuthContext';
import { api } from '../../services/api';
import { formatDateTimeId, formatRupiah } from '../../utils/format';

const IN_PROGRESS_STATUSES = [
  'Pesanan Dikonfirmasi',
  'Sedang Dibuat',
  'Siap Dikirim',
  'Dalam Perjalanan',
];

export function AdminDashboardPage() {
  const { admin } = useAuth();
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);

  const fetchOrders = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const res = await api.getOrders();
      setOrders(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      setError(err.message || 'Gagal memuat data pesanan.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const metrics = useMemo(() => {
    const total = orders.length;
    const baru = orders.filter((o) => o.status === 'Menunggu Konfirmasi').length;
    const diproses = orders.filter((o) => IN_PROGRESS_STATUSES.includes(o.status)).length;
    const selesai = orders.filter((o) => o.status === 'Pesanan Selesai').length;
    return { total, baru, diproses, selesai };
  }, [orders]);

  const recentOrders = useMemo(() => orders.slice(0, 6), [orders]);

  return (
    <AdminLayout>
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md border-b border-outline-variant pb-gutter-lg">
        <div className="flex flex-col gap-gutter-xs">
          <h1 className="font-headline text-headline-lg text-primary">
            Selamat Datang, {admin?.full_name || 'Admin'}!
          </h1>
          <p className="font-body text-body-md text-on-surface-variant">
            Pantau pesanan masuk dan kelola status produksi toko Martabak Manis.
          </p>
        </div>

        <div className="inline-flex items-center gap-gutter-sm self-start sm:self-auto px-3.5 py-2 rounded-full bg-surface-container border border-outline-variant">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-success" aria-hidden="true" />
          <span className="font-label text-label-sm text-primary">Kec. Sekaran, Kab. Lamongan</span>
        </div>
      </header>

      {/* Summary Cards (4 Metrics) */}
      <section aria-label="Ringkasan pesanan" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch">
        <article className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-sm h-full">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-sm text-on-surface-variant">Total Pesanan</span>
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-surface-container-high text-primary">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                receipt_long
              </span>
            </span>
          </div>
          <span className="font-headline text-headline-lg text-primary tabular-nums">
            {isLoading ? '-' : metrics.total}
          </span>
          <span className="font-body text-body-sm text-on-surface-variant">
            Seluruh pesanan tercatat
          </span>
        </article>

        <article className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-sm h-full">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-sm text-on-surface-variant">Pesanan Baru</span>
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary-container text-on-primary-container">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                notifications_active
              </span>
            </span>
          </div>
          <span className="font-headline text-headline-lg text-primary tabular-nums">
            {isLoading ? '-' : metrics.baru}
          </span>
          <span className="font-body text-body-sm text-secondary">Perlu segera dikonfirmasi</span>
        </article>

        <article className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-sm h-full">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-sm text-on-surface-variant">Sedang Diproses</span>
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-secondary-container text-on-secondary-container">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                skillet
              </span>
            </span>
          </div>
          <span className="font-headline text-headline-lg text-primary tabular-nums">
            {isLoading ? '-' : metrics.diproses}
          </span>
          <span className="font-body text-body-sm text-on-surface-variant">
            Dikonfirmasi hingga diantar
          </span>
        </article>

        <article className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col justify-between gap-gutter-sm h-full">
          <div className="flex items-center justify-between gap-gutter-sm">
            <span className="font-label text-label-sm text-on-surface-variant">Pesanan Selesai</span>
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-success text-on-success">
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                task_alt
              </span>
            </span>
          </div>
          <span className="font-headline text-headline-lg text-primary tabular-nums">
            {isLoading ? '-' : metrics.selesai}
          </span>
          <span className="font-body text-body-sm text-success">Sudah diterima pelanggan</span>
        </article>
      </section>

      {/* Recent Orders Table */}
      <section className="bg-surface-container border border-outline-variant rounded-md flex flex-col">
        <div className="p-gutter-lg border-b border-outline-variant flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-headline text-headline-md text-primary">Pesanan Terbaru</h2>
            <p className="font-body text-body-sm text-on-surface-variant">
              Menampilkan pesanan terbaru yang masuk dari pelanggan.
            </p>
          </div>
          <Link
            to="/admin/pesanan"
            className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-secondary hover:text-primary"
          >
            <span>Kelola Semua Pesanan</span>
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_forward
            </span>
          </Link>
        </div>

        {isLoading ? (
          <TableSkeleton rows={5} cols={6} />
        ) : error ? (
          <div className="p-gutter-lg">
            <ErrorState title="Gagal memuat pesanan terbaru" message={error} onRetry={fetchOrders} />
          </div>
        ) : recentOrders.length === 0 ? (
          <div className="p-gutter-lg">
            <EmptyState
              icon="receipt_long"
              title="Belum ada pesanan masuk"
              description="Pesanan baru dari pelanggan akan muncul di sini secara otomatis."
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-surface-container-low border-b border-outline-variant">
                  <th scope="col" className="px-gutter-md py-3.5 font-label text-label-sm text-primary whitespace-nowrap">
                    Nomor Pesanan
                  </th>
                  <th scope="col" className="px-gutter-md py-3.5 font-label text-label-sm text-primary whitespace-nowrap">
                    Nama Pelanggan
                  </th>
                  <th scope="col" className="px-gutter-md py-3.5 font-label text-label-sm text-primary whitespace-nowrap">
                    Tanggal Pesanan
                  </th>
                  <th scope="col" className="px-gutter-md py-3.5 font-label text-label-sm text-primary whitespace-nowrap">
                    Total Harga
                  </th>
                  <th scope="col" className="px-gutter-md py-3.5 font-label text-label-sm text-primary whitespace-nowrap">
                    Status Pesanan
                  </th>
                  <th scope="col" className="px-gutter-md py-3.5 font-label text-label-sm text-primary text-right whitespace-nowrap">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-outline-variant">
                {recentOrders.map((order) => (
                  <tr
                    key={order.id}
                    className="hover:bg-surface-container-low transition-colors duration-state-change ease-state-change"
                  >
                    <td className="px-gutter-md py-4 font-mono text-mono-sm text-primary whitespace-nowrap">
                      {order.order_code}
                    </td>
                    <td className="px-gutter-md py-4 font-title text-title-md text-on-surface whitespace-nowrap">
                      {order.customer_name}
                    </td>
                    <td className="px-gutter-md py-4 font-body text-body-sm text-on-surface-variant whitespace-nowrap tabular-nums">
                      {formatDateTimeId(order.created_at)}
                    </td>
                    <td className="px-gutter-md py-4 font-title text-title-md text-primary whitespace-nowrap tabular-nums">
                      {formatRupiah(order.total_amount)}
                    </td>
                    <td className="px-gutter-md py-4 whitespace-nowrap">
                      <OrderStatusBadge status={order.status} />
                    </td>
                    <td className="px-gutter-md py-4 text-right whitespace-nowrap">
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
