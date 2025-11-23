import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AdminDashboard } from '../components/admin/AdminDashboard';
import { useAuth } from '../context/AuthContext';
import { Toaster } from '../components/ui/sonner';

export function AdminPage() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      <AdminDashboard onLogout={handleLogout} />
      <Toaster />
    </>
  );
}
