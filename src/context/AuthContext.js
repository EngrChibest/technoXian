import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { authApi } from '../utils/portalApi';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [needsAdminSetup, setNeedsAdminSetup] = useState(false);
  const [loading, setLoading] = useState(true);

  const refreshAuth = useCallback(async () => {
    const res = await authApi.getStatus();
    if (res.ok) {
      setUser(res.authenticated ? res.user : null);
      setNeedsAdminSetup(Boolean(res.needsAdminSetup));
    } else {
      setUser(null);
    }
    setLoading(false);
    return res;
  }, []);

  useEffect(() => {
    refreshAuth();
  }, [refreshAuth]);

  const login = useCallback(async (email, password) => {
    const res = await authApi.login({ email, password });
    if (res.ok && res.user) {
      setUser(res.user);
      setNeedsAdminSetup(false);
    }
    return res;
  }, []);

  const registerStudent = useCallback(async (payload) => {
    const res = await authApi.registerStudent(payload);
    if (res.ok && res.user) {
      setUser(res.user);
    }
    return res;
  }, []);

  const setupAdmin = useCallback(async (payload) => {
    const res = await authApi.setupAdmin(payload);
    if (res.ok && res.user) {
      setUser(res.user);
      setNeedsAdminSetup(false);
    }
    return res;
  }, []);

  const logout = useCallback(async () => {
    await authApi.logout();
    setUser(null);
  }, []);

  const dashboardPath =
    user && (user.role === 'admin' || user.role === 'staff')
      ? '/dashboard/staff'
      : '/dashboard/student';

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        needsAdminSetup,
        dashboardPath,
        refreshAuth,
        login,
        registerStudent,
        setupAdmin,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return ctx;
}
