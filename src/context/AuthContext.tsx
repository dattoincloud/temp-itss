import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Teacher, Notification } from '../types';

interface AuthContextType {
  isAuthenticated: boolean;
  isAdmin: boolean;
  currentUser: Teacher | null;
  notifications: Notification[];
  friends: Teacher[];
  friendRequests: any[];
  login: (userData: { name: string; email: string; nationality: 'Japanese' | 'Vietnamese' }) => void;
  logout: () => void;
  adminLogin: () => void;
  markNotificationAsRead: (notificationId: string) => void;
  markAllNotificationsAsRead: () => void;
  deleteNotification: (notificationId: string) => void;
  updateProfile: (updatedUser: Teacher) => void;
  sendFriendRequest: (teacher: Teacher) => void;
  joinGroup: (groupId: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
  initialNotifications: Notification[];
  initialFriends: Teacher[];
  initialFriendRequests: any[];
}

export function AuthProvider({
  children,
  initialNotifications,
  initialFriends,
  initialFriendRequests
}: AuthProviderProps) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [currentUser, setCurrentUser] = useState<Teacher | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [friends, setFriends] = useState<Teacher[]>(initialFriends);
  const [friendRequests, setFriendRequests] = useState(initialFriendRequests);

  const login = (userData: { name: string; email: string; nationality: 'Japanese' | 'Vietnamese' }) => {
    const newUser: Teacher = {
      id: 'current-user',
      name: userData.name,
      nationality: userData.nationality,
      avatar: 'https://images.unsplash.com/photo-1664382951771-40432ecc81bd?w=400',
      specialties: ['General Education'],
      experience: 5,
      interests: ['Teaching Methods', 'Cultural Exchange'],
      bio: 'Passionate educator looking to connect with teachers worldwide.',
      subjects: ['Various']
    };
    setCurrentUser(newUser);
    setIsAuthenticated(true);
  };

  const logout = () => {
    setIsAuthenticated(false);
    setIsAdmin(false);
    setCurrentUser(null);
  };

  const adminLogin = () => {
    setIsAdmin(true);
    setIsAuthenticated(true);
  };

  const markNotificationAsRead = (notificationId: string) => {
    setNotifications(prev =>
      prev.map(notif =>
        notif.id === notificationId ? { ...notif, isRead: true } : notif
      )
    );
  };

  const markAllNotificationsAsRead = () => {
    setNotifications(prev =>
      prev.map(notif => ({ ...notif, isRead: true }))
    );
  };

  const deleteNotification = (notificationId: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== notificationId));
  };

  const updateProfile = (updatedUser: Teacher) => {
    setCurrentUser(updatedUser);
  };

  const sendFriendRequest = (teacher: Teacher) => {
    // Logic to send friend request
  };

  const joinGroup = (groupId: string) => {
    // Logic to join group
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        isAdmin,
        currentUser,
        notifications,
        friends,
        friendRequests,
        login,
        logout,
        adminLogin,
        markNotificationAsRead,
        markAllNotificationsAsRead,
        deleteNotification,
        updateProfile,
        sendFriendRequest,
        joinGroup
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
