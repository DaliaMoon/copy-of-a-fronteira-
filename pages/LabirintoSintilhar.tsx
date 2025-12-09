import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { RPG_OPTIONS } from '../constants';
import { UserCharacter, Archetype, Origin, Affiliation } from '../types';
import { Cpu, Feather, Eye, Ghost, RefreshCw, Save, Dices, Lock, LogIn, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const LabirintoSintilhar: React.FC = () => {
  const { isAuthenticated, user } = useAuth();
  const navigate = useNavigate();

  // --- STATE ---
  const [activeTab, setActiveTab] = useState<'create' | 'roster'>('create');
  const [savedCharacters, setSavedCharacters] = useState<UserCharacter[]>([]);
  
  // Form State
  const [name, setName] = useState('');
  const [archetype, setArchetype] = useState<Archetype>('Tecnomante');
  const [origin, setOrigin] = useState<Origin>('Mundo Real');
  const [affiliation, setAffiliation] = useState<Affiliation>('Ordem do Equilíbrio');
  const [stats, setStats] = useState({ logic: 50, intuition: 50, empathy: 50 });
  const [bio, setBio] = useState('');
  const [isStabilizing, setIsStabilizing] = useState(false);
  const [nameError, setNameError] = useState(false);

  // Derived Data
  const currentArchetypeData = RPG_OPTIONS.archetypes.find(a => a.id === archetype);
  
  // Filter options based on Archetype compatibility
  const availableOrigins = RPG_OPTIONS.origins.filter(o => 
    currentArchetypeData?.compatibleOrigins?.includes(o.id)
  );
  
  // Auto-select valid origin if current becomes invalid due to filtering
  useEffect(() => {
    if (currentArchetypeData?.compatibleOrigins && !currentArchetypeData.compatibleOrigins.includes(origin)) {
        setOrigin(currentArchetypeData.compatibleOrigins[0] as Origin);
    }
  }, [archetype, currentArchetypeData, origin]);
  
  const availableAffiliations = RPG_OPTIONS.affiliations.filter(a => 
    currentArchetypeData?.compatibleAffiliations?.includes(a.id)
  );

  // Auto-select valid affiliation if current becomes invalid
  useEffect(() => {
    if (currentArchetypeData?.compatibleAffiliations && !currentArchetypeData.compatibleAffiliations.includes(affiliation)) {
        setAffiliation(currentArchetypeData.compatibleAffiliations[0] as Affiliation);
    }
  }, [archetype, currentArchetypeData, affiliation]);

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('frontier_characters');
    if (saved) {
      setSavedCharacters(JSON.parse(saved));
      if (JSON.parse(saved).length > 0) setActiveTab('roster');
    }
  }, []);

  // --- HANDLERS ---
  
  const handleArchetypeChange = (newArchetypeId: Archetype) => {
    setArchetype(newArchetypeId);
  };

  const handleRandomize = () => {
    setNameError(false);
    const randomArchetypeObj = RPG_OPTIONS.archetypes[Math.floor(Math.random() * RPG_OPTIONS.archetypes.length)];
    const randomArchetype = randomArchetypeObj.id as Archetype;
    const compatibleOrigins = randomArchetypeObj.compatibleOrigins || [];
    const randomOrigin = compatibleOrigins[Math.floor(Math.random() * compatibleOrigins.length)] as Origin;
    const compatibleAffiliations = randomArchetypeObj.compatibleAffiliations || [];
    const randomAffiliation = compatibleAffiliations[Math.floor(Math.random() * compatibleAffiliations.length)] as Affiliation;
    const randomStats = {
        logic: Math.floor(Math.random() * 80) + 10,
        intuition: Math.floor(Math.random() * 80) + 10,
        empathy: Math.floor(Math.random() * 80) + 10,
    };
    const prefixes = ['Neo', 'Cyber', 'Void', 'Lum', 'Kry', 'Xen', 'Data', 'Spirit'];
    const suffixes = ['mancer', 'runner', 'soul', 'flux', 'wisp', 'node', 'shifter'];
    const randomName = prefixes[Math.floor(Math.random() * prefixes.length)] + suffixes[Math.floor(Math.random() * suffixes.length)];

    setName(randomName);
    setArchetype(randomArchetype);
    setOrigin(randomOrigin);
    setAffiliation(randomAffiliation);
    setStats(randomStats);
    setBio('Sintonização aleatória detectada pelo sistema...');
  };

  const handleSave = () => {
    if (!name.trim()) {
        setNameError(true);
        return;
    }
    
    setIsStabilizing(true);

    setTimeout(() => {
      const newChar: UserCharacter = {
        id: Date.now().toString(),
        name,
        archetype,
        origin,
        affiliation,
        stats,
        bio,
        createdAt: new Date().toLocaleDateString()
      };

      const updatedList = [newChar, ...savedCharacters];
      setSavedCharacters(updatedList);
      localStorage.setItem('frontier_characters', JSON.stringify(updatedList));
      setIsStabilizing(false);
      setActiveTab('roster');
      setName('');
      setBio('');
    }, 1500);
  };

  const renderIcon = (iconName: string, className: string) => {
    switch (iconName) {
      case 'Cpu': return <Cpu className={className} />;
      case 'Feather': return <Feather className={className} />;
      case 'Eye': return <Eye className={className} />;
      case 'Ghost': return <Ghost className={className} />;
      default: return <User className={className} />;
    }
  };

  // --- ACCESS CONTROL CHECK ---
  if (!isAuthenticated) {
      return (
          <div className="min-h-screen pt-32 px-4 flex justify-center">
              <div className="max-w-lg w-full text-center space-y-8">
                  <div className="inline-block p-6 bg-black border border-gray-800 rounded-full relative">
                      <div className="absolute inset-0 bg-red-500/10 rounded-full animate-pulse"></div>
                      <Lock size={48} className="text-gray-500 relative z-10" />
                  </div>
                  
                  <div>
                    <h1 className="text-3xl font-bold text-white font-mono mb-2">ACESSO RESTRITO</h1>
                    <p className="text-gray-400 font-mono text-sm">
                        O Labirinto de Sintilhar exige uma assinatura espiritual verificada.
                        <br/>Por favor, estabeleça sua conexão com a Fronteira.
                    </p>
                  </div>

                  <button 
                    onClick={() => navigate('/login', { state: { from: location } })}
                    className="inline-flex items-center gap-2 px-8 py-3 bg-magic-green text-black font-bold font-mono uppercase tracking-widest rounded-sm hover:bg-white transition-colors"
                  >
                    <LogIn size={18} /> Iniciar Protocolo de Login
                  </button>
              </div>
          </div>
      )
  }

  return (
    <div className="min-h-screen pt-24 pb-20 px-4 max-w-7xl mx-auto">
      
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-magic-green to-tech-cyan mb-4 drop-shadow-[0_0_10px_rgba(16,185,129,0.5)] font-mono tracking-tighter">
          TERMINAL // SINTILHAR
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto font-mono text-sm">
          {"> BEM-VINDO, VIAJANTE "}{user?.username.toUpperCase()} <br/>
          {"> SISTEMA PRONTO PARA CRIAÇÃO DE AVATAR."}
        </p>
      </div>

      {/* Tabs */}
      <div className="flex justify-center gap-6 mb-12">
        <button
          onClick={() => setActiveTab('create')}
          className={`pb-2 px-4 text-sm font-mono tracking-wider transition-all ${
            activeTab === 'create' 
              ? 'text-magic-green border-b-2 border-magic-green drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]' 
              : 'text-gray-600 hover:text-gray-400'
          }`}
        >
          [ CONFIGURAR_AVATAR ]
        </button>
        <button
          onClick={() => setActiveTab('roster')}
          className={`pb-2 px-4 text-sm font-mono tracking-wider transition-all ${
            activeTab === 'roster' 
              ? 'text-magic-green border-b-2 border-magic-green drop-shadow-[0_0_8px_rgba(16,185,129,0.8)]' 
              : 'text-gray-600 hover:text-gray-400'
          }`}
        >
          [ BANCO_DE_DADOS :: {savedCharacters.length} ]
        </button>
      </div>

      {/* --- CREATE MODE --- */}
      {activeTab === 'create' && (
        <div className="max-w-4xl mx-auto bg-black border border-magic-green/30 rounded-lg shadow-[0_0_50px_rgba(16,185,129,0.05)] overflow-hidden relative">
          
          {/* Top Bar Decoration */}
          <div className="h-1 w-full bg-gradient-to-r from-transparent via-magic-green to-transparent opacity-50"></div>

          <div className="p-8 grid grid-cols-1 md:grid-cols-12 gap-8">
            
            {/* Left Column: Input Form */}
            <div className="md:col-span-7 space-y-6">
                
                {/* Name Input */}
                <div className="space-y-2">
                    <div className="flex justify-between items-end">
                        <label className={`text-xs font-mono tracking-widest uppercase ${nameError ? 'text-red-500' : 'text-magic-green'}`}>Identificação (ID)</label>
                        {nameError && <span className="text-[10px] text-red-500 font-mono animate-pulse">! CAMPO OBRIGATÓRIO</span>}
                    </div>
                    <input 
                        type="text" 
                        value={name}
                        onChange={e => {
                            setName(e.target.value);
                            if (e.target.value.trim()) setNameError(false);
                        }}
                        placeholder="Insira seu nome..."
                        className={`w-full bg-gray-900/50 border font-mono p-3 rounded-sm focus:outline-none transition-all placeholder:text-gray-700
                            ${nameError 
                                ? 'border-red-500/80 shadow-[0_0_10px_rgba(239,68,68,0.2)] animate-[pulse_0.5s_ease-in-out]' 
                                : 'border-gray-800 focus:border-magic-green text-white'
                            }`}
                    />
                </div>

                {/* Archetype Selector */}
                <div className="space-y-2">
                    <label className="text-xs font-mono text-magic-green tracking-widest uppercase">Classe / Arquétipo</label>
                    <div className="grid grid-cols-2 gap-2">
                         {RPG_OPTIONS.archetypes.map((arch) => (
                             <button
                                key={arch.id}
                                onClick={() => handleArchetypeChange(arch.id as Archetype)}
                                className={`p-2 border rounded-sm text-left transition-all ${
                                    archetype === arch.id
                                    ? 'bg-magic-green/10 border-magic-green text-white'
                                    : 'bg-black border-gray-800 text-gray-500 hover:border-gray-600'
                                }`}
                             >
                                <div className="text-xs font-bold font-mono mb-1">{arch.id}</div>
                             </button>
                         ))}
                    </div>
                    <p className="text-[10px] text-gray-400 font-mono h-8">
                        {'>'} {currentArchetypeData?.desc}
                    </p>
                </div>

                {/* Origin & Affiliation (Filtered) */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                         <label className="text-xs font-mono text-magic-green tracking-widest uppercase">Origem</label>
                         <select 
                            title="Selecione a origem"
                            value={origin}
                            onChange={(e) => setOrigin(e.target.value as Origin)}
                            className="w-full bg-gray-900 border border-gray-800 text-gray-300 text-xs font-mono p-2 rounded-sm focus:border-magic-green outline-none"
                        >
                            {availableOrigins.map(o => (
                                <option key={o.id} value={o.id}>{o.id}</option>
                            ))}
                        </select>
                    </div>
                    <div className="space-y-2">
                         <label className="text-xs font-mono text-magic-green tracking-widest uppercase">Afiliação</label>
                         <select 
                            title="Selecione a afiliação"
                            value={affiliation}
                            onChange={(e) => setAffiliation(e.target.value as Affiliation)}
                            className="w-full bg-gray-900 border border-gray-800 text-gray-300 text-xs font-mono p-2 rounded-sm focus:border-magic-green outline-none"
                        >
                            {availableAffiliations.map(a => (
                                <option key={a.id} value={a.id}>{a.id}</option>
                            ))}
                        </select>
                    </div>
                </div>

                 {/* Stats Boxed Display */}
                 <div className="space-y-2 pt-2 border-t border-gray-800">
                    <label className="text-xs font-mono text-magic-green tracking-widest uppercase">Parâmetros de Sincronia</label>
                    <div className="grid grid-cols-3 gap-4">
                        {/* Logic */}
                        <div className="bg-black border border-gray-800 p-2 text-center rounded-sm">
                             <div className="text-tech-cyan text-xl font-mono font-bold">{stats.logic}</div>
                             <div className="text-[9px] text-gray-500 uppercase tracking-widest mb-2">Lógica</div>
                             <input 
                                type="range" min="10" max="99" 
                                value={stats.logic}
                                onChange={(e) => setStats({...stats, logic: parseInt(e.target.value)})}
                                className="w-full h-1 bg-gray-800 rounded-none appearance-none cursor-pointer accent-tech-cyan"
                             />
                        </div>
                        {/* Intuition */}
                        <div className="bg-black border border-gray-800 p-2 text-center rounded-sm">
                             <div className="text-magic-green text-xl font-mono font-bold">{stats.intuition}</div>
                             <div className="text-[9px] text-gray-500 uppercase tracking-widest mb-2">Intuição</div>
                             <input 
                                type="range" min="10" max="99" 
                                value={stats.intuition}
                                onChange={(e) => setStats({...stats, intuition: parseInt(e.target.value)})}
                                className="w-full h-1 bg-gray-800 rounded-none appearance-none cursor-pointer accent-magic-green"
                             />
                        </div>
                        {/* Empathy */}
                        <div className="bg-black border border-gray-800 p-2 text-center rounded-sm">
                             <div className="text-mystery-violet text-xl font-mono font-bold">{stats.empathy}</div>
                             <div className="text-[9px] text-gray-500 uppercase tracking-widest mb-2">Caos</div>
                             <input 
                                type="range" min="10" max="99" 
                                value={stats.empathy}
                                onChange={(e) => setStats({...stats, empathy: parseInt(e.target.value)})}
                                className="w-full h-1 bg-gray-800 rounded-none appearance-none cursor-pointer accent-mystery-violet"
                             />
                        </div>
                    </div>
                 </div>

                 {/* Bio */}
                <div className="space-y-2">
                    <label className="text-xs font-mono text-magic-green tracking-widest uppercase">História Breve</label>
                    <textarea
                        value={bio}
                        onChange={e => setBio(e.target.value)}
                        placeholder="Como você chegou à fronteira?"
                        className="w-full bg-gray-900/50 border border-gray-800 focus:border-magic-green text-white font-mono p-3 rounded-sm focus:outline-none text-xs h-20 resize-none placeholder:text-gray-700"
                    />
                </div>

                <div className="flex gap-4">
                    <button
                        onClick={handleRandomize}
                        className="px-4 py-3 border border-gray-700 hover:border-white text-gray-400 hover:text-white rounded-sm transition-colors flex items-center justify-center gap-2"
                        title="Gerar Aleatório"
                    >
                        <Dices size={18} />
                        <span className="text-xs font-mono hidden sm:inline">Gerar Aleatório</span>
                    </button>

                    <button
                        onClick={handleSave}
                        disabled={isStabilizing}
                        className={`flex-1 py-3 font-mono font-bold text-sm tracking-widest flex items-center justify-center gap-2 transition-all rounded-sm ${
                            isStabilizing 
                            ? 'bg-gray-800 text-gray-600 cursor-not-allowed border border-gray-700' 
                            : 'bg-magic-green/10 text-magic-green border border-magic-green hover:bg-magic-green hover:text-black shadow-[0_0_15px_rgba(16,185,129,0.2)]'
                        }`}
                    >
                        {isStabilizing ? (
                            <>
                            <RefreshCw className="animate-spin" size={16} /> PROCESSANDO...
                            </>
                        ) : (
                            <>
                            <Save size={16} /> SALVAR NO GRIMÓRIO
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Right Column: Visual Preview */}
            <div className="md:col-span-5 border-l border-gray-800 pl-8 hidden md:block">
                <div className="sticky top-8 text-center">
                    <div className="mb-6 relative inline-block group">
                        <div className={`absolute -inset-4 bg-gradient-to-t ${currentArchetypeData?.border.replace('border-', 'from-')} to-transparent opacity-20 blur-xl group-hover:opacity-40 transition-opacity`}></div>
                        <div className={`w-40 h-40 mx-auto bg-black border-2 ${currentArchetypeData?.border} rounded-sm flex items-center justify-center relative z-10`}>
                            {renderIcon(currentArchetypeData?.icon || 'User', `w-16 h-16 ${currentArchetypeData?.color}`)}
                        </div>
                         {/* Scanlines overlay */}
                         <div className="absolute inset-0 bg-[url('https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExMzM0NDQ0Nzg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4ODg4/xT9IgN8YKRy0F8tUww/giphy.gif')] opacity-5 pointer-events-none mix-blend-overlay"></div>
                    </div>

                    <h2 className={`text-2xl font-mono font-bold mb-1 uppercase tracking-tighter ${!name ? 'text-gray-700' : 'text-white'}`}>
                        {name || 'DESCONHECIDO'}
                    </h2>
                    <p className={`text-xs font-mono ${currentArchetypeData?.color} mb-8 tracking-widest`}>
                        // {archetype}
                    </p>

                    <div className="space-y-4 text-left">
                        <div className="border-b border-gray-800 pb-2">
                             <span className="text-[10px] text-gray-500 font-mono uppercase block mb-1">Origem Dimensional</span>
                             <span className="text-sm text-gray-300 font-mono">{origin}</span>
                        </div>
                        <div className="border-b border-gray-800 pb-2">
                             <span className="text-[10px] text-gray-500 font-mono uppercase block mb-1">Afiliação</span>
                             <span className="text-sm text-gray-300 font-mono">{affiliation}</span>
                        </div>
                    </div>

                    <div className="mt-8 pt-8 border-t border-gray-800">
                        <div className="text-[10px] text-gray-600 font-mono uppercase tracking-[0.2em] mb-2">STATUS DE SINCRONIA</div>
                        <div className="w-full bg-gray-900 h-1 mb-1">
                            <div className={`h-full ${currentArchetypeData?.color.replace('text', 'bg')} animate-pulse`} style={{ width: '87%' }} aria-label="Barra de progresso"></div>
                        </div>
                        <div className="flex justify-between text-[9px] text-gray-600 font-mono">
                            <span>ONLINE</span>
                            <span>PING: 14ms</span>
                        </div>
                    </div>
                </div>
            </div>

          </div>
        </div>
      )}

      {/* --- ROSTER MODE --- */}
      {activeTab === 'roster' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedCharacters.length === 0 ? (
            <div className="col-span-full text-center py-20 bg-black/20 rounded-lg border border-dashed border-gray-800">
              <Ghost className="w-12 h-12 text-gray-700 mx-auto mb-4" />
              <p className="text-gray-500 font-mono text-sm">Nenhum sinal detectado na rede.</p>
              <button onClick={() => setActiveTab('create')} className="mt-4 text-magic-green hover:underline font-mono text-xs uppercase tracking-widest">
                {"> Iniciar Transmissão"}
              </button>
            </div>
          ) : (
            savedCharacters.map((char) => {
                const charArch = RPG_OPTIONS.archetypes.find(a => a.id === char.archetype);
                return (
                <div key={char.id} className="bg-black border border-gray-800 p-6 hover:border-magic-green/50 transition-colors group relative overflow-hidden">
                    <div className={`absolute top-0 left-0 w-1 h-full ${charArch?.color.replace('text', 'bg')} opacity-50`}></div>
                    <div className="flex justify-between items-start mb-4 pl-4">
                    <div className="flex items-center gap-3">
                        <div className={`p-2 bg-gray-900 border border-gray-800 ${charArch?.color}`}>
                            {renderIcon(charArch?.icon || 'User', 'w-4 h-4')}
                        </div>
                        <div>
                        <h3 className="font-bold text-white font-mono group-hover:text-magic-green transition-colors">{char.name}</h3>
                        <p className="text-[10px] text-gray-500 font-mono uppercase">{char.archetype}</p>
                        </div>
                    </div>
                    </div>
                    <div className="pl-4 space-y-1 text-xs text-gray-400 font-mono">
                        <p><span className="text-gray-600">ORIGEM:</span> {char.origin}</p>
                        <p><span className="text-gray-600">ORDEM:</span> {char.affiliation}</p>
                    </div>
                    {char.bio && (
                        <p className="pl-4 mt-4 text-[10px] text-gray-600 italic border-t border-gray-900 pt-3 line-clamp-2 font-mono">
                            "{char.bio}"
                        </p>
                    )}
                </div>
            )})
          )}
        </div>
      )}

    </div>
  );
};

export default LabirintoSintilhar;
