import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { CartDrawer } from '../storefront/CartDrawer';

export function PublicLayout({ children }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { totalQuantity, openDrawer, toastMessage } = useCart();
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const navLinkClass = (active) =>
    `font-label text-label-lg transition-colors duration-state-change ease-state-change ${
      active ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
    }`;

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant">
        <div className="max-w-6xl mx-auto px-page-margin md:px-gutter-xl h-20 flex items-center justify-between gap-gutter-md">
          <Link
            to="/"
            className="flex items-center gap-gutter-sm text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded"
          >
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary text-on-primary shrink-0">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                bakery_dining
              </span>
            </span>
            <span className="font-headline text-title-lg sm:text-headline-md text-primary whitespace-nowrap">
              Martabak Manis
            </span>
          </Link>

          <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-gutter-xl">
            <Link to="/" className={navLinkClass(isActive('/'))}>
              Beranda
            </Link>
            <Link to="/menu" className={navLinkClass(isActive('/menu'))}>
              Menu
            </Link>
            <Link to="/lacak" className={navLinkClass(location.pathname.startsWith('/lacak'))}>
              Lacak Pesanan
            </Link>
            <Link to="/#tentang-kami" className={navLinkClass(false)}>
              Tentang Kami
            </Link>
          </nav>

          <div className="flex items-center gap-gutter-sm">
            <button
              type="button"
              onClick={openDrawer}
              aria-label={`Buka keranjang belanja (${totalQuantity} item)`}
              className="relative inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container text-primary border border-outline-variant transition-colors duration-state-change ease-state-change hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                shopping_bag
              </span>
              {totalQuantity > 0 && (
                <span
                  role="status"
                  className="absolute -top-1 -right-1 inline-flex items-center justify-center min-w-5 h-5 px-1.5 rounded-full bg-caramel-orange text-on-caramel-orange font-label text-label-sm tabular-nums"
                >
                  {totalQuantity}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container text-primary border border-outline-variant transition-colors duration-state-change ease-state-change hover:bg-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                {mobileMenuOpen ? 'close' : 'menu'}
              </span>
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <nav
            aria-label="Navigasi seluler"
            className="md:hidden border-t border-outline-variant bg-surface-container-low px-page-margin py-gutter-md"
          >
            <div className="flex flex-col gap-gutter-sm">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`${navLinkClass(isActive('/'))} py-2.5 min-h-[44px] flex items-center`}
              >
                Beranda
              </Link>
              <Link
                to="/menu"
                onClick={() => setMobileMenuOpen(false)}
                className={`${navLinkClass(isActive('/menu'))} py-2.5 min-h-[44px] flex items-center`}
              >
                Menu
              </Link>
              <Link
                to="/keranjang"
                onClick={() => setMobileMenuOpen(false)}
                className={`${navLinkClass(isActive('/keranjang'))} py-2.5 min-h-[44px] flex items-center`}
              >
                Keranjang
              </Link>
              <Link
                to="/lacak"
                onClick={() => setMobileMenuOpen(false)}
                className={`${navLinkClass(location.pathname.startsWith('/lacak'))} py-2.5 min-h-[44px] flex items-center`}
              >
                Lacak Pesanan
              </Link>
              <Link
                to="/#tentang-kami"
                onClick={() => setMobileMenuOpen(false)}
                className="font-label text-label-lg text-on-surface-variant py-2.5 min-h-[44px] flex items-center"
              >
                Tentang Kami
              </Link>
            </div>
          </nav>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Footer */}
      <footer className="bg-surface-container-high border-t border-outline-variant py-section-sm">
        <div className="max-w-6xl mx-auto px-page-margin md:px-gutter-xl">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-xl pb-gutter-xl border-b border-outline-variant">
            <div className="md:col-span-5 flex flex-col gap-gutter-sm">
              <div className="flex items-center gap-gutter-sm">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary text-on-primary">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    bakery_dining
                  </span>
                </span>
                <span className="font-headline text-title-lg sm:text-headline-md text-primary whitespace-nowrap">
              Martabak Manis
            </span>
              </div>
              <p className="font-body text-body-sm text-on-surface-variant max-w-prose text-pretty">
                Martabak manis hangat dengan adonan lembut bersarang dan topping pilihan untuk warga
                Kecamatan Sekaran, Kabupaten Lamongan, Jawa Timur.
              </p>
            </div>

            <div className="md:col-span-3 flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-primary">Navigasi</h3>
              <nav aria-label="Navigasi kaki halaman" className="flex flex-col gap-gutter-xs">
                <Link to="/" className="font-body text-body-sm text-on-surface-variant hover:text-primary py-1">
                  Beranda
                </Link>
                <Link to="/menu" className="font-body text-body-sm text-on-surface-variant hover:text-primary py-1">
                  Menu
                </Link>
                <Link to="/keranjang" className="font-body text-body-sm text-on-surface-variant hover:text-primary py-1">
                  Keranjang Pesanan
                </Link>
                <Link to="/lacak" className="font-body text-body-sm text-on-surface-variant hover:text-primary py-1">
                  Lacak Pesanan
                </Link>
                <Link to="/admin/login" className="font-body text-body-sm text-on-surface-variant hover:text-primary py-1">
                  Portal Admin
                </Link>
              </nav>
            </div>

            <div id="kontak-whatsapp" className="md:col-span-4 flex flex-col gap-gutter-sm">
              <h3 className="font-title text-title-md text-primary">Kontak WhatsApp</h3>
              <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                Butuh bantuan pesanan atau tanya stok varian? Hubungi kami melalui WhatsApp resmi
                toko.
              </p>
              <div>
                <a
                  href="#kontak-whatsapp"
                  className="inline-flex items-center gap-gutter-sm min-h-[44px] bg-caramel-orange text-on-caramel-orange font-label text-label-lg px-gutter-md py-2.5 rounded-full transition-colors duration-state-change ease-state-change hover:bg-secondary hover:text-on-secondary"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    chat
                  </span>
                  <span>[Nomor WhatsApp Placeholder]</span>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-sm">
            <p className="font-body text-body-sm text-on-surface-variant">
              © 2026 Martabak Manis. Layanan pesan antar khusus Kecamatan Sekaran, Kabupaten Lamongan.
            </p>
          </div>
        </div>
      </footer>

      <CartDrawer />

      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-6 right-6 z-40 bg-primary text-on-primary px-gutter-md py-3 rounded-full flex items-center gap-gutter-sm border border-outline-variant"
        >
          <span className="material-symbols-outlined text-title-md text-caramel-orange" aria-hidden="true">
            check_circle
          </span>
          <span className="font-label text-label-sm">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
