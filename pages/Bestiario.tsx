
import React, { useState } from 'react';
import { CHARACTERS } from '../constants';
import { Sparkles, Star, Shield, Zap, X, Quote, MapPin } from 'lucide-react';
import { Rarity, Character } from '../types';

const Bestiario: React.FC = () => {
  const [selectedChar, setSelectedChar] = useState<Character | null>(null);
  
  const getRarityConfig = (rarity: Rarity) => {
    switch (rarity) {
      case 'LENDÁRIO':
        return {
          bg: 'bg-amber-900/20',
          border: 'border-amber-500',
          text: 'text-amber-400',
          badge: 'bg-amber-500 text-black',
          glow: 'shadow-[0_0_30px_rgba(245,158,11,0.2)]',
          hoverEffect: 'hover:shadow-[0_0_50px_rgba(245,158,11,0.6)] hover:border-amber-400',
          icon: <Sparkles size={12} fill="currentColor" />
        };
      case 'ÉPICO':
        return {
          bg: 'bg-purple-900/20',
          border: 'border-purple-500',
          text: 'text-purple-400',
          badge: 'bg-purple-600 text-white',
          glow: 'shadow-[0_0_20px_rgba(147,51,234,0.15)]',
          hoverEffect: 'hover:shadow-[0_0_40px_rgba(147,51,234,0.5)] hover:border-purple-400',
          icon: <Star size={12} fill="currentColor" />
        };
      case 'RARO':
        return {
          bg: 'bg-blue-900/20',
          border: 'border-blue-500',
          text: 'text-blue-400',
          badge: 'bg-blue-600 text-white',
          glow: 'shadow-[0_0_15px_rgba(59,130,246,0.1)]',
          hoverEffect: 'hover:shadow-[0_0_30px_rgba(59,130,246,0.4)] hover:border-blue-400',
          icon: <Shield size={12} />
        };
      default:
        return {
          bg: 'bg-gray-900/20',
          border: 'border-gray-600',
          text: 'text-gray-400',
          badge: 'bg-gray-600 text-gray-200',
          glow: '',
          hoverEffect: 'hover:shadow-[0_0_20px_rgba(156,163,175,0.3)] hover:border-gray-400',
          icon: <Zap size={12} />
        };
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 max-w-7xl mx-auto relative">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Bestiário Vivo</h1>
        <p className="text-gray-400 font-mono">Conheça os viajantes, tecraturas e entidades que habitam a Fronteira.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {CHARACTERS.map((char) => {
          const config = getRarityConfig(char.rarity);
          
          return (
            <div 
                key={char.id} 
                onClick={() => setSelectedChar(char)}
                className={`group relative bg-black border ${config.border} rounded-xl overflow-hidden transition-all duration-500 hover:-translate-y-2 ${config.glow} ${config.hoverEffect} cursor-pointer`}
            >
                {/* Rarity Badge */}
                <div className="absolute top-4 right-4 z-20">
                    <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${config.badge} shadow-lg`}>
                        {config.icon} {char.rarity}
                    </span>
                </div>

                {/* Image Banner Effect */}
                <div className="h-32 relative overflow-hidden">
                    <div className={`absolute inset-0 bg-gradient-to-b from-transparent to-black z-10 opacity-90`}></div>
                    {/* Simulated Abstract Background based on color */}
                    <div className={`absolute inset-0 ${config.bg} opacity-50 transition-opacity duration-500 group-hover:opacity-70`}></div>
                    <div className={`absolute -right-10 -top-10 w-40 h-40 ${config.bg} rounded-full blur-3xl opacity-40 group-hover:opacity-70 transition-all duration-500 group-hover:scale-125`}></div>
                </div>
                
                {/* Content */}
                <div className="px-6 pb-8 relative -mt-12 z-20">
                    <div className={`w-24 h-24 rounded-full border-2 ${config.border} bg-black p-1 overflow-hidden mb-4 shadow-xl group-hover:scale-105 transition-transform duration-500`}>
                        <img src={char.avatarUrl} alt={char.name} className="w-full h-full object-cover rounded-full" />
                    </div>
                    
                    <h3 className={`text-2xl font-bold ${char.color} mb-1 font-sans`}>{char.name}</h3>
                    <p className="text-xs uppercase tracking-widest text-gray-500 mb-6 font-mono">{char.title}</p>
                    
                    <p className="text-gray-300 text-sm leading-relaxed mb-6 font-light line-clamp-3">
                        {char.description}
                    </p>

                    <div className={`p-4 bg-white/5 rounded-lg border-l-2 ${config.border} border-opacity-50 italic text-gray-400 text-xs font-mono group-hover:bg-white/10 transition-colors`}>
                        "{char.quote}"
                    </div>
                </div>
            </div>
          );
        })}
      </div>

      {/* --- DETAIL MODAL --- */}
      {selectedChar && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/90 backdrop-blur-md animate-dimension-enter"
            onClick={() => setSelectedChar(null)}
          ></div>

          {/* Modal Container */}
          <div className={`relative w-full max-w-5xl bg-frontier-black border ${getRarityConfig(selectedChar.rarity).border} rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[90vh] md:max-h-[800px] animate-dimension-enter`}>
            
            {/* Close Button */}
            <button 
              onClick={() => setSelectedChar(null)}
              className="absolute top-4 right-4 z-50 p-2 bg-black/50 hover:bg-white/10 rounded-full text-white transition-colors border border-white/10"
            >
              <X size={24} />
            </button>

            {/* Left Side: Visuals */}
            <div className="w-full md:w-2/5 h-64 md:h-auto relative overflow-hidden bg-black">
              <div className={`absolute inset-0 opacity-30 ${getRarityConfig(selectedChar.rarity).bg}`}></div>
              <img 
                src={selectedChar.avatarUrl} 
                alt={selectedChar.name} 
                className="absolute inset-0 w-full h-full object-cover opacity-80 mix-blend-lighten"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
              
              {/* Floating Rarity Badge */}
              <div className="absolute bottom-6 left-6">
                 <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-sm text-xs font-bold uppercase tracking-[0.2em] ${getRarityConfig(selectedChar.rarity).badge} shadow-lg`}>
                    {getRarityConfig(selectedChar.rarity).icon} {selectedChar.rarity}
                </span>
              </div>
            </div>

            {/* Right Side: Info */}
            <div className="w-full md:w-3/5 p-8 md:p-12 overflow-y-auto bg-gradient-to-br from-black to-gray-900">
               {/* Header Info */}
               <div className="mb-8">
                 <div className="flex items-center gap-2 text-gray-500 font-mono text-xs uppercase tracking-widest mb-2">
                    <MapPin size={12} />
                    <span>Zona: {selectedChar.zone}</span>
                    <span className="mx-2">|</span>
                    <span>ID: #{selectedChar.id.toUpperCase()}</span>
                 </div>
                 <h2 className={`text-4xl md:text-5xl font-bold mb-2 ${selectedChar.color}`}>
                    {selectedChar.name}
                 </h2>
                 <p className="text-xl text-gray-400 font-light font-mono">{selectedChar.title}</p>
               </div>

               {/* Quote */}
               <div className={`relative p-6 mb-8 bg-white/5 border-l-4 ${getRarityConfig(selectedChar.rarity).border} rounded-r-lg`}>
                  <Quote className={`absolute top-4 left-4 w-6 h-6 opacity-20 ${selectedChar.color}`} />
                  <p className="text-lg text-gray-300 italic font-serif leading-relaxed pl-6 relative z-10">
                    "{selectedChar.quote}"
                  </p>
               </div>

               {/* Description */}
               <div className="space-y-6">
                 <div>
                    <h3 className={`text-sm font-bold font-mono uppercase tracking-widest mb-3 ${selectedChar.color}`}>
                        Arquivo de Dados
                    </h3>
                    <p className="text-gray-300 leading-7 text-sm md:text-base">
                        {selectedChar.description}
                    </p>
                    <p className="text-gray-300 leading-7 text-sm md:text-base mt-4">
                        [DADOS ADICIONAIS]: Esta entidade possui uma ressonância única dentro da Fronteira. 
                        Sua presença estabiliza as flutuações entre o código lógico e o fluxo etéreo. 
                        Interagir com {selectedChar.name.split(' ')[0]} frequentemente resulta em 
                        insights inesperados sobre a natureza da realidade simulada.
                    </p>
                 </div>
                 
                 {/* Decorative Stats */}
                 <div className="pt-6 border-t border-white/10">
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <span className="text-[10px] text-gray-500 uppercase tracking-wider block mb-1">Frequência</span>
                            <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
                                <div className={`h-full ${selectedChar.color.replace('text', 'bg')} w-[85%]`}></div>
                            </div>
                        </div>
                        <div>
                            <span className="text-[10px] text-gray-500 uppercase tracking-wider block mb-1">Influência</span>
                            <div className="h-1 bg-gray-800 rounded-full overflow-hidden">
                                <div className={`h-full ${selectedChar.color.replace('text', 'bg')} w-[92%]`}></div>
                            </div>
                        </div>
                    </div>
                 </div>
               </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Bestiario;
