import React from 'react';
import { BrowserRouter as Router, useRoutes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { LanguageProvider } from './context/LanguageContext';
import { routes } from './routes';
import { mockFriendRequests, mockNotifications } from './data/mockData';
import { mockTeachers } from './data/mockData';
import 'antd/dist/reset.css';

function AppRoutes() {
  const routeElements = useRoutes(routes);
  return routeElements;
}

export default function App() {
  // Initial state for friends
  const initialFriends = [mockTeachers[0], mockTeachers[2]];

  return (
    <Router>
      <LanguageProvider initialLanguage="ja">
        <AuthProvider
          initialNotifications={mockNotifications}
          initialFriends={initialFriends}
          initialFriendRequests={mockFriendRequests}
        >
          <AppRoutes />
        </AuthProvider>
      </LanguageProvider>
    </Router>
  );
}
