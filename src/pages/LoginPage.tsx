import React from 'react';
import { useNavigate } from 'react-router-dom';
import { LoginRegistration } from '../components/LoginRegistration';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

export function LoginPage() {
  const navigate = useNavigate();
  const { login, adminLogin } = useAuth();
  const { language } = useLanguage();

  const handleLogin = (userData: { name: string; email: string; nationality: 'Japanese' | 'Vietnamese' }) => {
    login(userData);
    navigate('/');
  };

  const handleAdminLogin = () => {
    adminLogin();
    navigate('/admin');
  };

  return (
    <LoginRegistration
      onLogin={handleLogin}
      onAdminLogin={handleAdminLogin}
      language={language}
    />
  );
}
