import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { authApi } from '../utils/portalApi';

const AuthContext = createContext(null);

export function getPortalHomeForUser(user) {
  if (!user) return '/login';
  const effective = user.effectiveRole || user.role;
  if (effective === 'admin') return '/portal/admin';
  if (effective === 'staff') return '/portal/staff';
  return '/portal/student';
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [needsAdminSetup, setNeedsAdminSetup] = useState(false);

  const refreshStatus = useCallback(async () => {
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
    refreshStatus();
  }, [refreshStatus]);

  const login = async (email, password) => {
    const res = await authApi.login({ email, password });
    if (res.ok && res.user) {
      setUser(res.user);
      setNeedsAdminSetup(false);
    }
    return res;
  };

  const registerStudent = async (payload) => {
    const res = await authApi.registerStudent(payload);
    if (res.ok && res.user) {
      setUser(res.user);
    }
    return res;
  };

  const setupAdmin = async (payload) => {
    const res = await authApi.setupAdmin(payload);
    if (res.ok && res.user) {
      setUser(res.user);
      setNeedsAdminSetup(false);
    }
    return res;
  };

  const logout = async () => {
    await authApi.logout();
    setUser(null);
  };

  const updateProfile = async (payload) => {
    const res = await authApi.updateProfile(payload);
    if (res.ok && res.user) {
      setUser(res.user);
    }
    return res;
  };

  const changePassword = async (payload) => {
    return authApi.changePassword(payload);
  };

  const acceptTerms = async (version) => {
    const res = await authApi.acceptTerms(version);
    if (res.ok && res.user) {
      setUser(res.user);
    }
    return res;
  };

  const effectiveRole = user ? user.effectiveRole || user.role : null;
  const isStaff = Boolean(effectiveRole === 'staff' || effectiveRole === 'admin');
  const isAdmin = Boolean(effectiveRole === 'admin');
  const isReadOnly = Boolean(user?.readOnlyRestricted);
  const dashboardPath = getPortalHomeForUser(user);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        needsAdminSetup,
        effectiveRole,
        isStaff,
        isAdmin,
        isReadOnly,
        dashboardPath,
        refreshStatus,
        login,
        registerStudent,
        setupAdmin,
        logout,
        updateProfile,
        changePassword,
        acceptTerms,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider');
  }
  return ctx;
};
