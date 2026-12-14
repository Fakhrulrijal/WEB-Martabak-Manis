import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { PublicLayout } from '../components/layout/PublicLayout';
import { CategoryBadge } from '../components/ui/Badge';
import { FoodImage } from '../components/ui/FoodImage';
import { useCart } from '../context/CartContext';
import { formatRupiah, resolveProductImage } from '../utils/format';

export function CartPage() {
  const {
    items,
    totalQuantity,
    totalAmount,
    deliveryDraft,
    updateQuantity,
    removeItem,
    updateDeliveryDraft,
  } = useCart();
  const [waPreview, setWaPreview] = useState('');
  const navigate = useNavigate();

  const handleGenerateWaPreview = () => {
    if (items.length === 0) return;
    const name = (deliveryDraft.customer_name || '').trim() || 'Pelanggan';
    const village = (deliveryDraft.desa || '').trim() || 'Kecamatan Sekaran';
    const lines = items.map((item) => `- ${item.name} (${item.quantity}x)`);
    setWaPreview(
      `Halo Martabak Manis, saya ${name} (${village}, Kab. Lamongan) ingin memesan:\n${lines.join(
        '\n'
      )}\nTotal sementara: ${formatRupiah(
        totalAmount
      )}\n\n(Akan dikirim ke [Nomor WhatsApp Placeholder])`
    );
  };

  return (
    <PublicLayout>
      <section className="py-section-sm bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-6xl mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-gutter-sm">
          <div>
            <Link
              to="/menu"
              className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-secondary hover:text-primary transition-colors duration-state-change ease-state-change"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                arrow_back
              </span>
              <span>Kembali ke Menu Lengkap</span>
            </Link>
          </div>
          <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-primary text-balance">
            Keranjang Pesanan
          </h1>
          <p className="font-body text-body-md text-on-surface-variant max-w-prose text-pretty">
            Periksa kembali pilihan martabak manis Anda dan isi detail pengantaran untuk wilayah
            Kecamatan Sekaran, Kabupaten Lamongan. Tidak perlu login atau membuat akun.
          </p>
        </div>
      </section>

      <section className="py-section-sm md:py-section-lg">
        <div className="max-w-6xl mx-auto px-page-margin md:px-gutter-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
            {/* Left Column: Cart Items + Delivery Draft Form */}
            <div className="lg:col-span-8 flex flex-col gap-gutter-xl">
              <div className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
                <div className="flex items-center justify-between border-b border-outline-variant pb-gutter-sm">
                  <h2 className="font-headline text-headline-md text-primary">Daftar Pesanan</h2>
                  <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                    {totalQuantity} loyang
                  </span>
                </div>

                {items.length === 0 ? (
                  <div className="py-gutter-xl text-center flex flex-col items-center gap-gutter-md">
                    <span className="material-symbols-outlined text-headline-lg text-outline" aria-hidden="true">
                      shopping_bag
                    </span>
                    <div className="flex flex-col gap-gutter-xs">
                      <h3 className="font-headline text-headline-md text-primary">
                        Keranjang masih kosong
                      </h3>
                      <p className="font-body text-body-md text-on-surface-variant">
                        Silakan pilih varian martabak manis dari menu terlebih dahulu.
                      </p>
                    </div>
                    <Link
                      to="/menu"
                      className="inline-flex items-center gap-gutter-sm min-h-[44px] bg-caramel-orange text-on-caramel-orange font-label text-label-lg px-gutter-lg py-2.5 rounded-full hover:bg-secondary hover:text-on-secondary transition-colors duration-state-change ease-state-change"
                    >
                      <span>Lihat Menu Lengkap</span>
                    </Link>
                  </div>
                ) : (
                  <div className="flex flex-col gap-gutter-md">
                    {items.map((item) => (
                      <article
                        key={item.product_id}
                        className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md p-gutter-md rounded bg-surface-container-low border border-outline-variant"
                      >
                        <div className="flex items-center gap-gutter-md">
                          <FoodImage
                            src={resolveProductImage(item)}
                            alt={item.name}
                            placeholderLabel={item.name}
                            width="80"
                            height="64"
                            className="w-20 h-16 object-cover rounded shrink-0 bg-surface-container-high"
                          />
                          <div className="flex flex-col gap-gutter-xs">
                            <div>
                              <CategoryBadge category={item.category} />
                            </div>
                            <h3 className="font-title text-title-md text-primary">{item.name}</h3>
                            <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                              {formatRupiah(item.price)} / loyang
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between sm:justify-end gap-gutter-md">
                          <div className="inline-flex items-center gap-gutter-sm bg-surface-container border border-outline-variant rounded-full px-2 py-1">
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.product_id, item.quantity - 1)}
                              aria-label={`Kurangi jumlah ${item.name}`}
                              className="inline-flex items-center justify-center w-8 h-8 rounded-full text-primary hover:bg-primary-container"
                            >
                              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                                remove
                              </span>
                            </button>
                            <span className="font-title text-title-md text-primary tabular-nums min-w-5 text-center">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(item.product_id, item.quantity + 1)}
                              aria-label={`Tambah jumlah ${item.name}`}
                              className="inline-flex items-center justify-center w-8 h-8 rounded-full text-primary hover:bg-primary-container"
                            >
                              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                                add
                              </span>
                            </button>
                          </div>

                          <span className="font-title text-title-md text-primary tabular-nums min-w-24 text-right">
                            {formatRupiah(item.price * item.quantity)}
                          </span>

                          <button
                            type="button"
                            onClick={() => removeItem(item.product_id)}
                            aria-label={`Hapus ${item.name}`}
                            className="inline-flex items-center justify-center w-10 h-10 rounded-full text-on-surface-variant hover:text-error hover:bg-surface-container"
                          >
                            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                              delete_outline
                            </span>
                          </button>
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </div>

              {/* Guest Delivery Form (syncs with Checkout) */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  navigate('/checkout');
                }}
                className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-lg"
              >
                <div className="flex flex-col gap-gutter-xs border-b border-outline-variant pb-gutter-sm">
                  <h2 className="font-headline text-headline-md text-primary">
                    Data Pengantaran (Tanpa Akun)
                  </h2>
                  <p className="font-body text-body-sm text-on-surface-variant">
                    Layanan pesan antar saat ini tersedia khusus untuk wilayah Kecamatan Sekaran,
                    Kabupaten Lamongan.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="customer-name" className="font-label text-label-sm text-primary">
                      Nama Pemesan
                    </label>
                    <input
                      id="customer-name"
                      type="text"
                      value={deliveryDraft.customer_name}
                      onChange={(e) => updateDeliveryDraft({ customer_name: e.target.value })}
                      placeholder="Contoh: Budi Santoso"
                      className="min-h-[44px] bg-surface-container-low border border-outline-variant rounded px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col gap-gutter-xs">
                    <label htmlFor="customer-wa" className="font-label text-label-sm text-primary">
                      Nomor WhatsApp
                    </label>
                    <input
                      id="customer-wa"
                      type="tel"
                      value={deliveryDraft.whatsapp_number}
                      onChange={(e) => updateDeliveryDraft({ whatsapp_number: e.target.value })}
                      placeholder="Contoh: 081234567890"
                      className="min-h-[44px] bg-surface-container-low border border-outline-variant rounded px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="customer-village" className="font-label text-label-sm text-primary">
                    Desa / Kelurahan (Kecamatan Sekaran)
                  </label>
                  <input
                    id="customer-village"
                    type="text"
                    value={deliveryDraft.desa}
                    onChange={(e) => updateDeliveryDraft({ desa: e.target.value })}
                    placeholder="Contoh: Sekaran, Miru, Siman, Kendal"
                    className="min-h-[44px] bg-surface-container-low border border-outline-variant rounded px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="customer-address" className="font-label text-label-sm text-primary">
                    Alamat Lengkap &amp; Patokan
                  </label>
                  <textarea
                    id="customer-address"
                    rows={3}
                    value={deliveryDraft.landmark}
                    onChange={(e) => updateDeliveryDraft({ landmark: e.target.value })}
                    placeholder="Tulis nama dusun, RT/RW, atau patokan rumah agar kurir mudah menemukan lokasi"
                    className="bg-surface-container-low border border-outline-variant rounded px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-gutter-xs">
                  <label htmlFor="customer-notes" className="font-label text-label-sm text-primary">
                    Catatan Pesanan (Opsional)
                  </label>
                  <input
                    id="customer-notes"
                    type="text"
                    value={deliveryDraft.notes}
                    onChange={(e) => updateDeliveryDraft({ notes: e.target.value })}
                    placeholder="Contoh: Potong 8 bagian, susu sedikit, atau tanpa wijen"
                    className="min-h-[44px] bg-surface-container-low border border-outline-variant rounded px-3.5 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                  />
                </div>
              </form>
            </div>

            {/* Right Column: Order Summary */}
            <aside className="lg:col-span-4 bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md lg:sticky lg:top-28">
              <h2 className="font-headline text-headline-md text-primary border-b border-outline-variant pb-gutter-sm">
                Ringkasan Pesanan
              </h2>

              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-baseline justify-between">
                  <span className="font-body text-body-sm text-on-surface-variant">Subtotal Produk</span>
                  <span className="font-title text-title-md text-primary tabular-nums">
                    {formatRupiah(totalAmount)}
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-gutter-sm">
                  <span className="font-body text-body-sm text-on-surface-variant">Area Pengantaran</span>
                  <span className="font-body text-body-sm text-primary text-right">
                    Kec. Sekaran, Lamongan
                  </span>
                </div>
                <div className="flex items-baseline justify-between gap-gutter-sm">
                  <span className="font-body text-body-sm text-on-surface-variant">Pembayaran</span>
                  <span className="font-body text-body-sm text-on-surface-variant text-right">
                    Dikonfirmasi saat checkout
                  </span>
                </div>
              </div>

              <div className="border-t border-outline-variant pt-gutter-sm flex flex-col gap-gutter-xs">
                <div className="flex items-baseline justify-between">
                  <span className="font-title text-title-md text-primary">Total Sementara</span>
                  <span className="font-title text-title-lg text-primary tabular-nums">
                    {formatRupiah(totalAmount)}
                  </span>
                </div>
                <p className="font-body text-body-sm text-on-surface-variant">
                  Lanjutkan ke halaman Checkout untuk memasang titik peta lokasi dan mengirim pesanan ke sistem.
                </p>
              </div>

              <button
                type="button"
                disabled={items.length === 0}
                onClick={() => navigate('/checkout')}
                className="inline-flex items-center justify-center gap-gutter-sm w-full min-h-[44px] bg-caramel-orange text-on-caramel-orange font-label text-label-lg px-gutter-lg py-3.5 rounded-full transition-colors duration-state-change ease-state-change hover:bg-secondary hover:text-on-secondary disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  task_alt
                </span>
                <span>Lanjut ke Checkout</span>
              </button>

              <button
                type="button"
                disabled={items.length === 0}
                onClick={handleGenerateWaPreview}
                className="inline-flex items-center justify-center gap-gutter-sm w-full min-h-[44px] bg-surface-container text-primary border border-outline-variant font-label text-label-lg px-gutter-lg py-3 rounded-full transition-colors duration-state-change ease-state-change hover:bg-primary hover:text-on-primary disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  chat
                </span>
                <span>Pratinjau Pesan WhatsApp</span>
              </button>

              {waPreview && (
                <div className="bg-surface-container-low border border-outline-variant rounded p-gutter-md flex flex-col gap-gutter-xs">
                  <div className="flex items-center gap-gutter-xs text-success">
                    <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                      check_circle
                    </span>
                    <span className="font-title text-title-md">Ringkasan Siap Dikirim</span>
                  </div>
                  <p className="font-body text-body-sm text-on-surface-variant whitespace-pre-line">
                    {waPreview}
                  </p>
                </div>
              )}
            </aside>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
}
