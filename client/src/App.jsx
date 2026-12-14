import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { HomePage } from './pages/HomePage';
import { MenuPage } from './pages/MenuPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { TrackingPage } from './pages/TrackingPage';
import { AdminLoginPage } from './pages/admin/AdminLoginPage';
import { AdminDashboardPage } from './pages/admin/AdminDashboardPage';
import { AdminOrdersPage } from './pages/admin/AdminOrdersPage';
import { AdminProductsPage } from './pages/admin/AdminProductsPage';
import { AdminHistoryPage } from './pages/admin/AdminHistoryPage';

function ScrollToHashAndTitle() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const titles = {
      '/': 'Martabak Manis - Pesan Online Kecamatan Sekaran, Lamongan',
      '/menu': 'Martabak Manis - Menu Lengkap',
      '/keranjang': 'Martabak Manis - Keranjang Pesanan',
      '/checkout': 'Martabak Manis - Checkout & Konfirmasi Pesanan',
      '/lacak': 'Martabak Manis - Lacak Status Pesanan',
      '/admin/login': 'Martabak Manis - Login Admin',
      '/admin': 'Martabak Manis - Dashboard Admin',
      '/admin/pesanan': 'Martabak Manis - Manajemen Pesanan',
      '/admin/produk': 'Martabak Manis - Manajemen Produk',
      '/admin/riwayat': 'Martabak Manis - Riwayat Pesanan',
    };
    document.title =
      titles[pathname] ||
      (pathname.startsWith('/lacak/')
        ? 'Martabak Manis - Lacak Status Pesanan'
        : 'Martabak Manis - Online Store');

    if (hash) {
      const id = hash.replace('#', '');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <ScrollToHashAndTitle />
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/keranjang" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/lacak" element={<TrackingPage />} />
            <Route path="/lacak/:orderCode" element={<TrackingPage />} />

            <Route path="/admin/login" element={<AdminLoginPage />} />
            <Route path="/admin" element={<AdminDashboardPage />} />
            <Route path="/admin/pesanan" element={<AdminOrdersPage />} />
            <Route path="/admin/produk" element={<AdminProductsPage />} />
            <Route path="/admin/riwayat" element={<AdminHistoryPage />} />

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
