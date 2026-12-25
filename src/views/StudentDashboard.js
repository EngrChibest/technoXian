import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth, getPortalHomeForUser } from '../context/AuthContext';

const StudentDashboard = () => {
  const { user, loading } = useAuth();
  if (loading) return null;
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={getPortalHomeForUser(user)} replace />;
};

export default StudentDashboard;
