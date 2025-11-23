import React, { ReactNode, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { PrimaryNavbar } from '../components/PrimaryNavbar';
import { SecondarySidebar } from '../components/SecondarySidebar';
import { LanguageToggle } from '../components/LanguageToggle';
import { translations } from '../translations';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { mockGroups, mockTeachers, mockFriendRequests } from '../data/mockData';
import { Toaster } from '../components/ui/sonner';

interface MainLayoutProps {
  showSecondarySidebar?: boolean;
}

export function MainLayout({ showSecondarySidebar = false }: MainLayoutProps) {
  const { currentUser, logout, notifications, friends, friendRequests } = useAuth();
  const { language, toggleLanguage } = useLanguage();
  const [selectedProfile, setSelectedProfile] = useState(null);
  const [isAddFriendModalOpen, setIsAddFriendModalOpen] = useState(false);
  const [isCreateGroupModalOpen, setIsCreateGroupModalOpen] = useState(false);
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [isViewingProfile, setIsViewingProfile] = useState(false);

  const t = translations[language];

  if (!currentUser) {
    return null;
  }

  return (
    <>
      <div className="h-screen flex overflow-hidden">
        {/* Primary Navbar */}
        <PrimaryNavbar
          user={currentUser}
          activeView="home"
          onViewChange={() => {}}
          onViewProfile={() => setIsViewingProfile(true)}
          onEditProfile={() => setIsEditingProfile(true)}
          onLogout={logout}
          onViewNotifications={() => {}}
          unreadNotificationsCount={notifications.filter(n => !n.isRead).length}
          language={language}
        />

        {/* Secondary Sidebar */}
        {showSecondarySidebar && (
          <SecondarySidebar
            view="chat"
            language={language}
            friends={friends}
            groups={mockGroups}
            friendRequests={friendRequests}
            onSelectChat={() => {}}
            onSelectGroup={() => {}}
            onAddFriend={() => setIsAddFriendModalOpen(true)}
            onCreateGroup={() => setIsCreateGroupModalOpen(true)}
          />
        )}

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <div className="bg-white border-b-2 px-6 py-4 flex items-center justify-between shrink-0">
            <div>
              <h1 className="mb-1">{t.appName}</h1>
              <p className="text-gray-600">{t.tagline}</p>
            </div>
            <LanguageToggle language={language} onToggle={toggleLanguage} />
          </div>

          {/* Content */}
          <div className="flex-1 overflow-hidden">
            <Outlet />
          </div>
        </div>
      </div>

      <Toaster />
    </>
  );
}
