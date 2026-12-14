import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

export function AdminLoginPage() {
  const { isAuthenticated, isLoading, login } = useAuth();
  const navigate = useNavigate();

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  if (!isLoading && isAuthenticated) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!username.trim() || !password) {
      setErrorMessage('Username dan kata sandi wajib diisi.');
      return;
    }

    setIsSubmitting(true);
    try {
      await login(username.trim(), password);
      navigate('/admin', { replace: true });
    } catch (err) {
      setErrorMessage(
        err.message || 'Username atau kata sandi tidak sesuai. Silakan periksa kembali.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-surface text-on-surface flex flex-col items-center justify-center px-page-margin py-section-sm">
      <div className="w-full max-w-md flex flex-col gap-gutter-lg">
        {/* Store Logo & Name */}
        <div className="flex flex-col items-center text-center gap-gutter-sm">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary text-on-primary">
            <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
              bakery_dining
            </span>
          </div>
          <div className="flex flex-col items-center gap-gutter-xs">
            <span className="font-headline text-headline-lg text-primary">Martabak Manis</span>
            <span
              role="status"
              className="inline-flex items-center px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-sm"
            >
              Portal Pengelola Toko
            </span>
          </div>
        </div>

        {/* Centered Admin Login Card */}
        <section
          aria-labelledby="admin-login-heading"
          className="bg-surface-container border border-outline-variant rounded-md p-gutter-lg md:p-gutter-xl flex flex-col gap-gutter-lg"
        >
          <header className="flex flex-col gap-gutter-xs border-b border-outline-variant pb-gutter-md">
            <h1 id="admin-login-heading" className="font-headline text-headline-md text-primary">
              Masuk ke Dasbor Admin
            </h1>
            <p className="font-body text-body-sm text-on-surface-variant">
              Silakan masukkan kredensial pengelola toko untuk mengelola pesanan dan menu.
            </p>
          </header>

          {errorMessage && (
            <div
              role="alert"
              className="bg-surface-container-low border border-error rounded p-gutter-md flex items-start gap-gutter-sm"
            >
              <span className="material-symbols-outlined text-title-lg text-error shrink-0 mt-0.5" aria-hidden="true">
                error
              </span>
              <div className="flex flex-col gap-gutter-xs flex-1">
                <span className="font-title text-title-md text-error">Login Gagal</span>
                <p className="font-body text-body-sm text-on-surface-variant">{errorMessage}</p>
              </div>
              <button
                type="button"
                onClick={() => setErrorMessage('')}
                aria-label="Tutup pesan error"
                className="inline-flex items-center justify-center w-8 h-8 rounded-full text-on-surface-variant hover:bg-surface-container-high shrink-0"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  close
                </span>
              </button>
            </div>
          )}

          <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md" noValidate>
            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="admin-username" className="font-label text-label-sm text-primary">
                Username
              </label>
              <div className="relative">
                <span
                  className="material-symbols-outlined text-title-md text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                >
                  person
                </span>
                <input
                  id="admin-username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="admin"
                  className="w-full min-h-[44px] bg-surface-container-low border border-outline-variant rounded pl-10 pr-4 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-col gap-gutter-xs">
              <label htmlFor="admin-password" className="font-label text-label-sm text-primary">
                Kata Sandi
              </label>
              <div className="relative">
                <span
                  className="material-symbols-outlined text-title-md text-on-surface-variant absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                >
                  lock
                </span>
                <input
                  id="admin-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi"
                  className="w-full min-h-[44px] bg-surface-container-low border border-outline-variant rounded pl-10 pr-12 py-2.5 font-body text-body-md text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Tampilkan kata sandi'}
                  aria-pressed={showPassword}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full text-on-surface-variant hover:text-primary hover:bg-surface-container-high absolute right-1.5 top-1/2 -translate-y-1/2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-gutter-xs inline-flex items-center justify-center gap-gutter-sm w-full min-h-[44px] bg-caramel-orange text-on-caramel-orange font-label text-label-lg px-gutter-lg py-3 rounded-full transition-colors duration-state-change ease-state-change hover:bg-secondary hover:text-on-secondary disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                login
              </span>
              <span>{isSubmitting ? 'Memproses...' : 'Masuk'}</span>
            </button>
          </form>

          <footer className="pt-gutter-md border-t border-outline-variant flex items-start gap-gutter-sm">
            <span className="material-symbols-outlined text-title-md text-secondary shrink-0 mt-0.5" aria-hidden="true">
              verified_user
            </span>
            <p className="font-body text-body-sm text-on-surface-variant text-pretty">
              Halaman ini khusus untuk pengelola resmi toko Martabak Manis yang memiliki otorisasi.
            </p>
          </footer>
        </section>

        <div className="text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-on-surface-variant hover:text-primary transition-colors duration-state-change ease-state-change"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              arrow_back
            </span>
            <span>Kembali ke Halaman Toko</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
