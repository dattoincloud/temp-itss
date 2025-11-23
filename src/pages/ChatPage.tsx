import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ChatInterface } from '../components/ChatInterface';
import { GroupChatInterface } from '../components/GroupChatInterface';
import { SecondarySidebar } from '../components/SecondarySidebar';
import { mockTeachers, mockGroups, mockFriendRequests } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { useLanguage } from '../context/LanguageContext';
import { toast } from 'sonner';

export function ChatPage() {
  const { chatType, chatId } = useParams<{ chatType: 'teacher' | 'group'; chatId: string }>();
  const { currentUser, friends, sendFriendRequest } = useAuth();
  const { language } = useLanguage();
  const [selectedProfile, setSelectedProfile] = useState(null);

  if (!currentUser) {
    return null;
  }

  const chatTeacher = chatType === 'teacher' && chatId ? mockTeachers.find(t => t.id === chatId) : null;
  const chatGroup = chatType === 'group' && chatId ? mockGroups.find(g => g.id === chatId) : null;

  const handleSendFriendRequest = (teacher: any) => {
    sendFriendRequest(teacher);
    toast.success(
      language === 'ja'
        ? `${teacher.name}さんに友達リクエストを送信しました`
        : `Đã gửi lời mời kết bạn đến ${teacher.name}`
    );
  };

  return (
    <div className="flex h-full">
      <SecondarySidebar
        view="chat"
        language={language}
        friends={friends}
        groups={mockGroups}
        friendRequests={mockFriendRequests}
        onSelectChat={() => {}}
        onSelectGroup={() => {}}
        onAddFriend={() => {}}
        onCreateGroup={() => {}}
      />

      <div className="flex-1">
        {chatTeacher ? (
          <ChatInterface
            currentTeacher={currentUser}
            selectedTeacher={chatTeacher}
            onBack={() => {}}
            onViewProfile={setSelectedProfile}
            isFriend={friends.some(friend => friend.id === chatTeacher.id)}
            onSendFriendRequest={handleSendFriendRequest}
            language={language}
          />
        ) : chatGroup ? (
          <GroupChatInterface
            currentUser={currentUser}
            selectedGroup={chatGroup}
            onBack={() => {}}
            language={language}
          />
        ) : (
          <div className="h-full flex items-center justify-center bg-gray-50">
            <div className="text-center text-gray-500">
              <p className="text-lg">{language === 'ja' ? '会話を選択してください' : 'Chọn một cuộc trò chuyện'}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
