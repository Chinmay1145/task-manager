import React from 'react';
import { Navigate } from 'react-router-dom';

interface PrivateRouteProps {
  children: React.ReactNode;
  isAuthenticated: boolean;
}

export function PrivateRoute({ children, isAuthenticated }: PrivateRouteProps) {
  const authed = isAuthenticated || !!localStorage.getItem('token');
  if (!authed) {
    return <Navigate to="/login" replace />;
  }
  return <>{children}</>;
}