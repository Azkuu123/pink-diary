import type { ReactNode } from 'react';
import { Navigate } from 'react-router';
import { useAuth } from '../context/AuthContext';

function ProtectedRoute({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) return <p className="p-8 text-center">Loading… 🌸</p>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

export default ProtectedRoute;