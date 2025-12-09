
import React, { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { X, Trophy } from 'lucide-react';
import { MEDAL_CONFIG } from '../constants';

const QuestNotification: React.FC = () => {
  const { notification, closeNotification } = useAuth();

  useEffect(() => {
    if (notification?.show) {
      const timer = setTimeout(() => {
        closeNotification();
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [notification, closeNotification]);

  if (!notification || !notification.show) return null;

  const { quest } = notification;
  const medal = MEDAL_CONFIG[quest.medal];

  return (
    <div className="fixed top-24 right-4 md:right-8 z-[60] animate-dimension-enter pointer-events-auto">
      <div className="bg-black/90 backdrop-blur-xl border border-yellow-500/50 rounded-lg shadow-[0_0_30px_rgba(234,179,8,0.3)] p-1 overflow-hidden max-w-sm">
        
        {/* Progress Bar Timer */}
        <div className="h-1 w-full bg-gray-800 rounded-full mb-1 overflow-hidden">
            <div className="h-full bg-yellow-500 animate-[width_5s_linear_forwards]" style={{ width: '100%' }}></div>
        </div>

        <div className="p-4 flex items-start gap-4">
            {/* Icon Box */}
            <div className="flex-shrink-0 w-12 h-12 bg-yellow-500/10 border border-yellow-500 rounded-lg flex items-center justify-center animate-pulse">
                <Trophy className="w-6 h-6 text-yellow-500" />
            </div>

            <div className="flex-1">
                <h4 className="text-[10px] font-mono text-yellow-500 uppercase tracking-widest mb-1">
                    MISSÃO CUMPRIDA
                </h4>
                <h3 className="text-white font-bold text-sm mb-1">{quest.title}</h3>
                <div className="flex items-center gap-2 mt-2">
                    <span className="text-xs font-mono text-gray-400 bg-white/10 px-2 py-0.5 rounded">
                        +{quest.xp} XP
                    </span>
                    <span className={`text-[10px] font-bold uppercase ${medal.color.split(' ')[0]}`}>
                        {medal.label}
                    </span>
                </div>
            </div>

            <button 
                onClick={closeNotification}
                className="text-gray-500 hover:text-white transition-colors"
            >
                <X size={16} />
            </button>
        </div>
      </div>
    </div>
  );
};

export default QuestNotification;
