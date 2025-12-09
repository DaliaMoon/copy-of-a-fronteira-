
import React from 'react';
import { useGame } from '../context/GameContext';
import { GAME_ITEMS } from '../constants';
import { AlertTriangle, Gift, BookOpen, User } from 'lucide-react';

const GameOverlay: React.FC = () => {
  const { timePhase, gameState, activeEvent } = useGame();
  
  // Determine active item effect
  const activeItemEffect = gameState.activeItem 
    ? GAME_ITEMS.find(i => i.id === gameState.activeItem)?.effectClass 
    : '';

  return (
    <div className={`pointer-events-none fixed inset-0 z-50 overflow-hidden ${activeItemEffect}`}>
      
      {/* 1. Time Phase Ambient Filter */}
      <div className={`absolute inset-0 transition-colors duration-[2000ms] ${timePhase.themeClass} opacity-30`}></div>

      {/* 2. Glitch Effect */}
      {gameState.glitchActive && (
        <div className="absolute inset-0 z-[60] animate-glitch opacity-50 bg-tech-cyan/20 mix-blend-hard-light">
           <div className="absolute top-1/2 left-0 w-full h-2 bg-white/50"></div>
           <div className="absolute top-1/3 left-0 w-full h-4 bg-black/50"></div>
        </div>
      )}

      {/* 3. Event Toast Notification */}
      {activeEvent && activeEvent.type !== 'NONE' && (
        <div className="absolute top-32 left-1/2 -translate-x-1/2 pointer-events-auto animate-dimension-enter">
          <div className="bg-black/90 border border-white/20 p-4 rounded-lg shadow-[0_0_30px_rgba(255,255,255,0.2)] flex items-center gap-4 max-w-sm backdrop-blur-md">
            
            {/* Icon */}
            <div className={`p-3 rounded-full flex-shrink-0 ${
              activeEvent.type === 'GLITCH' ? 'bg-red-500/20 text-red-400 border border-red-500' :
              activeEvent.type === 'ITEM_FOUND' ? 'bg-amber-500/20 text-amber-400 border border-amber-500' :
              activeEvent.type === 'LORE_FOUND' ? 'bg-blue-500/20 text-blue-400 border border-blue-500' :
              'bg-purple-500/20 text-purple-400 border border-purple-500'
            }`}>
               {activeEvent.type === 'GLITCH' && <AlertTriangle size={20} />}
               {activeEvent.type === 'ITEM_FOUND' && <Gift size={20} />}
               {activeEvent.type === 'LORE_FOUND' && <BookOpen size={20} />}
               {activeEvent.type === 'NPC_REACTION' && <User size={20} />}
            </div>

            <div>
              <h4 className="text-xs font-mono font-bold uppercase tracking-widest text-white mb-1">
                {activeEvent.type === 'GLITCH' ? 'ANOMALIA DETECTADA' :
                 activeEvent.type === 'ITEM_FOUND' ? 'ITEM ADQUIRIDO' :
                 activeEvent.type === 'LORE_FOUND' ? 'MEMÓRIA RECUPERADA' :
                 'SINAL DE VIDA'}
              </h4>
              <p className="text-sm text-gray-300">
                {activeEvent.message}
              </p>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};

export default GameOverlay;
