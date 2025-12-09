import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { UserCharacter, Achievement, UserActivity } from '../types';
import { RPG_OPTIONS } from '../constants';
import { useNavigate, Link } from 'react-router-dom';
import { 
  User as UserIcon, Shield, Zap, Award, 
  TrendingUp, Clock, FileText, MessageSquare, 
  Cpu, Layout, Edit, LogOut 
} from 'lucide-react';

const ProfilePage: React.FC = () => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [characters, setCharacters] = useState<UserCharacter[]>([]);
  const [activeTab, setActiveTab] = useState<'overview' | 'activity' | 'badges'>('overview');

  // Load characters
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    const saved = localStorage.getItem('frontier_characters');
    if (saved) {
      setCharacters(JSON.parse(saved));
    }
  }, [isAuthenticated, navigate]);

  // Mock Data for Profile
  const mainCharacter = characters.length > 0 ? characters[0] : null;
  const mainCharArchetype = mainCharacter ? RPG_OPTIONS.archetypes.find(a => a.id === mainCharacter.archetype) : null;

  const mockAchievements: Achievement[] = [
    { id: '1', title: 'Primeira Sintonização', description: 'Criou sua conta na Fronteira.', icon: 'Zap', unlocked: true, date: '12 Out' },
    { id: '2', title: 'Viajante do Código', description: 'Visitou o TecnoArquivo 10 vezes.', icon: 'Cpu', unlocked: true, date: '14 Out' },
    { id: '3', title: 'Mestre dos Sussurros', description: 'Interagiu com o Oráculo Ekô.', icon: 'MessageSquare', unlocked: false },
    { id: '4', title: 'Guardião do Equilíbrio', description: 'Criou um personagem da Ordem do Equilíbrio.', icon: 'Shield', unlocked: !!mainCharacter && mainCharacter.affiliation === 'Ordem do Equilíbrio' },
  ];

  const mockActivities: UserActivity[] = [
    { id: '1', type: 'COMMENT', content: 'Incrível a teoria sobre cristais de quartzo!', target: 'Cristais de Armazenamento', date: '2 horas atrás', likes: 4 },
    { id: '2', type: 'QUEST', content: 'Completou a missão "Rastreando o Glitch"', target: 'Missão Semanal', date: '1 dia atrás', likes: 12 },
    { id: '3', type: 'POST', content: 'Minha teoria sobre o Sintilhar...', target: 'Fórum Geral', date: '3 dias atrás', likes: 8 },
  ];

  const renderIcon = (iconName: string, className: string) => {
    switch (iconName) {
      case 'Zap': return <Zap className={className} />;
      case 'Cpu': return <Cpu className={className} />;
      case 'MessageSquare': return <MessageSquare className={className} />;
      case 'Shield': return <Shield className={className} />;
      default: return <Award className={className} />;
    }
  };

  if (!user) return null;

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 max-w-7xl mx-auto">
      
      {/* Header Profile Card */}
      <div className="bg-black border border-gray-800 rounded-2xl overflow-hidden mb-8 relative">
        <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-gray-900 via-gray-800 to-black opacity-50"></div>
        <div className="relative px-8 pt-16 pb-8 flex flex-col md:flex-row items-end md:items-center gap-6">
            
            {/* Avatar */}
            <div className="relative">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-4 border-black bg-gray-800 flex items-center justify-center overflow-hidden shadow-2xl">
                    <UserIcon className="w-16 h-16 text-gray-500" />
                </div>
                <div className="absolute bottom-1 right-1 w-6 h-6 bg-magic-green rounded-full border-2 border-black flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                </div>
            </div>

            {/* Info */}
            <div className="flex-1 mb-2">
                <div className="flex flex-col md:flex-row md:items-center gap-2 mb-1">
                    <h1 className="text-3xl font-bold text-white font-mono">{user.username}</h1>
                    <span className="px-2 py-0.5 rounded bg-gray-800 border border-gray-700 text-[10px] text-gray-400 font-mono uppercase tracking-widest">
                        Nível 3 :: Explorador
                    </span>
                </div>
                <p className="text-gray-400 text-sm font-mono mb-4">{user.email}</p>
                
                {/* Progress Bar */}
                <div className="max-w-md">
                    <div className="flex justify-between text-[10px] text-gray-500 font-mono uppercase mb-1">
                        <span>Sincronia com a Fronteira</span>
                        <span>1,240 / 2,000 XP</span>
                    </div>
                    <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
                        <div className="h-full bg-gradient-to-r from-magic-green to-tech-cyan w-[62%]"></div>
                    </div>
                </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
                <button 
                  onClick={() => logout()} 
                  className="px-4 py-2 border border-red-500/30 text-red-400 hover:bg-red-500/10 rounded-lg text-xs font-mono flex items-center gap-2 transition-colors"
                >
                    <LogOut size={14} /> Sair
                </button>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Sidebar Navigation */}
        <div className="lg:col-span-3 space-y-2">
            <button 
                onClick={() => setActiveTab('overview')}
                className={`w-full text-left px-4 py-3 rounded-lg font-mono text-sm flex items-center gap-3 transition-colors ${activeTab === 'overview' ? 'bg-white/10 text-white border border-white/10' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
            >
                <Layout size={16} /> Visão Geral
            </button>
            <button 
                onClick={() => setActiveTab('activity')}
                className={`w-full text-left px-4 py-3 rounded-lg font-mono text-sm flex items-center gap-3 transition-colors ${activeTab === 'activity' ? 'bg-white/10 text-white border border-white/10' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
            >
                <FileText size={16} /> Publicações
            </button>
            <button 
                onClick={() => setActiveTab('badges')}
                className={`w-full text-left px-4 py-3 rounded-lg font-mono text-sm flex items-center gap-3 transition-colors ${activeTab === 'badges' ? 'bg-white/10 text-white border border-white/10' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
            >
                <Award size={16} /> Conquistas
            </button>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-9">
            
            {/* OVERVIEW TAB */}
            {activeTab === 'overview' && (
                <div className="space-y-6">
                    {/* Character Card */}
                    <div className="bg-black border border-gray-800 rounded-xl p-6 relative overflow-hidden group">
                        <div className="flex justify-between items-start mb-6 relative z-10">
                            <h2 className="text-lg font-bold text-white font-mono flex items-center gap-2">
                                <Cpu size={18} className="text-magic-green" /> Avatar Principal
                            </h2>
                            <Link to="/labirinto" className="text-xs text-gray-500 hover:text-white flex items-center gap-1 transition-colors">
                                <Edit size={12} /> Gerenciar
                            </Link>
                        </div>

                        {mainCharacter ? (
                            <div className="flex flex-col md:flex-row gap-6 relative z-10">
                                <div className={`w-24 h-24 bg-gray-900 border-2 ${mainCharArchetype?.color.replace('text', 'border')} rounded-lg flex items-center justify-center`}>
                                     {/* Icon Placeholder */}
                                     <UserIcon className={mainCharArchetype?.color} size={40} />
                                </div>
                                <div className="flex-1">
                                    <h3 className={`text-2xl font-bold ${mainCharArchetype?.color} font-mono mb-1`}>{mainCharacter.name}</h3>
                                    <p className="text-xs text-gray-500 font-mono uppercase tracking-widest mb-4">
                                        {mainCharacter.archetype} | {mainCharacter.origin}
                                    </p>
                                    <div className="grid grid-cols-3 gap-4 max-w-sm">
                                        <div className="bg-gray-900/50 p-2 rounded border border-gray-800 text-center">
                                            <div className="text-lg font-bold text-tech-cyan">{mainCharacter.stats.logic}</div>
                                            <div className="text-[8px] text-gray-500 uppercase">LOG</div>
                                        </div>
                                        <div className="bg-gray-900/50 p-2 rounded border border-gray-800 text-center">
                                            <div className="text-lg font-bold text-magic-green">{mainCharacter.stats.intuition}</div>
                                            <div className="text-[8px] text-gray-500 uppercase">INT</div>
                                        </div>
                                        <div className="bg-gray-900/50 p-2 rounded border border-gray-800 text-center">
                                            <div className="text-lg font-bold text-mystery-violet">{mainCharacter.stats.empathy}</div>
                                            <div className="text-[8px] text-gray-500 uppercase">CAOS</div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : (
                            <div className="text-center py-8 relative z-10">
                                <p className="text-gray-500 font-mono text-sm mb-4">Nenhum avatar sintonizado.</p>
                                <Link to="/labirinto" className="inline-flex items-center gap-2 px-4 py-2 bg-magic-green/10 text-magic-green border border-magic-green rounded text-xs font-bold uppercase tracking-widest hover:bg-magic-green hover:text-black transition-colors">
                                    Criar Personagem
                                </Link>
                            </div>
                        )}
                        
                        {/* Background Effect */}
                        <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-gray-800 to-transparent opacity-10 rounded-full blur-3xl pointer-events-none`}></div>
                    </div>

                    {/* Recent Activity Mini */}
                    <div className="bg-black border border-gray-800 rounded-xl p-6">
                        <h2 className="text-lg font-bold text-white font-mono flex items-center gap-2 mb-6">
                            <TrendingUp size={18} className="text-tech-cyan" /> Atividade Recente
                        </h2>
                        <div className="space-y-4">
                            {mockActivities.map(act => (
                                <div key={act.id} className="flex items-start gap-3 pb-4 border-b border-gray-800 last:border-0 last:pb-0">
                                    <div className="p-2 bg-gray-900 rounded-full text-gray-400">
                                        {act.type === 'COMMENT' && <MessageSquare size={14} />}
                                        {act.type === 'POST' && <FileText size={14} />}
                                        {act.type === 'QUEST' && <Award size={14} />}
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-300">
                                            {act.content} <span className="text-gray-500">em</span> <span className="text-magic-green/80">{act.target}</span>
                                        </p>
                                        <p className="text-xs text-gray-600 font-mono mt-1 flex items-center gap-2">
                                            <Clock size={10} /> {act.date}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* ACTIVITY TAB */}
            {activeTab === 'activity' && (
                <div className="space-y-4">
                    <h2 className="text-xl font-bold text-white font-mono mb-4">Histórico de Transmissões</h2>
                     {mockActivities.map(act => (
                        <div key={act.id} className="bg-black border border-gray-800 p-6 rounded-xl hover:border-gray-600 transition-colors">
                             <div className="flex justify-between mb-2">
                                <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider ${
                                    act.type === 'QUEST' ? 'bg-amber-500/10 text-amber-500' : 'bg-tech-cyan/10 text-tech-cyan'
                                }`}>
                                    {act.type}
                                </span>
                                <span className="text-xs text-gray-500 font-mono">{act.date}</span>
                             </div>
                             <p className="text-gray-200 mb-3">{act.content}</p>
                             <div className="flex items-center gap-4 text-xs text-gray-500">
                                 <span>Em: {act.target}</span>
                                 <span>•</span>
                                 <span>{act.likes} Aprovações</span>
                             </div>
                        </div>
                    ))}
                    <div className="text-center pt-4">
                        <button className="text-xs text-gray-500 hover:text-white font-mono uppercase tracking-widest">Carregar Mais Antigos...</button>
                    </div>
                </div>
            )}

            {/* BADGES TAB */}
            {activeTab === 'badges' && (
                <div>
                    <h2 className="text-xl font-bold text-white font-mono mb-6">Insígnias de Mérito</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {mockAchievements.map(badge => (
                            <div key={badge.id} className={`p-4 rounded-xl border flex items-center gap-4 ${
                                badge.unlocked 
                                ? 'bg-black border-magic-green/30' 
                                : 'bg-gray-900/20 border-gray-800 opacity-50 grayscale'
                            }`}>
                                <div className={`p-3 rounded-full ${badge.unlocked ? 'bg-magic-green/10 text-magic-green' : 'bg-gray-800 text-gray-600'}`}>
                                    {renderIcon(badge.icon, 'w-6 h-6')}
                                </div>
                                <div>
                                    <h3 className={`font-bold font-mono text-sm ${badge.unlocked ? 'text-white' : 'text-gray-500'}`}>{badge.title}</h3>
                                    <p className="text-xs text-gray-400">{badge.description}</p>
                                    {badge.date && <p className="text-[10px] text-gray-600 mt-1 font-mono">Desbloqueado em: {badge.date}</p>}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}

        </div>
      </div>
    </div>
  );
};

export default ProfilePage;