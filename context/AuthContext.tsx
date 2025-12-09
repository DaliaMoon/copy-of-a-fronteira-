
import React, { createContext, useState, useEffect, useContext } from 'react';
import { User, Quest, QuestNotificationState } from '../types';
import { QUESTS } from '../constants';

interface AuthContextType {
  user: User | null;
  login: (email: string, username: string) => void;
  logout: () => void;
  isAuthenticated: boolean;
  // Quest System
  trackedQuestId: string | null;
  trackQuest: (id: string) => void;
  untrackQuest: () => void;
  completeQuest: (id: string) => void;
  notification: QuestNotificationState | null;
  closeNotification: () => void;
  completedQuests: string[];
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  login: () => {},
  logout: () => {},
  isAuthenticated: false,
  trackedQuestId: null,
  trackQuest: () => {},
  untrackQuest: () => {},
  completeQuest: () => {},
  notification: null,
  closeNotification: () => {},
  completedQuests: [],
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [trackedQuestId, setTrackedQuestId] = useState<string | null>(null);
  const [notification, setNotification] = useState<QuestNotificationState | null>(null);
  const [completedQuests, setCompletedQuests] = useState<string[]>([]);

  useEffect(() => {
    // Check local storage on mount
    const storedUser = localStorage.getItem('frontier_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    
    const storedQuests = localStorage.getItem('frontier_quests');
    if (storedQuests) {
      setCompletedQuests(JSON.parse(storedQuests));
    }

    const storedTrack = localStorage.getItem('frontier_tracked_quest');
    if (storedTrack) {
        setTrackedQuestId(storedTrack);
    }
  }, []);

  const login = (email: string, username: string) => {
    // Simulate API call/processing
    // Admin check: user 'admin' gets ADMIN role
    const role = username.toLowerCase() === 'admin' ? 'ADMIN' : 'USER';
    const newUser: User = { 
        email, 
        username,
        role,
        avatarSeed: Math.random().toString(36).substring(7) 
    };
    setUser(newUser);
    localStorage.setItem('frontier_user', JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('frontier_user');
    setTrackedQuestId(null);
    localStorage.removeItem('frontier_tracked_quest');
  };

  // Quest Logic
  const trackQuest = (id: string) => {
      setTrackedQuestId(id);
      localStorage.setItem('frontier_tracked_quest', id);
  };

  const untrackQuest = () => {
      setTrackedQuestId(null);
      localStorage.removeItem('frontier_tracked_quest');
  };

  const completeQuest = (id: string) => {
      if (completedQuests.includes(id)) return;

      const newCompleted = [...completedQuests, id];
      setCompletedQuests(newCompleted);
      localStorage.setItem('frontier_quests', JSON.stringify(newCompleted));

      // Trigger Notification
      const quest = QUESTS.find(q => q.id === id);
      if (quest) {
          setNotification({ quest, show: true });
          // If the completed quest was tracked, untrack it
          if (trackedQuestId === id) {
              untrackQuest();
          }
      }
  };

  const closeNotification = () => {
      setNotification(null);
  };

  return (
    <AuthContext.Provider value={{ 
        user, login, logout, isAuthenticated: !!user,
        trackedQuestId, trackQuest, untrackQuest, completeQuest,
        notification, closeNotification, completedQuests
    }}>
      {children}
    </AuthContext.Provider>
  );
};
