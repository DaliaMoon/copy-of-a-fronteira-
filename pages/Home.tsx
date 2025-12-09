
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CHARACTERS, LORE_INTRO, GAME_ITEMS } from '../constants';
import { Cpu, Feather, Moon, ArrowRight, Backpack, Diamond, X } from 'lucide-react';
import { useGame } from '../context/GameContext'; // NEW

const Home: React.FC = () => {
  const { timePhase, gameState, toggleItem } = useGame();
  const [isInventoryOpen, setIsInventoryOpen] = useState(false);

  return (
    <div className="relative">
      
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex flex-col justify-center items-center text-center px-4 overflow-hidden">
        {/* Background Animation */}
        <div className="absolute inset-0 z-0">
           <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[100px] animate-pulse-slow ${
               timePhase.id === 'SOLAR' ? 'bg-cyan-500/10' :
               timePhase.id === 'AURORA' ? 'bg-rose-500/10' :
               timePhase.id === 'SOMBRAS' ? 'bg-violet-900/20' :
               'bg-white/5'
           }`}></div>
        </div>

        <div className="relative z-10 max-w-3xl mx-auto space-y-8">
            <div className="inline-block px-4 py-1 rounded-full border border-white/10 bg-black/20 text-gray-400 text-xs font-mono tracking-[0.2em] mb-4 uppercase">
                Fase Temporal: {timePhase.name}
            </div>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white drop-shadow-2xl">
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-magic-green via-white to-tech-cyan">A FRONTEIRA</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-400 font-light leading-relaxed max-w-2xl mx-auto">
              {LORE_INTRO.subtitle}
              <br/>
              <span className="text-sm opacity-60 mt-4 block">{LORE_INTRO.text}</span>
            </p>

            <div className="flex flex-col sm:flex-row justify-center gap-4 mt-8">
                <Link to="/bestiario" className="px-8 py-3 rounded-full bg-white text-black font-semibold hover:bg-gray-200 transition-colors">
                    Conhecer os Guias
                </Link>
                <button 
                  onClick={() => setIsInventoryOpen(true)}
                  className="px-8 py-3 rounded-full border border-white/20 hover:bg-white/5 transition-colors text-white flex items-center justify-center gap-2"
                >
                    <Backpack size={18} /> Inventário ({gameState.inventory.length})
                </button>
            </div>
        </div>
      </section>

      {/* INVENTORY MODAL */}
      {isInventoryOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md" onClick={() => setIsInventoryOpen(false)}>
              <div className="bg-gray-900 border border-gray-700 p-6 rounded-xl max-w-lg w-full" onClick={e => e.stopPropagation()}>
                  <div className="flex justify-between items-center mb-6">
                      <h2 className="text-xl font-bold font-mono text-white flex items-center gap-2">
                          <Backpack size={20} /> INVENTÁRIO DIGITAL
                      </h2>
                      <button title="Fechar inventário" onClick={() => setIsInventoryOpen(false)}><X className="text-gray-500 hover:text-white" /></button>
                  </div>
                  
                  {gameState.inventory.length === 0 ? (
                      <p className="text-gray-500 text-center py-8 font-mono text-sm italic">
                          Seu inventário está vazio. Explore o site para encontrar itens.
                      </p>
                  ) : (
                      <div className="grid grid-cols-1 gap-4">
                          {gameState.inventory.map(itemId => {
                              const item = GAME_ITEMS.find(i => i.id === itemId);
                              if (!item) return null;
                              const isActive = gameState.activeItem === itemId;
                              return (
                                  <div key={itemId} className={`p-4 border rounded-lg flex items-center gap-4 transition-all ${
                                      isActive ? 'bg-white/10 border-magic-green' : 'bg-black border-gray-800'
                                  }`}>
                                      <div className="p-3 bg-gray-800 rounded-full">
                                          <Diamond size={20} className={isActive ? 'text-magic-green' : 'text-gray-400'} />
                                      </div>
                                      <div className="flex-1">
                                          <h3 className="text-white font-bold text-sm">{item.name}</h3>
                                          <p className="text-xs text-gray-400">{item.description}</p>
                                      </div>
                                      <button 
                                        onClick={() => toggleItem(itemId)}
                                        className={`px-3 py-1 text-[10px] font-bold uppercase rounded border ${
                                            isActive 
                                            ? 'bg-magic-green text-black border-magic-green' 
                                            : 'bg-transparent text-gray-500 border-gray-700 hover:text-white'
                                        }`}
                                      >
                                          {isActive ? 'Ativado' : 'Usar'}
                                      </button>
                                  </div>
                              );
                          })}
                      </div>
                  )}
              </div>
          </div>
      )}

      {/* Zone Navigator */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <h2 className="text-center text-2xl font-bold mb-16 text-white tracking-widest uppercase">
            Escolha sua Sintonização
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Caelum / Tech */}
            <Link to="/tecnoarquivo" className="group relative p-8 rounded-2xl bg-gray-900/50 border border-gray-800 hover:border-tech-cyan/50 transition-all duration-500 overflow-hidden">
                <div className="absolute inset-0 bg-tech-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <Cpu className="text-tech-cyan w-12 h-12 mb-6 group-hover:scale-110 transition-transform duration-500" />
                <h3 className="text-2xl font-bold text-white mb-2">TecnoArquivo</h3>
                <p className="text-gray-400 text-sm mb-6">Região de Caelum.exe. Onde a lógica estrutura o caos e os dados fluem como rios.</p>
                <span className="text-tech-cyan text-xs font-mono flex items-center gap-2">
                    INICIAR PROTOCOLO <ArrowRight size={12} />
                </span>
            </Link>

            {/* Lethe / Magic */}
            <Link to="/vale-sopro" className="group relative p-8 rounded-2xl bg-gray-900/50 border border-gray-800 hover:border-magic-green/50 transition-all duration-500 overflow-hidden">
                <div className="absolute inset-0 bg-magic-green/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <Feather className="text-magic-green w-12 h-12 mb-6 group-hover:scale-110 transition-transform duration-500" />
                <h3 className="text-2xl font-bold text-white mb-2">Vale do Sopro</h3>
                <p className="text-gray-400 text-sm mb-6">Região de Lethe Verdant. Onde memórias brotam e a intuição é a bússola.</p>
                <span className="text-magic-green text-xs font-mono flex items-center gap-2">
                    SEGUIR A TRILHA <ArrowRight size={12} />
                </span>
            </Link>

            {/* Noctivagus / Mystery */}
            <Link to="/crepusculo" className="group relative p-8 rounded-2xl bg-gray-900/50 border border-gray-800 hover:border-mystery-violet/50 transition-all duration-500 overflow-hidden">
                <div className="absolute inset-0 bg-mystery-violet/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <Moon className="text-mystery-violet w-12 h-12 mb-6 group-hover:scale-110 transition-transform duration-500" />
                <h3 className="text-2xl font-bold text-white mb-2">Intervalo Crepuscular</h3>
                <p className="text-gray-400 text-sm mb-6">Região de Noctivagus. Histórias ocultas e reflexões nas sombras.</p>
                <span className="text-mystery-violet text-xs font-mono flex items-center gap-2">
                    ENTRAR NA NÉVOA <ArrowRight size={12} />
                </span>
            </Link>
        </div>
      </section>

      {/* Characters Strip */}
      <section className="py-20 border-t border-white/5 bg-black/50 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4">
             <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-70">
                {CHARACTERS.map(char => (
                    <div key={char.id} className="text-center group cursor-default">
                        <div className={`w-16 h-16 rounded-full border-2 border-transparent ${char.color.replace('text', 'group-hover:border')} transition-colors mx-auto mb-3 overflow-hidden`}>
                            <img src={char.avatarUrl} alt={char.name} className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <span className="text-xs font-mono text-gray-500 group-hover:text-white transition-colors">{char.name}</span>
                    </div>
                ))}
             </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
