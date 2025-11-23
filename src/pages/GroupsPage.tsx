import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AllGroups } from '../components/AllGroups';
import { mockGroups } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { toast } from 'sonner';

export function GroupsPage() {
  const navigate = useNavigate();
  const { joinGroup } = useAuth();
  const { language } = useLanguage();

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
    <AllGroups
      groups={mockGroups}
      language={language}
      onJoinGroup={handleJoinGroup}
      onBack={() => navigate('/')}
    />
  );
}
