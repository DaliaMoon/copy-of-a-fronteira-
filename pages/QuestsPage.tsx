
import React, { useState, useEffect } from 'react';
import { QUESTS, MEDAL_CONFIG } from '../constants';
import { Quest, QuestCategory, MedalType } from '../types';
import { useAuth } from '../context/AuthContext';
import { CheckCircle, Circle, Lock, Leaf, Cpu, Sparkles, Scale, Flame, Filter, Trophy, Target, Key, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const QuestsPage: React.FC = () => {
  const { isAuthenticated, user, completedQuests, completeQuest, trackQuest, trackedQuestId } = useAuth();
  const navigate = useNavigate();
  const [activeCategory, setActiveCategory] = useState<QuestCategory | 'ALL'>('ALL');
  const [animatingQuest, setAnimatingQuest] = useState<string | null>(null);
  
  // Validation States
  const [inputCodes, setInputCodes] = useState<Record<string, string>>({});
  const [validationErrors, setValidationErrors] = useState<Record<string, boolean>>({});
  const [checkingQuest, setCheckingQuest] = useState<string | null>(null);

  const handleClaim = (quest: Quest) => {
    if (!isAuthenticated) return;
    
    // --- VALIDATION LOGIC ---
    let isValid = false;

    if (quest.verificationType === 'CODE') {
        const input = inputCodes[quest.id] || '';
        if (input === quest.requiredCode) {
            isValid = true;
        } else {
            setValidationErrors(prev => ({...prev, [quest.id]: true}));
            setTimeout(() => setValidationErrors(prev => ({...prev, [quest.id]: false})), 1000);
            return; // Stop here if invalid
        }
    } else if (quest.verificationType === 'CHECK') {
        setCheckingQuest(quest.id);
        
        // Simulate checking delay
        setTimeout(() => {
            const key = quest.validationKey;
            const storedValue = key ? localStorage.getItem(key) : null;
            
            // Special check for arrays (like characters)
            let passed = false;
            if (storedValue) {
                if (key === 'frontier_characters') {
                    const parsed = JSON.parse(storedValue);
                    if (Array.isArray(parsed) && parsed.length > 0) passed = true;
                } else {
                    passed = true; // For simple keys like 'quest_oracle_used'
                }
            }

            setCheckingQuest(null);

            if (passed) {
                performComplete(quest.id);
            } else {
                setValidationErrors(prev => ({...prev, [quest.id]: true}));
                setTimeout(() => setValidationErrors(prev => ({...prev, [quest.id]: false})), 1000);
            }
        }, 1000);
        return; // Wait for timeout to call complete
    } else {
        // Manual verification (Honor system for now)
        isValid = true;
    }

    if (isValid) {
        performComplete(quest.id);
    }
  };

  const performComplete = (questId: string) => {
      setAnimatingQuest(questId);
      setTimeout(() => {
        completeQuest(questId);
        setAnimatingQuest(null);
        // Clear input
        setInputCodes(prev => ({...prev, [questId]: ''}));
    }, 800);
  };

  const renderIcon = (iconName: string, className: string) => {
    switch (iconName) {
      case 'Leaf': return <Leaf className={className} />;
      case 'Cpu': return <Cpu className={className} />;
      case 'Sparkles': return <Sparkles className={className} />;
      case 'Scale': return <Scale className={className} />;
      case 'Flame': return <Flame className={className} />;
      default: return <Trophy className={className} />;
    }
  };

  const categories: { id: QuestCategory | 'ALL', label: string }[] = [
    { id: 'ALL', label: 'Todas' },
    { id: 'INICIANTE', label: 'Iniciante' },
    { id: 'TECH', label: 'Tecnologia' },
    { id: 'MISTICO', label: 'Misticismo' },
    { id: 'HIBRIDO', label: 'Híbrido' },
    { id: 'AVANCADO', label: 'Avançado' },
    { id: 'EVENTO', label: 'Eventos' },
  ];

  const filteredQuests = activeCategory === 'ALL' 
    ? QUESTS 
    : QUESTS.filter(q => q.category === activeCategory);

  const totalXP = completedQuests.reduce((acc, id) => {
    const quest = QUESTS.find(q => q.id === id);
    return acc + (quest ? quest.xp : 0);
  }, 0);

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4 font-mono tracking-tighter drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
          QUADRO DE REQUISIÇÕES
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto font-mono text-sm">
          Missões abertas pela comunidade da Fronteira. Complete tarefas para ganhar medalhas e aumentar sua sincronia.
        </p>
      </div>

      {/* Progress Bar (if logged in) */}
      {isAuthenticated && (
          <div className="mb-12 max-w-3xl mx-auto bg-gray-900/50 border border-gray-800 rounded-xl p-6">
             <div className="flex justify-between items-end mb-2">
                 <div>
                     <span className="text-xs text-gray-500 font-mono uppercase tracking-widest">Sincronia Total (XP)</span>
                     <div className="text-2xl font-bold text-white font-mono">{totalXP} <span className="text-xs text-gray-600">PTS</span></div>
                 </div>
                 <div className="text-right">
                     <span className="text-xs text-gray-500 font-mono uppercase tracking-widest">Missões Cumpridas</span>
                     <div className="text-xl font-bold text-magic-green font-mono">{completedQuests.length} <span className="text-gray-600">/ {QUESTS.length}</span></div>
                 </div>
             </div>
             <div className="h-2 bg-black rounded-full overflow-hidden border border-gray-800">
                 <div 
                    className="h-full bg-gradient-to-r from-magic-green via-tech-cyan to-mystery-violet transition-all duration-1000"
                    style={{ width: `${(completedQuests.length / QUESTS.length) * 100}%` }}
                    aria-label="Barra de progresso de missões"
                    role="progressbar"
                    aria-valuenow={completedQuests.length}
                    aria-valuemin={0}
                    aria-valuemax={QUESTS.length}
                 ></div>
             </div>
          </div>
      )}

      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-2 mb-10">
        {categories.map(cat => (
            <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all border ${
                    activeCategory === cat.id 
                    ? 'bg-white text-black border-white' 
                    : 'bg-black text-gray-500 border-gray-800 hover:border-gray-600 hover:text-gray-300'
                }`}
            >
                {cat.label}
            </button>
        ))}
      </div>

      {/* Quests Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredQuests.map((quest) => {
            const isCompleted = completedQuests.includes(quest.id);
            const isTracked = trackedQuestId === quest.id;
            const medalConfig = MEDAL_CONFIG[quest.medal];
            const isAnimating = animatingQuest === quest.id;
            const hasError = validationErrors[quest.id];
            const isChecking = checkingQuest === quest.id;

            return (
                <div 
                    key={quest.id}
                    className={`relative p-6 rounded-xl border transition-all duration-300 flex flex-col ${
                        hasError ? 'border-red-500 animate-[glitch_0.3s_ease-in-out_infinite]' : ''
                    } ${
                        isCompleted 
                        ? 'bg-black/80 border-gray-800 opacity-70 grayscale-[0.5]' 
                        : isTracked
                            ? 'bg-gray-900 border-magic-green/50 shadow-[0_0_15px_rgba(16,185,129,0.1)]'
                            : 'bg-black border-gray-700 hover:border-white/30'
                    }`}
                >
                    {/* Header */}
                    <div className="flex justify-between items-start mb-4">
                        <span className={`text-[10px] font-bold px-2 py-1 rounded bg-gray-900 border border-gray-800 uppercase tracking-wider ${
                             quest.category === 'TECH' ? 'text-tech-cyan' :
                             quest.category === 'MISTICO' ? 'text-mystery-violet' :
                             quest.category === 'EVENTO' ? 'text-red-400' :
                             'text-magic-green'
                        }`}>
                            {quest.category}
                        </span>
                        {quest.isSecret && <Lock size={14} className="text-gray-600" />}
                    </div>

                    {/* Content */}
                    <h3 className={`text-lg font-bold font-mono mb-2 ${isCompleted ? 'text-gray-500 line-through' : 'text-white'}`}>
                        {quest.title}
                    </h3>
                    <p className="text-sm text-gray-400 mb-6 flex-grow">
                        {quest.description}
                    </p>

                    {/* Input for Code Quests */}
                    {!isCompleted && quest.verificationType === 'CODE' && isAuthenticated && (
                        <div className="mb-4">
                             <div className="relative">
                                <Key className="absolute left-2 top-2 text-gray-600 w-4 h-4" />
                                <input 
                                    type="text"
                                    placeholder="Inserir Código..."
                                    value={inputCodes[quest.id] || ''}
                                    onChange={(e) => setInputCodes(prev => ({...prev, [quest.id]: e.target.value}))}
                                    className="w-full bg-black border border-gray-700 rounded text-xs p-2 pl-8 font-mono focus:border-white focus:outline-none text-white uppercase"
                                />
                             </div>
                             {hasError && <p className="text-[9px] text-red-500 font-mono mt-1">* ACESSO NEGADO: CÓDIGO INVÁLIDO</p>}
                        </div>
                    )}
                    
                    {/* Error Msg for Check Quests */}
                    {hasError && quest.verificationType === 'CHECK' && (
                        <div className="mb-4 text-center">
                             <p className="text-[10px] text-red-400 bg-red-900/20 py-1 rounded font-mono">
                                ! REQUISITOS NÃO ATENDIDOS !
                             </p>
                        </div>
                    )}

                    {/* Reward & Action */}
                    <div className="pt-4 border-t border-gray-800 flex flex-col gap-3">
                        <div className="flex items-center justify-between">
                             <div className="flex items-center gap-2" title={medalConfig.label}>
                                <div className={`p-1.5 rounded-full border ${medalConfig.color.replace('text-', 'border-').replace('bg-', 'bg-opacity-20 ')}`}>
                                    {renderIcon(medalConfig.icon, `w-4 h-4 ${medalConfig.color.split(' ')[0]}`)}
                                </div>
                                <span className="text-xs font-mono text-gray-500">+{quest.xp} XP</span>
                            </div>
                            
                            {/* Track Button */}
                            {!isCompleted && isAuthenticated && (
                                <button 
                                    onClick={() => trackQuest(quest.id)}
                                    className={`text-xs flex items-center gap-1 ${isTracked ? 'text-magic-green font-bold' : 'text-gray-600 hover:text-white'}`}
                                >
                                    <Target size={12} /> {isTracked ? 'Rastreando' : 'Rastrear'}
                                </button>
                            )}
                        </div>

                        {isAuthenticated ? (
                            <button
                                onClick={() => !isCompleted && handleClaim(quest)}
                                disabled={isCompleted || isAnimating || isChecking}
                                className={`w-full py-2 rounded text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 transition-all ${
                                    isCompleted 
                                    ? 'bg-transparent text-magic-green cursor-default'
                                    : 'bg-white/5 hover:bg-white/10 text-white border border-white/20'
                                }`}
                            >
                                {isAnimating ? (
                                    <span className="animate-pulse">Sintonizando...</span>
                                ) : isChecking ? (
                                    <span className="flex items-center gap-2"><RefreshCw size={12} className="animate-spin"/> Verificando...</span>
                                ) : isCompleted ? (
                                    <>
                                        <CheckCircle size={14} /> Completo
                                    </>
                                ) : quest.verificationType === 'CHECK' ? (
                                     <>
                                        <RefreshCw size={14} /> Verificar Conclusão
                                     </>
                                ) : (
                                    <>
                                        <Circle size={14} /> Reivindicar Recompensa
                                    </>
                                )}
                            </button>
                        ) : (
                            <button 
                                onClick={() => navigate('/login')}
                                className="w-full py-2 text-xs text-gray-600 hover:text-white transition-colors bg-gray-900 rounded border border-gray-800"
                            >
                                Login necessário
                            </button>
                        )}
                    </div>
                </div>
            );
        })}
      </div>

    </div>
  );
};

export default QuestsPage;
