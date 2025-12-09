import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Sparkles, Lock, Mail, User, ArrowRight, ShieldCheck } from 'lucide-react';

const LoginPage: React.FC = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState(''); // Visual only for simulation
  const [isLoading, setIsLoading] = useState(false);
  
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
        navigate('/perfil', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    if (!isLogin && !username) return;

    setIsLoading(true);

    // Simulate network delay
    setTimeout(() => {
      // For login: use email as username (for admin: can use "admin@example.com" or just "admin")
      // For register: use the provided username
      const finalUsername = isLogin 
        ? (email.toLowerCase().includes('admin') ? 'admin' : email.split('@')[0])
        : username;
      
      login(email, finalUsername);
      setIsLoading(false);
      
      // Redirect to Profile or previous page
      const from = (location.state as any)?.from?.pathname || '/perfil';
      navigate(from, { replace: true });
    }, 1500);
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 flex items-center justify-center relative overflow-hidden">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 pointer-events-none">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-magic-green/5 rounded-full blur-[100px] animate-pulse-slow"></div>
      </div>

      <div className="w-full max-w-md relative z-10 animate-dimension-enter">
        
        {/* Terminal Card */}
        <div className="bg-black border border-gray-800 rounded-lg shadow-[0_0_50px_rgba(16,185,129,0.05)] overflow-hidden">
            
            {/* Terminal Header */}
            <div className="bg-gray-900/80 border-b border-gray-800 p-3 flex items-center justify-between">
                <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
                </div>
                <div className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                    PROTOCOL: {isLogin ? 'AUTH_V2' : 'REGISTER_NEW_SOUL'}
                </div>
            </div>

            <div className="p-8">
                <div className="text-center mb-8">
                    <div className="inline-block p-3 bg-magic-green/10 rounded-full mb-4 border border-magic-green/30">
                        <ShieldCheck className="w-8 h-8 text-magic-green" />
                    </div>
                    <h1 className="text-2xl font-bold text-white font-mono mb-2 tracking-tight">
                        {isLogin ? 'IDENTIFICAÇÃO REQUERIDA' : 'NOVA SINTONIZAÇÃO'}
                    </h1>
                    <p className="text-xs text-gray-400 font-mono">
                        {isLogin 
                            ? 'Insira suas credenciais para acessar a Fronteira.' 
                            : 'Crie sua assinatura digital para moldar o éter.'}
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    
                    {!isLogin && (
                        <div className="space-y-1">
                            <label className="text-[10px] font-mono text-magic-green uppercase tracking-widest">Nome de Usuário</label>
                            <div className="relative">
                                <User className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" />
                                <input 
                                    type="text" 
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className="w-full bg-gray-900/50 border border-gray-700 rounded-sm py-2 pl-10 pr-3 text-sm text-white focus:border-magic-green focus:outline-none transition-colors font-mono"
                                    placeholder="Ex: NeoWalker"
                                    required={!isLogin}
                                />
                            </div>
                        </div>
                    )}

                    <div className="space-y-1">
                        <label className="text-[10px] font-mono text-magic-green uppercase tracking-widest">Email Astral</label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" />
                            <input 
                                type="email" 
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="w-full bg-gray-900/50 border border-gray-700 rounded-sm py-2 pl-10 pr-3 text-sm text-white focus:border-magic-green focus:outline-none transition-colors font-mono"
                                placeholder="nome@exemplo.com"
                                required
                            />
                        </div>
                    </div>

                    <div className="space-y-1">
                        <label className="text-[10px] font-mono text-magic-green uppercase tracking-widest">Chave de Acesso</label>
                        <div className="relative">
                            <Lock className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" />
                            <input 
                                type="password" 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full bg-gray-900/50 border border-gray-700 rounded-sm py-2 pl-10 pr-3 text-sm text-white focus:border-magic-green focus:outline-none transition-colors font-mono"
                                placeholder="••••••••"
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={isLoading}
                        className={`w-full py-3 mt-4 bg-magic-green/10 border border-magic-green text-magic-green font-mono font-bold text-sm tracking-widest hover:bg-magic-green hover:text-black transition-all flex items-center justify-center gap-2 ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                        {isLoading ? (
                            'ESTABELECENDO CONEXÃO...'
                        ) : (
                            <>
                                {isLogin ? 'INICIAR SESSÃO' : 'REGISTRAR ALMA'} <ArrowRight size={14} />
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <button 
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-xs text-gray-500 hover:text-white transition-colors font-mono underline decoration-gray-700 underline-offset-4"
                    >
                        {isLogin 
                            ? '> Não possui registro? Crie uma conta.' 
                            : '> Já possui assinatura? Faça login.'}
                    </button>
                </div>

                {isLogin && (
                  <div className="mt-4 p-3 bg-tech-cyan/10 border border-tech-cyan/30 rounded text-xs font-mono text-tech-cyan">
                    💡 <strong>Admin Login:</strong> Use email contendo "admin" (ex: admin@test.com) para acessar com permissões de administrador.
                  </div>
                )}
            </div>
        </div>

        {/* Decor */}
        <div className="mt-8 text-center opacity-40">
            <Sparkles className="w-4 h-4 mx-auto mb-2 text-magic-green animate-pulse" />
            <p className="text-[10px] font-mono text-gray-500 uppercase">Acesso seguro garantido por Caelum.exe</p>
        </div>

      </div>
    </div>
  );
};

export default LoginPage;
