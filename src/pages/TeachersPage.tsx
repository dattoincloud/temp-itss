import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AllTeachers } from '../components/AllTeachers';
import { mockTeachers } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { toast } from 'sonner';

export function TeachersPage() {
  const navigate = useNavigate();
  const { sendFriendRequest } = useAuth();
  const { language } = useLanguage();
  const [selectedProfile, setSelectedProfile] = useState(null);

  const handleSendFriendRequest = (teacher: any) => {
    sendFriendRequest(teacher);
    toast.success(
      language === 'ja'
        ? `${teacher.name}さんに友達リクエストを送信しました`
        : `Đã gửi lời mời kết bạn đến ${teacher.name}`
    );
  };

  return (
    <AllTeachers
      teachers={mockTeachers}
      language={language}
      onSendFriendRequest={handleSendFriendRequest}
      onViewTeacherProfile={setSelectedProfile}
      onBack={() => navigate('/')}
    />
  );
}
