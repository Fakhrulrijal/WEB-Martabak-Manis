import { useCallback, useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { PublicLayout } from '../components/layout/PublicLayout';
import { EmptyState, ErrorState } from '../components/ui/StateFeedback';
import { api } from '../services/api';
import { TRACKING_STAGES } from '../utils/constants';
import { formatDateTimeId, formatOrderAddress, formatRupiah } from '../utils/format';

export function TrackingPage() {
  const { orderCode: paramCode } = useParams();
  const navigate = useNavigate();

  const [inputCode, setInputCode] = useState(paramCode || '');
  const [order, setOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const fetchOrder = useCallback(async (code) => {
    const clean = (code || '').trim().toUpperCase();
    if (!clean) return;
    setIsLoading(true);
    setError('');
    try {
      const res = await api.trackOrder(clean);
      setOrder(res.data);
    } catch (err) {
      setOrder(null);
      setError(err.message || `Pesanan dengan kode "${clean}" tidak ditemukan.`);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (paramCode) {
      setInputCode(paramCode);
      fetchOrder(paramCode);
    }
  }, [paramCode, fetchOrder]);

  const handleSearch = (e) => {
    e.preventDefault();
    const clean = inputCode.trim().toUpperCase();
    if (!clean) return;
    if (clean !== (paramCode || '').toUpperCase()) {
      navigate(`/lacak/${encodeURIComponent(clean)}`);
    } else {
      fetchOrder(clean);
    }
  };

  const activeStageIndex = order
    ? TRACKING_STAGES.findIndex((s) => s.status === order.status)
    : -1;
  const isCancelled = order?.status === 'Dibatalkan';

  return (
    <PublicLayout>
      <section className="py-section-sm md:py-section-lg bg-surface-container-low border-b border-outline-variant">
        <div className="max-w-6xl mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-primary text-balance">
              Lacak Status Pesanan
            </h1>
            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Masukkan nomor pesanan Anda untuk melihat perkembangan pesanan secara langsung tanpa
              perlu login atau membuat akun.
            </p>
          </div>

          <form
            onSubmit={handleSearch}
            className="bg-surface-container border border-outline-variant rounded-md p-gutter-md flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm max-w-2xl"
          >
            <label htmlFor="order-number-input" className="sr-only">
              Nomor Pesanan
            </label>
            <div className="relative flex-1">
              <span
                className="material-symbols-outlined text-title-md text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              >
                receipt_long
              </span>
              <input
                id="order-number-input"
                type="text"
                required
                value={inputCode}
                onChange={(e) => setInputCode(e.target.value)}
                placeholder="Contoh: MTB-20261214-A1B2C3"
                className="w-full min-h-[44px] bg-surface-container-low border border-outline-variant rounded-full pl-10 pr-4 py-2.5 font-mono text-mono-sm text-primary placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex items-center justify-center gap-gutter-sm min-h-[44px] bg-caramel-orange text-on-caramel-orange font-label text-label-lg px-gutter-lg py-2.5 rounded-full transition-colors duration-state-change ease-state-change hover:bg-secondary hover:text-on-secondary shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                search
              </span>
              <span>{isLoading ? 'Mencari...' : 'Cari Pesanan'}</span>
            </button>
          </form>
        </div>
      </section>

      <section className="py-section-sm md:py-section-lg">
        <div className="max-w-6xl mx-auto px-page-margin md:px-gutter-xl flex flex-col gap-gutter-xl">
          {isLoading ? (
            <div className="bg-surface-container border border-outline-variant rounded-md p-gutter-xl animate-pulse flex flex-col gap-gutter-md">
              <div className="h-8 w-56 rounded bg-surface-container-high" />
              <div className="h-5 w-80 rounded bg-surface-container-low" />
              <div className="h-48 w-full rounded bg-surface-container-low" />
            </div>
          ) : error ? (
            <ErrorState
              title="Pesanan tidak ditemukan"
              message={error}
              onRetry={() => fetchOrder(inputCode)}
            />
          ) : !order ? (
            <EmptyState
              icon="receipt_long"
              title="Masukkan Kode Pesanan Anda"
              description="Kode pesanan (format MTB-YYYYMMDD-XXXXXX) diberikan setelah Anda menyelesaikan checkout."
            />
          ) : (
            <>
              {/* Prominent Order Number & Current Status Banner */}
              <div
                className={`rounded-md p-gutter-lg md:p-gutter-xl flex flex-col md:flex-row md:items-center justify-between gap-gutter-md ${
                  isCancelled ? 'bg-error text-on-error' : 'bg-primary text-on-primary'
                }`}
              >
                <div className="flex flex-col gap-gutter-xs">
                  <span
                    className={`font-label text-label-sm ${
                      isCancelled ? 'text-on-error/80' : 'text-primary-container'
                    }`}
                  >
                    Nomor Pesanan
                  </span>
                  <span className="font-headline text-headline-lg tabular-nums">
                    {order.order_code}
                  </span>
                  <span
                    className={`font-body text-body-sm ${
                      isCancelled ? 'text-on-error/90' : 'text-primary-container'
                    }`}
                  >
                    Dibuat: {formatDateTimeId(order.created_at)}
                  </span>
                </div>

                <div className="inline-flex items-center gap-gutter-sm self-start md:self-auto px-4 py-2 rounded-full bg-caramel-orange text-on-caramel-orange">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    {isCancelled
                      ? 'cancel'
                      : TRACKING_STAGES[activeStageIndex]?.icon || 'schedule'}
                  </span>
                  <span className="font-label text-label-lg">{order.status}</span>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-start">
                {/* Left Column: Timeline */}
                <div className="lg:col-span-7 bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-lg">
                  <div className="flex flex-col gap-gutter-xs border-b border-outline-variant pb-gutter-sm">
                    <h2 className="font-headline text-headline-md text-primary">Status Pesanan</h2>
                    <p className="font-body text-body-sm text-on-surface-variant">
                      Tahapan pemrosesan pesanan martabak manis Anda dari konfirmasi hingga selesai
                      diantar.
                    </p>
                  </div>

                  {isCancelled ? (
                    <div className="bg-surface-container-low border border-error rounded p-gutter-md flex items-start gap-gutter-sm">
                      <span className="material-symbols-outlined text-title-lg text-error shrink-0" aria-hidden="true">
                        cancel
                      </span>
                      <div className="flex flex-col gap-gutter-xs">
                        <h3 className="font-title text-title-md text-error">Pesanan Dibatalkan</h3>
                        <p className="font-body text-body-sm text-on-surface-variant">
                          Pesanan ini telah dibatalkan. Silakan hubungi toko melalui WhatsApp jika
                          memerlukan informasi lebih lanjut.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <ol className="flex flex-col gap-gutter-md" aria-label="Linimasa status pesanan">
                      {TRACKING_STAGES.map((stage, idx) => {
                        const isCompleted = activeStageIndex > idx || order.status === 'Pesanan Selesai';
                        const isCurrent =
                          activeStageIndex === idx && order.status !== 'Pesanan Selesai';
                        const isLast = idx === TRACKING_STAGES.length - 1;

                        return (
                          <li key={stage.status} className="flex items-start gap-gutter-md">
                            <div className="flex flex-col items-center">
                              <span
                                className={`inline-flex items-center justify-center w-9 h-9 rounded-full shrink-0 ${
                                  isCompleted
                                    ? 'bg-success text-on-success'
                                    : isCurrent
                                    ? 'bg-caramel-orange text-on-caramel-orange'
                                    : 'bg-surface-container-high text-on-surface-variant border border-outline-variant'
                                }`}
                              >
                                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                                  {isCompleted ? 'check' : stage.icon}
                                </span>
                              </span>
                              {!isLast && (
                                <span className="w-0.5 h-8 bg-outline-variant mt-1" aria-hidden="true" />
                              )}
                            </div>

                            {isCurrent ? (
                              <div className="flex flex-col gap-gutter-xs pt-1 bg-primary-container border border-outline-variant rounded p-gutter-sm flex-1">
                                <div className="flex items-center justify-between gap-gutter-sm flex-wrap">
                                  <h3 className="font-title text-title-md text-on-primary-container">
                                    {stage.status}
                                  </h3>
                                  <span className="px-2.5 py-0.5 rounded-full bg-caramel-orange text-on-caramel-orange font-label text-label-sm">
                                    Tahap Saat Ini
                                  </span>
                                </div>
                                <p className="font-body text-body-sm text-on-primary-container">
                                  {stage.description}
                                </p>
                              </div>
                            ) : (
                              <div className="flex flex-col gap-gutter-xs pt-1">
                                <div className="flex items-center gap-gutter-sm">
                                  <h3
                                    className={`font-title text-title-md ${
                                      isCompleted ? 'text-primary' : 'text-on-surface-variant'
                                    }`}
                                  >
                                    {stage.status}
                                  </h3>
                                  {isCompleted && (
                                    <span className="font-label text-label-sm text-success">
                                      Selesai
                                    </span>
                                  )}
                                </div>
                                <p className="font-body text-body-sm text-on-surface-variant">
                                  {stage.description}
                                </p>
                              </div>
                            )}
                          </li>
                        );
                      })}
                    </ol>
                  )}
                </div>

                {/* Right Column: Order Details & Map */}
                <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
                  <div className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
                    <h2 className="font-headline text-headline-md text-primary border-b border-outline-variant pb-gutter-sm">
                      Detail Pesanan
                    </h2>

                    <div className="flex items-baseline justify-between gap-gutter-sm">
                      <span className="font-body text-body-sm text-on-surface-variant">
                        Nama Pemesan
                      </span>
                      <span className="font-title text-title-md text-primary">
                        {order.customer_name}
                      </span>
                    </div>

                    <div className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-outline-variant">
                      {(order.items || []).map((item) => (
                        <div key={item.id} className="flex items-start justify-between gap-gutter-sm">
                          <div className="flex flex-col">
                            <span className="font-title text-title-md text-primary">
                              {item.product_name}
                            </span>
                            <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                              {item.quantity}x · {formatRupiah(item.unit_price)}
                            </span>
                          </div>
                          <span className="font-title text-title-md text-primary tabular-nums shrink-0">
                            {formatRupiah(item.subtotal)}
                          </span>
                        </div>
                      ))}
                    </div>

                    {order.notes && (
                      <div className="flex flex-col gap-gutter-xs pt-gutter-sm border-t border-outline-variant">
                        <span className="font-label text-label-sm text-on-surface-variant">
                          Catatan
                        </span>
                        <span className="font-body text-body-sm text-primary">{order.notes}</span>
                      </div>
                    )}

                    <div className="flex items-baseline justify-between pt-gutter-sm border-t border-outline-variant">
                      <span className="font-title text-title-md text-primary">Total Harga</span>
                      <span className="font-title text-title-lg text-primary tabular-nums">
                        {formatRupiah(order.total_amount)}
                      </span>
                    </div>
                  </div>

                  <div className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-md">
                    <h2 className="font-headline text-headline-md text-primary border-b border-outline-variant pb-gutter-sm">
                      Alamat &amp; Lokasi Pengantaran
                    </h2>

                    <div className="flex items-start gap-gutter-sm">
                      <span
                        className="material-symbols-outlined text-title-lg text-secondary shrink-0 mt-0.5"
                        aria-hidden="true"
                      >
                        location_on
                      </span>
                      <div className="flex flex-col gap-gutter-xs">
                        <span className="font-body text-body-md text-primary font-bold">
                          {formatOrderAddress(order)}
                        </span>
                        <span className="font-body text-body-sm text-on-surface-variant">
                          Menampilkan titik lokasi pengantaran yang disimpan saat checkout.
                        </span>
                      </div>
                    </div>

                    <div
                      className="relative w-full h-48 rounded border border-outline-variant bg-surface-container-low overflow-hidden"
                      role="img"
                      aria-label={`Pratinjau peta lokasi pengantaran di Desa ${order.desa}`}
                    >
                      <svg viewBox="0 0 600 240" className="w-full h-full block" aria-hidden="true">
                        <rect width="600" height="240" fill="#FAEFE1" />
                        <path
                          d="M0 60 H600 M0 120 H600 M0 180 H600 M120 0 V240 M240 0 V240 M360 0 V240 M480 0 V240"
                          stroke="#ECE1D3"
                          strokeWidth="2"
                        />
                        <path
                          d="M0 130 Q 200 115 360 125 T 600 105"
                          stroke="#CFC5B8"
                          strokeWidth="8"
                          fill="none"
                        />
                        <path d="M295 0 L310 240" stroke="#CFC5B8" strokeWidth="6" fill="none" />
                        <text x="325" y="110" fill="#655D53" fontFamily="Lato, sans-serif" fontSize="12" fontWeight="700">
                          Desa {order.desa}
                        </text>
                        <text x="140" y="150" fill="#7E766B" fontFamily="Lato, sans-serif" fontSize="10">
                          Kecamatan Sekaran, Lamongan
                        </text>
                      </svg>
                      <div
                        style={{ left: '51%', top: '50%', transform: 'translate(-50%, -100%)' }}
                        className="absolute flex flex-col items-center"
                      >
                        <span className="bg-primary text-on-primary font-label text-label-sm px-2.5 py-1 rounded-full mb-1 whitespace-nowrap">
                          Lokasi Tujuan
                        </span>
                        <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-caramel-orange text-on-caramel-orange border-2 border-surface-container">
                          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                            location_on
                          </span>
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-surface-container-low border border-outline-variant rounded-md p-gutter-lg flex flex-col gap-gutter-sm">
                    <h3 className="font-title text-title-md text-primary">Butuh Bantuan?</h3>
                    <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                      Jika ada pertanyaan atau perubahan detail alamat, Anda dapat menghubungi toko
                      secara opsional melalui WhatsApp.
                    </p>
                    <div className="pt-gutter-xs">
                      <a
                        href="#kontak-whatsapp"
                        className="inline-flex items-center justify-center gap-gutter-sm w-full min-h-[44px] bg-surface-container text-primary border border-outline-variant font-label text-label-lg px-gutter-md py-2.5 rounded-full transition-colors duration-state-change ease-state-change hover:bg-primary hover:text-on-primary hover:border-primary"
                      >
                        <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                          chat
                        </span>
                        <span>Hubungi Toko via WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </section>
    </PublicLayout>
  );
}
