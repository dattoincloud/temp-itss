import React from 'react';
import { Outlet } from 'react-router-dom';
import { LanguageToggle } from '../components/LanguageToggle';
import { useLanguage } from '../context/LanguageContext';
import { Toaster } from '../components/ui/sonner';

export function AuthLayout() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <>
      <div className="relative">
        <div className="absolute top-4 right-4 z-50">
          <LanguageToggle language={language} onToggle={toggleLanguage} />
        </div>
        <Outlet />
      </div>
      <Toaster />
    </>
  );
}
