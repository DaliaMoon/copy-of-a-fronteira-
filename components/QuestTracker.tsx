
import React from 'react';
import { useAuth } from '../context/AuthContext';
import { QUESTS } from '../constants';
import { X, Target, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const QuestTracker: React.FC = () => {
  const { trackedQuestId, untrackQuest, completeQuest, completedQuests } = useAuth();
  
  if (!trackedQuestId) return null;

  const quest = QUESTS.find(q => q.id === trackedQuestId);
  if (!quest) return null;

  const isCompleted = completedQuests.includes(quest.id);

  return (
    <div className="fixed bottom-24 left-4 z-40 animate-dimension-enter w-64 md:w-80">
      <div className="bg-black/80 backdrop-blur-md border-l-4 border-magic-green rounded-r-lg shadow-lg overflow-hidden">
        
        {/* Header */}
        <div className="bg-gray-900/50 p-2 flex justify-between items-center border-b border-white/5">
            <div className="flex items-center gap-2">
                <Target size={14} className="text-magic-green animate-pulse" />
                <span className="text-[10px] font-mono text-magic-green uppercase tracking-widest">
                    MISSÃO ATIVA
                </span>
            </div>
            <button 
                onClick={untrackQuest}
                className="text-gray-500 hover:text-white transition-colors"
                title="Parar de rastrear"
            >
                <X size={14} />
            </button>
        </div>

        {/* Content */}
        <div className="p-4">
            <h4 className="text-white text-sm font-bold mb-2">{quest.title}</h4>
            <p className="text-xs text-gray-400 line-clamp-2 mb-3">
                {quest.description}
            </p>
            
            {!isCompleted ? (
                <button 
                    onClick={() => completeQuest(quest.id)}
                    className="w-full py-1.5 bg-magic-green/10 border border-magic-green/50 text-magic-green text-[10px] font-bold uppercase tracking-widest hover:bg-magic-green hover:text-black transition-colors rounded-sm"
                >
                    Marcar como Feito
                </button>
            ) : (
                <div className="text-center text-xs text-gray-500 font-mono italic">
                    Concluída. Selecione outra missão.
                </div>
            )}
            
            <Link 
                to="/missoes"
                className="block text-center mt-2 text-[10px] text-gray-600 hover:text-gray-400 font-mono"
            >
                VER TODAS
            </Link>
        </div>
      </div>
    </div>
  );
};

export default QuestTracker;
