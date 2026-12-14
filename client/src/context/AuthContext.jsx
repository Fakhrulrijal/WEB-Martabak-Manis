import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { api, getAdminToken, setAdminToken } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [admin, setAdmin] = useState(null);
  const [isLoading, setIsLoading] = useState(() => Boolean(getAdminToken()));

  const verifySession = useCallback(async () => {
    const token = getAdminToken();
    if (!token) {
      setAdmin(null);
      setIsLoading(false);
      return null;
    }
    setIsLoading(true);
    try {
      const res = await api.getAdminMe();
      setAdmin(res.data);
      return res.data;
    } catch {
      setAdminToken('');
      setAdmin(null);
      return null;
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    verifySession();
  }, [verifySession]);

  const login = useCallback(async (username, password) => {
    const res = await api.loginAdmin(username, password);
    setAdminToken(res.data.token);
    setAdmin(res.data.admin);
    return res.data.admin;
  }, []);

  const logout = useCallback(() => {
    setAdminToken('');
    setAdmin(null);
  }, []);

  const value = useMemo(
    () => ({
      admin,
      isAuthenticated: Boolean(admin),
      isLoading,
      login,
      logout,
      verifySession,
    }),
    [admin, isLoading, login, logout, verifySession]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
