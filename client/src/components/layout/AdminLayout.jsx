import { useState } from 'react';
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ADMIN_LINKS = [
  { to: '/admin', label: 'Dashboard', icon: 'dashboard' },
  { to: '/admin/pesanan', label: 'Manajemen Pesanan', icon: 'receipt_long' },
  { to: '/admin/produk', label: 'Manajemen Produk', icon: 'restaurant_menu' },
  { to: '/admin/riwayat', label: 'Riwayat Pesanan', icon: 'history' },
];

export function AdminLayout({ children }) {
  const { admin, isAuthenticated, isLoading, logout } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  if (isLoading) {
    return (
      <div className="min-h-screen bg-surface flex items-center justify-center p-page-margin">
        <div className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg flex items-center gap-gutter-sm">
          <span className="material-symbols-outlined text-title-lg text-primary animate-spin" aria-hidden="true">
            progress_activity
          </span>
          <span className="font-body text-body-md text-primary">Memverifikasi sesi admin...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  }

  const handleLogout = () => {
    logout();
    navigate('/admin/login', { replace: true });
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-surface text-on-surface">
      {/* Mobile Top Bar */}
      <header className="lg:hidden sticky top-0 z-30 bg-primary text-on-primary px-page-margin h-16 flex items-center justify-between border-b border-outline">
        <div className="flex items-center gap-gutter-sm">
          <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-caramel-orange text-on-caramel-orange">
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              bakery_dining
            </span>
          </span>
          <span className="font-headline text-headline-md text-on-primary">Martabak Manis</span>
        </div>
        <button
          type="button"
          onClick={() => setSidebarOpen((prev) => !prev)}
          aria-label={sidebarOpen ? 'Tutup menu admin' : 'Buka menu admin'}
          aria-expanded={sidebarOpen}
          className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-surface-container text-primary"
        >
          <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
            {sidebarOpen ? 'close' : 'menu'}
          </span>
        </button>
      </header>

      {/* Sidebar Navigation */}
      <aside
        aria-label="Navigasi admin"
        className={`${
          sidebarOpen ? 'flex' : 'hidden'
        } lg:flex lg:w-64 lg:shrink-0 lg:min-h-screen bg-primary text-on-primary flex-col justify-between p-gutter-lg border-r border-outline`}
      >
        <div className="flex flex-col gap-gutter-xl">
          <div className="hidden lg:flex items-center gap-gutter-sm pb-gutter-md border-b border-outline">
            <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-caramel-orange text-on-caramel-orange shrink-0">
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                bakery_dining
              </span>
            </span>
            <div className="flex flex-col min-w-0">
              <span className="font-headline text-title-lg text-on-primary truncate">Martabak Manis</span>
              <span className="font-label text-label-sm text-primary-container truncate">
                {admin?.full_name || 'Dasbor Pengelola'}
              </span>
            </div>
          </div>

          <nav aria-label="Menu utama admin" className="flex flex-col gap-gutter-xs">
            {ADMIN_LINKS.map((item) => {
              const active = location.pathname === item.to;
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-gutter-sm px-3.5 py-2.5 min-h-[44px] rounded font-label text-label-lg transition-colors duration-state-change ease-state-change ${
                    active
                      ? 'bg-caramel-orange text-on-caramel-orange'
                      : 'text-primary-container hover:bg-secondary hover:text-on-secondary'
                  }`}
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="pt-gutter-md border-t border-outline mt-gutter-lg flex flex-col gap-gutter-xs">
          <Link
            to="/"
            className="flex items-center gap-gutter-sm px-3.5 py-2.5 min-h-[44px] rounded text-primary-container hover:bg-secondary hover:text-on-secondary font-label text-label-sm transition-colors duration-state-change ease-state-change"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              storefront
            </span>
            <span>Lihat Toko</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-gutter-sm px-3.5 py-2.5 min-h-[44px] rounded text-primary-container hover:bg-error hover:text-on-error font-label text-label-lg transition-colors duration-state-change ease-state-change text-left w-full"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              logout
            </span>
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 min-w-0 p-page-margin md:p-gutter-xl flex flex-col gap-gutter-xl">
        {children}
      </main>
    </div>
  );
}
