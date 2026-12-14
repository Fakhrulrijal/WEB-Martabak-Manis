import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PublicLayout } from '../components/layout/PublicLayout';
import { DeliveryMapPicker } from '../components/storefront/DeliveryMapPicker';
import { EmptyState, ErrorState } from '../components/ui/StateFeedback';
import { useCart } from '../context/CartContext';
import { api } from '../services/api';
import { DEFAULT_COORDS, DESA_SEKARAN } from '../utils/constants';
import { formatOrderAddress, formatRupiah, mapCategoryLabel } from '../utils/format';

const PAYMENT_OPTIONS = [
  {
    value: 'Metode Pembayaran 1 (Placeholder)',
    desc: 'Detail metode pembayaran akan diperbarui setelah kebijakan pembayaran toko difinalisasi.',
  },
  {
    value: 'Metode Pembayaran 2 (Placeholder)',
    desc: 'Opsi pembayaran alternatif yang dapat disesuaikan sebelum peluncuran resmi.',
  },
  {
    value: 'Metode Pembayaran 3 (Placeholder)',
    desc: 'Slot metode pembayaran tambahan (belum difinalisasi).',
  },
];

export function CheckoutPage() {
  const { items, totalQuantity, totalAmount, deliveryDraft, clearCart } = useCart();

  const [customerName, setCustomerName] = useState(deliveryDraft.customer_name || '');
  const [whatsappNumber, setWhatsappNumber] = useState(deliveryDraft.whatsapp_number || '');
  const [desa, setDesa] = useState(
    DESA_SEKARAN.includes(deliveryDraft.desa) ? deliveryDraft.desa : 'Sekaran'
  );
  const [dusun, setDusun] = useState(deliveryDraft.dusun || '');
  const [rt, setRt] = useState(deliveryDraft.rt || '');
  const [landmark, setLandmark] = useState(deliveryDraft.landmark || '');
  const [notes, setNotes] = useState(deliveryDraft.notes || '');
  const [coords, setCoords] = useState(DEFAULT_COORDS);
  const [paymentMethod, setPaymentMethod] = useState(PAYMENT_OPTIONS[0].value);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);
  const [confirmedPayment, setConfirmedPayment] = useState('');

  const addressPreview = `Dusun ${dusun.trim() || '-'}, RT ${rt.trim() || '-'}, Desa ${desa}, Kec. Sekaran, Kab. Lamongan${
    landmark.trim() ? ` (${landmark.trim()})` : ''
  }`;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (items.length === 0) return;

    setSubmitError('');
    setIsSubmitting(true);

    const combinedNotes = [landmark.trim(), notes.trim()].filter(Boolean).join(' | ') || null;

    try {
      const payload = {
        customer_name: customerName.trim(),
        whatsapp_number: whatsappNumber.trim(),
        desa,
        dusun: dusun.trim(),
        rt: rt.trim(),
        latitude: coords.latitude,
        longitude: coords.longitude,
        notes: combinedNotes,
        items: items.map((item) => ({
          product_id: item.product_id,
          quantity: item.quantity,
        })),
      };

      const res = await api.createOrder(payload);
      setConfirmedOrder(res.data);
      setConfirmedPayment(paymentMethod);
      clearCart();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      setSubmitError(err.message || 'Gagal membuat pesanan. Periksa kembali data Anda.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <PublicLayout>
      <section className="py-section-sm bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-6xl mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-gutter-sm">
          <div>
            <Link
              to="/keranjang"
              className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-secondary hover:text-primary transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_back
              </span>
              <span>Kembali ke Keranjang Pesanan</span>
            </Link>
          </div>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-primary text-balance">
            Checkout &amp; Konfirmasi Pesanan
          </h1>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
            Lengkapi data pengantaran dan pilih metode pembayaran untuk mengirimkan pesanan langsung
            ke sistem toko tanpa perlu login atau membuat akun.
          </p>
        </div>
      </section>

      <section className="py-section-sm md:py-section-lg">
        <div className="max-w-6xl mx-auto px-page-margin md:px-gutter-xl">
          {confirmedOrder ? (
            <div className="bg-surface-container border border-outline-variant rounded-md p-gutter-xl max-w-2xl mx-auto flex flex-col gap-gutter-lg">
              <div className="flex items-center gap-gutter-md">
                <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-success text-on-success shrink-0">
                  <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                    check_circle
                  </span>
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <h2 className="font-headline text-headline-lg text-primary">
                    Pesanan Berhasil Dibuat
                  </h2>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Pesanan Anda telah tersimpan di sistem website dan diteruskan ke dasbor admin
                    toko.
                  </p>
                </div>
              </div>

              <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-md grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-on-surface-variant">
                    Nomor Pesanan
                  </span>
                  <span className="font-mono text-mono-sm text-primary">
                    {confirmedOrder.order_code}
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-on-surface-variant">
                    Status Pesanan
                  </span>
                  <span className="font-title text-title-md text-success">
                    Tersimpan · {confirmedOrder.status}
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs sm:col-span-2">
                  <span className="font-label text-label-sm text-on-surface-variant">
                    Alamat Pengantaran
                  </span>
                  <span className="font-body text-body-sm text-primary">
                    {formatOrderAddress(confirmedOrder)}
                  </span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-on-surface-variant">
                    Metode Pembayaran
                  </span>
                  <span className="font-body text-body-sm text-primary">{confirmedPayment}</span>
                </div>
                <div className="flex flex-col gap-gutter-xs">
                  <span className="font-label text-label-sm text-on-surface-variant">
                    Total Pesanan
                  </span>
                  <span className="font-title text-title-md text-primary tabular-nums">
                    {formatRupiah(confirmedOrder.total_amount)}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-gutter-md">
                <Link
                  to={`/lacak/${encodeURIComponent(confirmedOrder.order_code)}`}
                  className="inline-flex items-center justify-center gap-gutter-sm min-h-[44px] bg-caramel-orange text-on-caramel-orange font-label text-label-lg px-gutter-lg py-3 rounded-full transition-colors duration-state-change ease-state-change hover:bg-secondary hover:text-on-secondary"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    local_shipping
                  </span>
                  <span>Lacak Status Pesanan</span>
                </Link>
                <Link
                  to="/menu"
                  className="inline-flex items-center justify-center gap-gutter-sm min-h-[44px] bg-surface-container text-primary border border-outline-variant font-label text-label-lg px-gutter-lg py-3 rounded-full transition-colors duration-state-change ease-state-change hover:bg-primary hover:text-on-primary"
                >
                  <span>Lihat Menu Lainnya</span>
                </Link>
              </div>
            </div>
          ) : items.length === 0 ? (
            <EmptyState
              icon="shopping_bag"
              title="Keranjang masih kosong"
              description="Tambahkan minimal 1 varian martabak manis sebelum melakukan checkout."
              actionLabel="Lihat Menu Lengkap"
              onAction={() => {
                window.location.href = '/menu';
              }}
            />
          ) : (
            <form
              onSubmit={handleSubmit}
              className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start"
            >
              <div className="lg:col-span-8 flex flex-col gap-gutter-xl">
                {submitError && (
                  <ErrorState title="Pesanan belum dapat dikirim" message={submitError} />
                )}

                {/* 1. Customer Information */}
                <div className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs border-b border-outline-variant pb-gutter-sm">
                    <h2 className="font-headline text-headline-md text-primary">1. Data Pemesan</h2>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Digunakan untuk konfirmasi pesanan dan pengantaran tanpa perlu membuat akun.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <label htmlFor="checkout-name" className="font-label text-label-sm text-primary">
                        Nama Pemesan
                      </label>
                      <input
                        id="checkout-name"
                        type="text"
                        required
                        maxLength={100}
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Masukkan nama lengkap"
                        className="min-h-[44px] bg-surface-container-low border border-outline-variant rounded px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col gap-gutter-xs">
                      <label htmlFor="checkout-wa" className="font-label text-label-sm text-primary">
                        Nomor WhatsApp
                      </label>
                      <input
                        id="checkout-wa"
                        type="tel"
                        required
                        maxLength={20}
                        value={whatsappNumber}
                        onChange={(e) => setWhatsappNumber(e.target.value)}
                        placeholder="Contoh: 081234567890"
                        className="min-h-[44px] bg-surface-container-low border border-outline-variant rounded px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* 2. Delivery Location & Map Pin */}
                <div className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-lg">
                  <div className="flex flex-col gap-gutter-xs border-b border-outline-variant pb-gutter-sm">
                    <h2 className="font-headline text-headline-md text-primary">
                      2. Alamat &amp; Titik Lokasi Pengantaran
                    </h2>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Pengantaran saat ini khusus melayani wilayah{' '}
                      <strong className="font-bold text-primary">
                        Kecamatan Sekaran, Kabupaten Lamongan
                      </strong>
                      .
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-gutter-md">
                    <div className="sm:col-span-6 flex flex-col gap-gutter-xs">
                      <label htmlFor="checkout-village" className="font-label text-label-sm text-primary">
                        Desa (Kecamatan Sekaran)
                      </label>
                      <select
                        id="checkout-village"
                        required
                        value={desa}
                        onChange={(e) => setDesa(e.target.value)}
                        className="min-h-[44px] bg-surface-container-low border border-outline-variant rounded px-3.5 py-2.5 font-body text-body-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                      >
                        {DESA_SEKARAN.map((d) => (
                          <option key={d} value={d}>
                            Desa {d}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="sm:col-span-4 flex flex-col gap-gutter-xs">
                      <label htmlFor="checkout-dusun" className="font-label text-label-sm text-primary">
                        Dusun
                      </label>
                      <input
                        id="checkout-dusun"
                        type="text"
                        required
                        maxLength={100}
                        value={dusun}
                        onChange={(e) => setDusun(e.target.value)}
                        placeholder="Contoh: Krajan"
                        className="min-h-[44px] bg-surface-container-low border border-outline-variant rounded px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                      />
                    </div>

                    <div className="sm:col-span-2 flex flex-col gap-gutter-xs">
                      <label htmlFor="checkout-rt" className="font-label text-label-sm text-primary">
                        RT
                      </label>
                      <input
                        id="checkout-rt"
                        type="text"
                        required
                        maxLength={10}
                        value={rt}
                        onChange={(e) => setRt(e.target.value)}
                        placeholder="001"
                        className="min-h-[44px] bg-surface-container-low border border-outline-variant rounded px-3.5 py-2.5 font-body text-body-md text-on-surface tabular-nums placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                    <div className="flex flex-col gap-gutter-xs">
                      <label htmlFor="checkout-landmark" className="font-label text-label-sm text-primary">
                        Patokan Rumah / Catatan Alamat
                      </label>
                      <input
                        id="checkout-landmark"
                        type="text"
                        value={landmark}
                        onChange={(e) => setLandmark(e.target.value)}
                        placeholder="Contoh: Rumah pagar cokelat sebelah selatan masjid"
                        className="min-h-[44px] bg-surface-container-low border border-outline-variant rounded px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                      />
                    </div>

                    <div className="flex flex-col gap-gutter-xs">
                      <label htmlFor="checkout-notes" className="font-label text-label-sm text-primary">
                        Catatan Pesanan (Opsional)
                      </label>
                      <input
                        id="checkout-notes"
                        type="text"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Contoh: Potong 8 bagian, susu sedikit"
                        className="min-h-[44px] bg-surface-container-low border border-outline-variant rounded px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                      />
                    </div>
                  </div>

                  <DeliveryMapPicker
                    latitude={coords.latitude}
                    longitude={coords.longitude}
                    onChange={setCoords}
                  />

                  <div className="bg-primary-container border border-outline-variant rounded p-gutter-md flex items-start gap-gutter-sm">
                    <span
                      className="material-symbols-outlined text-title-lg text-on-primary-container shrink-0 mt-0.5"
                      aria-hidden="true"
                    >
                      verified
                    </span>
                    <div className="flex flex-col gap-gutter-xs">
                      <span className="font-label text-label-sm text-on-primary-container">
                        Konfirmasi Alamat Pengantaran
                      </span>
                      <p className="font-body text-body-md text-on-primary-container font-bold text-pretty">
                        {addressPreview}
                      </p>
                    </div>
                  </div>
                </div>

                {/* 3. Payment Method (Placeholders) */}
                <div className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs border-b border-outline-variant pb-gutter-sm">
                    <h2 className="font-headline text-headline-md text-primary">
                      3. Metode Pembayaran
                    </h2>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Opsi pembayaran di bawah ini bersifat placeholder sementara hingga metode
                      pembayaran resmi toko ditetapkan.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-gutter-sm" role="radiogroup" aria-label="Pilih metode pembayaran">
                    {PAYMENT_OPTIONS.map((opt) => (
                      <label
                        key={opt.value}
                        className="flex items-start gap-gutter-md p-gutter-md rounded border border-outline-variant bg-surface-container-low cursor-pointer hover:border-primary transition-colors duration-state-change ease-state-change"
                      >
                        <input
                          type="radio"
                          name="payment-method"
                          value={opt.value}
                          checked={paymentMethod === opt.value}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="mt-1 text-primary focus:ring-primary border-outline"
                        />
                        <div className="flex flex-col gap-gutter-xs">
                          <span className="font-title text-title-md text-primary">{opt.value}</span>
                          <span className="font-body text-body-sm text-on-surface-variant">
                            {opt.desc}
                          </span>
                        </div>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              {/* Right Column: Order Summary */}
              <aside className="lg:col-span-4 bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md lg:sticky lg:top-28">
                <h2 className="font-headline text-headline-md text-primary border-b border-outline-variant pb-gutter-sm">
                  Ringkasan Pesanan
                </h2>

                <div className="flex flex-col gap-gutter-sm">
                  {items.map((item) => (
                    <div
                      key={item.product_id}
                      className="flex items-start justify-between gap-gutter-sm pb-gutter-sm border-b border-outline-variant"
                    >
                      <div className="flex flex-col">
                        <span className="font-title text-title-md text-primary">{item.name}</span>
                        <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                          {item.quantity}x · {mapCategoryLabel(item.category)}
                        </span>
                      </div>
                      <span className="font-title text-title-md text-primary tabular-nums shrink-0">
                        {formatRupiah(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <div className="flex items-baseline justify-between">
                    <span className="font-body text-body-sm text-on-surface-variant">
                      Subtotal ({totalQuantity} loyang)
                    </span>
                    <span className="font-body text-body-md text-primary tabular-nums">
                      {formatRupiah(totalAmount)}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="font-body text-body-sm text-on-surface-variant">
                      Wilayah Antar
                    </span>
                    <span className="font-body text-body-sm text-primary">
                      Kec. Sekaran, Lamongan
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between pt-gutter-sm border-t border-outline-variant">
                    <span className="font-title text-title-md text-primary">Total Pesanan</span>
                    <span className="font-title text-title-lg text-primary tabular-nums">
                      {formatRupiah(totalAmount)}
                    </span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Pesanan akan langsung disimpan ke sistem website dan diteruskan ke dasbor admin
                    toko.
                  </p>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center justify-center gap-gutter-sm w-full min-h-[44px] bg-caramel-orange text-on-caramel-orange font-label text-label-lg px-gutter-lg py-3.5 rounded-full transition-colors duration-state-change ease-state-change hover:bg-secondary hover:text-on-secondary disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    {isSubmitting ? 'progress_activity' : 'task_alt'}
                  </span>
                  <span>{isSubmitting ? 'Mengirim Pesanan...' : 'Buat Pesanan'}</span>
                </button>
              </aside>
            </form>
          )}
        </div>
      </section>
    </PublicLayout>
  );
}
