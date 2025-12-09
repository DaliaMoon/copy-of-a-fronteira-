
import React, { createContext, useState, useEffect, useContext } from 'react';
import { useLocation } from 'react-router-dom';
import { GameState, TimePhase, Item, LoreFragment, TimePhaseId } from '../types';
import { TIME_PHASES, GAME_ITEMS, LORE_FRAGMENTS } from '../constants';

interface GameEvent {
  type: 'GLITCH' | 'ITEM_FOUND' | 'LORE_FOUND' | 'NPC_REACTION' | 'NONE';
  message?: string;
  data?: any;
}

interface GameContextType {
  timePhase: TimePhase;
  gameState: GameState;
  activeEvent: GameEvent | null;
  toggleItem: (itemId: string) => void;
  clearEvent: () => void;
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export const useGame = () => {
  const context = useContext(GameContext);
  if (!context) throw new Error('useGame must be used within a GameProvider');
  return context;
};

export const GameProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const location = useLocation();
  
  // State
  const [timePhase, setTimePhase] = useState<TimePhase>(TIME_PHASES[0]);
  const [gameState, setGameState] = useState<GameState>({
    inventory: [],
    activeItem: null,
    unlockedLore: [],
    pageVisits: 0,
    glitchActive: false,
    lastEventTime: Date.now()
  });
  const [activeEvent, setActiveEvent] = useState<GameEvent | null>(null);

  // 1. Chronos System: Check Time
  useEffect(() => {
    const checkTime = () => {
      const hour = new Date().getHours();
      const phase = TIME_PHASES.find(p => {
        if (p.endHour === 0) return hour >= p.startHour; // Handle midnight wrap roughly
        return hour >= p.startHour && hour < p.endHour;
      }) || TIME_PHASES[0];
      
      if (phase.id !== timePhase.id) {
        setTimePhase(phase);
      }
    };
    
    checkTime();
    const interval = setInterval(checkTime, 60000); // Check every minute
    return () => clearInterval(interval);
  }, [timePhase]);

  // 2. Exploration System: Route Change Triggers
  useEffect(() => {
    // Increment stats
    setGameState(prev => ({ ...prev, pageVisits: prev.pageVisits + 1 }));

    // --- RANDOM EVENTS LOGIC ---
    const roll = Math.random();
    
    // A. Glitch (5% chance) - Perturbação Temporal
    if (roll < 0.05) {
      triggerEvent('GLITCH', 'Perturbação Temporal Detectada...');
      setGameState(prev => ({ ...prev, glitchActive: true }));
      setTimeout(() => setGameState(prev => ({ ...prev, glitchActive: false })), 2000);
      return;
    }

    // B. Item Drop (10% chance if not owned)
    if (roll > 0.05 && roll < 0.15) {
      const unownedItems = GAME_ITEMS.filter(i => !gameState.inventory.includes(i.id));
      if (unownedItems.length > 0) {
        const drop = unownedItems[Math.floor(Math.random() * unownedItems.length)];
        setGameState(prev => ({ ...prev, inventory: [...prev.inventory, drop.id] }));
        triggerEvent('ITEM_FOUND', `Você encontrou: ${drop.name}`, drop);
        return;
      }
    }

    // C. NPC Reactions (Contextual)
    if (roll > 0.85) {
       let msg = "";
       if (location.pathname.includes('tecno')) msg = "Caelum.exe observa seus movimentos nos dados.";
       else if (location.pathname.includes('vale')) msg = "Lethe sente sua presença entre as raízes.";
       else if (location.pathname.includes('crepusculo')) msg = "Noctivagus viu você nas sombras.";
       
       if (msg) triggerEvent('NPC_REACTION', msg);
    }

    // D. Lore Finding (Specific Locations)
    if (location.pathname.includes('tecno') && !gameState.unlockedLore.includes('frag_1') && Math.random() > 0.7) {
        unlockLore('frag_1');
    }
    if (location.pathname.includes('vale') && !gameState.unlockedLore.includes('frag_2') && Math.random() > 0.7) {
        unlockLore('frag_2');
    }

  }, [location.pathname]);

  const unlockLore = (id: string) => {
    const fragment = LORE_FRAGMENTS.find(f => f.id === id);
    if (!fragment) return;
    setGameState(prev => ({ ...prev, unlockedLore: [...prev.unlockedLore, id] }));
    triggerEvent('LORE_FOUND', 'Fragmento de Memória Recuperado', fragment);
  };

  const triggerEvent = (type: GameEvent['type'], message: string, data?: any) => {
    setActiveEvent({ type, message, data });
    // Auto clear simple notifications
    if (type !== 'NONE') {
      setTimeout(() => setActiveEvent(null), 5000);
    }
  };

  const clearEvent = () => setActiveEvent(null);

  const toggleItem = (itemId: string) => {
    setGameState(prev => ({
      ...prev,
      activeItem: prev.activeItem === itemId ? null : itemId
    }));
  };

  return (
    <GameContext.Provider value={{ timePhase, gameState, activeEvent, toggleItem, clearEvent }}>
      {children}
    </GameContext.Provider>
  );
};
