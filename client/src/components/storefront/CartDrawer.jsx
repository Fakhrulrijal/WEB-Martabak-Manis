import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { formatRupiah } from '../../utils/format';

export function CartDrawer() {
  const { items, totalAmount, isDrawerOpen, closeDrawer, updateQuantity, removeItem } = useCart();

  useEffect(() => {
    if (!isDrawerOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeDrawer();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isDrawerOpen, closeDrawer]);

  if (!isDrawerOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <div
        className="fixed inset-0 bg-on-surface/40"
        onClick={closeDrawer}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-md bg-surface-container h-full flex flex-col justify-between border-l border-outline-variant p-gutter-lg">
        <div className="flex items-center justify-between pb-gutter-md border-b border-outline-variant">
          <h2 id="cart-drawer-title" className="font-headline text-headline-md text-primary">
            Keranjang Belanja
          </h2>
          <button
            type="button"
            onClick={closeDrawer}
            aria-label="Tutup keranjang"
            className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container-low text-primary hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
          >
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-gutter-md flex flex-col gap-gutter-sm">
          {items.length === 0 ? (
            <div className="py-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-headline-lg text-outline" aria-hidden="true">
                shopping_bag
              </span>
              <p className="font-body text-body-md text-on-surface-variant text-pretty">
                Keranjang Anda masih kosong. Silakan pilih martabak favorit Anda.
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.product_id}
                className="flex items-center justify-between gap-gutter-sm p-gutter-sm rounded bg-surface-container-low border border-outline-variant"
              >
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-title-md text-primary truncate">{item.name}</span>
                  <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
                    {item.quantity} x {formatRupiah(item.price)}
                  </span>
                </div>
                <div className="flex items-center gap-gutter-xs shrink-0">
                  <button
                    type="button"
                    onClick={() => updateQuantity(item.product_id, item.quantity - 1)}
                    aria-label={`Kurangi jumlah ${item.name}`}
                    className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-surface-container border border-outline-variant text-primary hover:bg-primary-container"
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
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
                    className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-surface-container border border-outline-variant text-primary hover:bg-primary-container"
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      add
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => removeItem(item.product_id)}
                    aria-label={`Hapus ${item.name}`}
                    className="inline-flex items-center justify-center w-8 h-8 rounded-full text-on-surface-variant hover:text-error hover:bg-surface-container"
                  >
                    <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                      delete_outline
                    </span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="pt-gutter-md border-t border-outline-variant flex flex-col gap-gutter-sm">
          <div className="flex items-baseline justify-between">
            <span className="font-title text-title-md text-on-surface-variant">Total Pesanan</span>
            <span className="font-title text-title-lg text-primary tabular-nums">
              {formatRupiah(totalAmount)}
            </span>
          </div>
          {items.length > 0 ? (
            <>
              <Link
                to="/checkout"
                onClick={closeDrawer}
                className="inline-flex items-center justify-center gap-gutter-sm w-full min-h-[44px] bg-caramel-orange text-on-caramel-orange font-label text-label-lg px-gutter-lg py-3 rounded-full transition-colors duration-state-change ease-state-change hover:bg-secondary hover:text-on-secondary"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  task_alt
                </span>
                <span>Lanjut ke Checkout (Tanpa Akun)</span>
              </Link>
              <Link
                to="/keranjang"
                onClick={closeDrawer}
                className="inline-flex items-center justify-center gap-gutter-sm w-full min-h-[44px] bg-surface-container text-primary border border-outline-variant font-label text-label-lg px-gutter-lg py-2.5 rounded-full transition-colors duration-state-change ease-state-change hover:bg-primary hover:text-on-primary"
              >
                <span>Lihat Keranjang</span>
              </Link>
            </>
          ) : (
            <Link
              to="/menu"
              onClick={closeDrawer}
              className="inline-flex items-center justify-center gap-gutter-sm w-full min-h-[44px] bg-caramel-orange text-on-caramel-orange font-label text-label-lg px-gutter-lg py-3 rounded-full transition-colors duration-state-change ease-state-change hover:bg-secondary hover:text-on-secondary"
            >
              <span>Lihat Menu Lengkap</span>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
