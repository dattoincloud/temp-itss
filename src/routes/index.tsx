import React from 'react';
import { RouteObject } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { AuthLayout } from '../layouts/AuthLayout';
import { HomePage } from '../pages/HomePage';
import { ChatPage } from '../pages/ChatPage';
import { TeachersPage } from '../pages/TeachersPage';
import { GroupsPage } from '../pages/GroupsPage';
import { NotificationsPage } from '../pages/NotificationsPage';
import { LoginPage } from '../pages/LoginPage';
import { AdminPage } from '../pages/AdminPage';
import { ProtectedRoute } from './ProtectedRoute';
import { AdminRoute } from './AdminRoute';

export const routes: RouteObject[] = [
  {
    path: '/login',
    element: <AuthLayout />,
    children: [
      {
        index: true,
        element: <LoginPage />
      }
    ]
  },
  {
    path: '/admin',
    element: <AdminRoute />,
    children: [
      {
        index: true,
        element: <AdminPage />
      }
    ]
  },
  {
    path: '/',
    element: <ProtectedRoute><MainLayout /></ProtectedRoute>,
    children: [
      {
        index: true,
        element: <HomePage />
      },
      {
        path: 'chat',
        element: <ChatPage />
      },
      {
        path: 'chat/:chatType/:chatId',
        element: <ChatPage />
      },
      {
        path: 'contacts',
        element: <ChatPage />
      },
      {
        path: 'teachers',
        element: <TeachersPage />
      },
      {
        path: 'groups',
        element: <GroupsPage />
      },
      {
        path: 'notifications',
        element: <NotificationsPage />
      }
    ]
  }
];
