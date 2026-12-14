import { STITCH_IMAGES } from './constants';

export function formatRupiah(amount) {
  const num = Number(amount) || 0;
  return 'Rp ' + num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

export function formatDateTimeId(dateValue) {
  if (!dateValue) return '-';
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return '-';
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(date);
}

export function toLocalDateKey(dateValue) {
  if (!dateValue) return '';
  const date = new Date(dateValue);
  if (Number.isNaN(date.getTime())) return '';
  const yyyy = date.getFullYear();
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const dd = String(date.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function mapCategoryLabel(category) {
  if (category === 'kombinasi') return 'Kombinasi';
  if (category === 'nonkombinasi') return 'Non-Kombinasi';
  return category || '-';
}

export function resolveProductImage(product) {
  if (product?.image_url && /^https?:\/\//i.test(product.image_url)) {
    return product.image_url;
  }
  const lower = (product?.name || '').toLowerCase();
  if (lower.includes('cokelat kacang')) return STITCH_IMAGES.cokelatKacang;
  if (lower.includes('keju cokelat') || lower.includes('cokelat keju')) return STITCH_IMAGES.kejuCokelat;
  if (lower.includes('pandan')) return STITCH_IMAGES.pandanKeju;
  if (lower.includes('jagung')) return STITCH_IMAGES.jagungKeju;
  if (lower.includes('red velvet')) return STITCH_IMAGES.redVelvetKeju;
  if (lower.includes('spesial') || lower.includes('komplit')) return STITCH_IMAGES.spesialKomplit;
  if (lower.includes('kacang')) return STITCH_IMAGES.kacangWijen;
  if (lower.includes('keju')) return STITCH_IMAGES.kejuSusu;
  return STITCH_IMAGES.cokelatKlasik;
}

export function formatOrderAddress(order) {
  if (!order) return '-';
  const parts = [];
  if (order.dusun) parts.push(`Dusun ${order.dusun}`);
  if (order.rt) parts.push(`RT ${order.rt}`);
  if (order.desa) parts.push(`Desa ${order.desa}`);
  parts.push('Kec. Sekaran, Kab. Lamongan');
  return parts.join(', ');
}
