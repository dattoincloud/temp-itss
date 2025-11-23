import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Homepage } from '../components/Homepage';
import { mockTeachers, mockGroups, mockSessions, mockAppointments } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { toast } from 'sonner';

export function HomePage() {
  const navigate = useNavigate();
  const { currentUser, sendFriendRequest, joinGroup } = useAuth();
  const { language } = useLanguage();
  const [selectedProfile, setSelectedProfile] = useState(null);

  if (!currentUser) {
    return null;
  }

  const handleSendFriendRequest = (teacher: any) => {
    sendFriendRequest(teacher);
    toast.success(
      language === 'ja'
        ? `${teacher.name}さんに友達リクエストを送信しました`
        : `Đã gửi lời mời kết bạn đến ${teacher.name}`
    );
  };

  const handleJoinGroup = (groupId: string) => {
    const group = mockGroups.find(g => g.id === groupId);
    if (group) {
      joinGroup(groupId);
      toast.success(
        language === 'ja'
          ? `${group.name}に参加しました`
          : `Đã tham gia ${group.name}`
      );
    }
  };

  return (
    <Homepage
      user={currentUser}
      language={language}
      teachers={mockTeachers}
      groups={mockGroups}
      exchangeSessions={mockSessions}
      appointments={mockAppointments}
      onSendFriendRequest={handleSendFriendRequest}
      onViewTeacherProfile={setSelectedProfile}
      onJoinGroup={handleJoinGroup}
      onViewAllTeachers={() => navigate('/teachers')}
      onViewAllGroups={() => navigate('/groups')}
    />
  );
}
