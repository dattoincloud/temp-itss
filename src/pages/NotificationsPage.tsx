import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { NotificationsPage as NotificationsPageComponent } from '../components/NotificationsPage';
import { mockTeachers } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';

export function NotificationsPage() {
  const navigate = useNavigate();
  const { notifications, markNotificationAsRead, markAllNotificationsAsRead, deleteNotification } = useAuth();
  const { language } = useLanguage();
  const [selectedProfile, setSelectedProfile] = useState(null);

  return (
    <NotificationsPageComponent
      notifications={notifications}
      teachers={mockTeachers}
      language={language}
      onMarkAsRead={markNotificationAsRead}
      onMarkAllAsRead={markAllNotificationsAsRead}
      onDeleteNotification={deleteNotification}
      onBack={() => navigate('/')}
    />
  );
}
