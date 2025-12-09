
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Zap, Feather, Moon, Cpu, Menu, X, Sparkles, Users, LogIn, LogOut, User as UserIcon, Layout as LayoutIcon, Target } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useGame } from '../context/GameContext'; 
import QuestNotification from './QuestNotification';
import QuestTracker from './QuestTracker';
import GameOverlay from './GameOverlay'; 
import DynamicBackground from './DynamicBackground'; // NEW IMPORT

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();
  const { timePhase } = useGame();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  // Reduced icon size to 14 to match the smaller text font better
  const navLinks = [
    { path: '/', label: 'Portal', icon: <Sparkles size={14} /> },
    { path: '/tecnoarquivo', label: 'TecnoArquivo', icon: <Cpu size={14} /> },
    { path: '/vale-sopro', label: 'Vale do Sopro', icon: <Feather size={14} /> },
    { path: '/crepusculo', label: 'Crepúsculo', icon: <Moon size={14} /> },
    { path: '/labirinto', label: 'Labirinto', icon: <Users size={14} /> },
    { path: '/missoes', label: 'Missões', icon: <Target size={14} /> },
    { path: '/bestiario', label: 'Bestiário', icon: <Zap size={14} /> },
  ];

  const isActive = (path: string) => location.pathname === path;

  // Determine logo color based on active route for extra immersion
  const getLogoColor = () => {
    if (location.pathname.includes('tecno')) return 'text-tech-cyan border-tech-cyan/50';
    if (location.pathname.includes('vale')) return 'text-magic-green border-magic-green/50';
    if (location.pathname.includes('crepusculo')) return 'text-mystery-violet border-mystery-violet/50';
    return 'text-white border-white/50';
  };

  const handleLogout = () => {
    logout();
    setShowUserMenu(false);
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-frontier-black text-slate-200 font-sans selection:bg-magic-green selection:text-black flex flex-col relative">
      {/* GAME LAYERS */}
      <GameOverlay /> 
      <QuestNotification />
      <QuestTracker />
      
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/10 bg-frontier-dark/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            
            {/* Logo - Updated Title based on Time Phase */}
            <div className="flex-shrink-0">
              <Link to="/" className="flex items-center gap-2 group">
                <div className={`relative w-8 h-8 flex items-center justify-center rounded-full border ${getLogoColor()} transition-colors duration-500`}>
                  <div className="absolute inset-0 rounded-full bg-white/5 animate-pulse-slow"></div>
                  <span className="text-xs font-mono">F</span>
                </div>
                <div className="flex flex-col">
                    <span className="font-bold tracking-wider text-white font-mono text-sm">{timePhase.name}</span>
                    <span className="text-[8px] text-gray-500 font-mono tracking-widest uppercase">Sistema {timePhase.id} Ativo</span>
                </div>
              </Link>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:block overflow-x-auto no-scrollbar">
              <div className="ml-4 flex items-center space-x-1">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`w-36 h-10 px-2 rounded-md text-[10px] font-bold font-mono uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-1.5 whitespace-nowrap ${
                      isActive(link.path)
                        ? 'text-magic-green bg-magic-green/10 shadow-[0_0_10px_rgba(16,185,129,0.2)] border border-magic-green/20'
                        : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
                    }`}
                  >
                    {link.icon}
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            {/* Auth / Mobile Toggle */}
            <div className="flex items-center gap-4 ml-4">
                
                {/* Desktop Auth */}
                <div className="hidden md:block">
                    {isAuthenticated && user ? (
                        <div className="relative">
                            <button 
                                onClick={() => setShowUserMenu(!showUserMenu)}
                                className="flex items-center gap-2 text-sm font-mono text-gray-300 hover:text-white transition-colors focus:outline-none"
                            >
                                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-magic-green to-tech-cyan p-[1px]">
                                    <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                                         <UserIcon size={14} className="text-magic-green" />
                                    </div>
                                </div>
                                <span className="max-w-[100px] truncate">{user.username}</span>
                            </button>

                            {/* Dropdown */}
                            {showUserMenu && (
                                <div className="absolute right-0 mt-2 w-48 bg-black border border-gray-800 rounded-md shadow-xl py-1 z-50 animate-dimension-enter">
                                    <div className="px-4 py-2 border-b border-gray-800">
                                        <p className="text-[10px] text-gray-500 uppercase tracking-widest">Conectado como</p>
                                        <p className="text-sm font-mono text-white truncate">{user.email}</p>
                                    </div>
                                    <Link 
                                        to="/perfil"
                                        onClick={() => setShowUserMenu(false)}
                                        className="w-full text-left px-4 py-2 text-xs font-mono text-gray-300 hover:bg-white/5 flex items-center gap-2 hover:text-magic-green"
                                    >
                                        <LayoutIcon size={14} /> MEU PERFIL
                                    </Link>
                                    <button 
                                        onClick={handleLogout}
                                        className="w-full text-left px-4 py-2 text-xs font-mono text-red-400 hover:bg-white/5 flex items-center gap-2"
                                    >
                                        <LogOut size={14} /> DESCONECTAR
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : (
                        <Link 
                            to="/login"
                            className="flex items-center gap-2 px-4 py-2 rounded-full border border-gray-700 hover:border-magic-green text-gray-400 hover:text-magic-green text-xs font-mono uppercase tracking-wider transition-all"
                        >
                            <LogIn size={14} /> Sintonizar
                        </Link>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <div className="-mr-2 flex md:hidden">
                <button
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
                </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu Panel */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-frontier-dark border-b border-white/10">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block px-3 py-2 rounded-md text-base font-medium flex items-center gap-2 ${
                    isActive(link.path)
                      ? 'text-magic-green bg-magic-green/10'
                      : 'text-gray-300 hover:text-white hover:bg-gray-700'
                  }`}
                >
                  {link.icon}
                  {link.label}
                </Link>
              ))}
              
              {/* Mobile Auth */}
              <div className="border-t border-gray-800 mt-4 pt-4">
                  {isAuthenticated && user ? (
                      <>
                        <Link 
                            to="/perfil"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="flex items-center gap-3 px-3 py-2 text-gray-300 hover:bg-white/5"
                        >
                             <UserIcon size={18} className="text-magic-green" />
                             <span className="font-mono text-sm">{user.username}</span>
                        </Link>
                        <button 
                            onClick={handleLogout}
                            className="w-full text-left px-3 py-2 text-red-400 flex items-center gap-2 font-mono text-sm"
                        >
                            <LogOut size={18} /> Sair do Sistema
                        </button>
                      </>
                  ) : (
                      <Link 
                        to="/login"
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block px-3 py-2 text-magic-green font-mono text-sm flex items-center gap-2"
                      >
                        <LogIn size={18} /> INICIAR SESSÃO
                      </Link>
                  )}
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-16 relative overflow-hidden">
        
        {/* DYNAMIC BACKGROUND (Replacing static SVG) */}
        <DynamicBackground />
        
        {/* Animated Container - Re-renders on route change to trigger animation */}
        <div key={location.pathname} className="relative z-10 animate-dimension-enter">
            {children}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-frontier-dark/90 border-t border-white/5 py-8 mt-12 relative z-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
            <div className="flex justify-center items-center gap-2 mb-4">
                <span className="text-magic-green/60 text-sm">●</span>
                <span className="text-tech-cyan/60 text-sm">●</span>
                <span className="text-mystery-violet/60 text-sm">●</span>
            </div>
          <p className="text-gray-500 text-xs font-mono tracking-wider">
            A FRONTEIRA © {new Date().getFullYear()} <br/>
            [ Conexão Estabelecida: Nodo 7 ]
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
