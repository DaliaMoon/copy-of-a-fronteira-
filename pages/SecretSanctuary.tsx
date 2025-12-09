
import React, { useEffect, useState } from 'react';
import { useGame } from '../context/GameContext';
import { useNavigate } from 'react-router-dom';
import { Lock, Unlock, Eye } from 'lucide-react';

const SecretSanctuary: React.FC = () => {
  const { gameState } = useGame();
  const navigate = useNavigate();
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [step, setStep] = useState(0);

  // Requirements to unlock
  const MIN_PAGE_VISITS = 10;
  const HAS_LORE = gameState.unlockedLore.length >= 1;

  useEffect(() => {
    if (gameState.pageVisits >= MIN_PAGE_VISITS && HAS_LORE) {
        setTimeout(() => setIsUnlocked(true), 2000);
    }
  }, [gameState.pageVisits, HAS_LORE]);

  const handleEnter = () => {
    setStep(1);
  };

  if (!isUnlocked) {
      return (
          <div className="min-h-screen flex flex-col items-center justify-center p-4 text-center">
              <Lock size={64} className="text-gray-800 mb-8 animate-pulse" />
              <h1 className="text-3xl font-mono text-gray-800 font-bold uppercase tracking-widest">Sinal Indetectável</h1>
              <p className="text-gray-700 font-mono text-xs mt-4 max-w-md">
                Esta frequência está bloqueada. Continue explorando a Fronteira para sintonizar a realidade oculta.
              </p>
              <div className="mt-8 flex gap-4 text-[10px] font-mono text-gray-600 uppercase">
                  <span className={gameState.pageVisits >= MIN_PAGE_VISITS ? 'text-green-500' : 'text-red-500'}>
                    VIAGEM: {Math.min(gameState.pageVisits, MIN_PAGE_VISITS)}/{MIN_PAGE_VISITS}
                  </span>
                  <span className={HAS_LORE ? 'text-green-500' : 'text-red-500'}>
                    SABEDORIA: {HAS_LORE ? '1/1' : '0/1'}
                  </span>
              </div>
          </div>
      )
  }

  return (
    <div className="min-h-screen pt-24 px-4 flex flex-col items-center relative overflow-hidden">
        {step === 0 ? (
            <div className="max-w-2xl mx-auto text-center animate-dimension-enter relative z-10">
                <div className="inline-block p-4 rounded-full border border-white/20 bg-white/5 mb-8 hover:bg-white/10 cursor-pointer transition-all" onClick={handleEnter}>
                    <Unlock size={48} className="text-white" />
                </div>
                <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-400 to-gray-800 mb-6">
                    SANTUÁRIO OCULTO
                </h1>
                <p className="text-lg text-gray-400 font-light italic">
                    "Você encontrou o silêncio entre os dados."
                </p>
            </div>
        ) : (
            <div className="max-w-4xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center animate-dimension-enter z-10">
                <div className="bg-white/5 border border-white/10 p-8 rounded-2xl backdrop-blur-sm">
                    <h2 className="text-2xl font-bold text-white mb-4">O Código Fonte da Realidade</h2>
                    <p className="text-gray-300 leading-relaxed mb-6">
                        Bem-vindo ao núcleo. Aqui, as regras de tempo e espaço são opcionais. 
                        Este lugar existe apenas para aqueles que olharam além da interface superficial.
                    </p>
                    <div className="p-4 bg-black rounded border border-gray-800 font-mono text-xs text-green-400">
                        {"> SYSTEM_OVERRIDE: SUCCESS"} <br/>
                        {"> WELCOME_ADMIN_GUEST"} <br/>
                        {"> REWARD_UNLOCKED: \"OLHOS DA VERDADE\""}
                    </div>
                </div>
                <div className="flex justify-center">
                    <div className="w-64 h-64 relative">
                        <div className="absolute inset-0 bg-white/10 rounded-full animate-pulse-slow"></div>
                        <div className="absolute inset-4 border border-white/20 rounded-full animate-[spin_10s_linear_infinite]"></div>
                        <div className="absolute inset-0 flex items-center justify-center">
                            <Eye size={64} className="text-white opacity-80" />
                        </div>
                    </div>
                </div>
            </div>
        )}
        
        {/* Background Particles */}
        <div className="absolute inset-0 z-0">
             <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white rounded-full animate-float"></div>
             <div className="absolute bottom-1/3 right-1/4 w-3 h-3 bg-white/50 rounded-full animate-pulse"></div>
        </div>
    </div>
  );
};

export default SecretSanctuary;
