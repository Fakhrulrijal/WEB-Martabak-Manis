import { mapCategoryLabel } from '../../utils/format';

export function CategoryBadge({ category }) {
  const isKombinasi = category === 'kombinasi' || category === 'Kombinasi';
  const classes = isKombinasi
    ? 'bg-secondary-container text-on-secondary-container'
    : 'bg-surface-container-high text-on-surface-variant';

  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 rounded-full font-label text-label-sm ${classes}`}
    >
      {mapCategoryLabel(category)}
    </span>
  );
}

const ORDER_STATUS_STYLES = {
  'Menunggu Konfirmasi': 'bg-surface-container-high text-primary',
  'Pesanan Dikonfirmasi': 'bg-primary-container text-on-primary-container',
  'Sedang Dibuat': 'bg-caramel-orange text-on-caramel-orange',
  'Siap Dikirim': 'bg-secondary-container text-on-secondary-container',
  'Dalam Perjalanan': 'bg-primary text-on-primary',
  'Pesanan Selesai': 'bg-success text-on-success',
  Dibatalkan: 'bg-error text-on-error',
};

export function OrderStatusBadge({ status }) {
  const style = ORDER_STATUS_STYLES[status] || 'bg-surface-container-high text-primary';
  return (
    <span
      role="status"
      className={`inline-flex items-center px-3 py-1 rounded-full font-label text-label-sm whitespace-nowrap ${style}`}
    >
      {status}
    </span>
  );
}

export function AvailabilityBadge({ isAvailable }) {
  return (
    <span
      role="status"
      className={`inline-flex items-center px-3 py-1 rounded-full font-label text-label-sm whitespace-nowrap ${
        isAvailable ? 'bg-success text-on-success' : 'bg-error text-on-error'
      }`}
    >
      {isAvailable ? 'Tersedia' : 'Tidak Tersedia'}
    </span>
  );
}
