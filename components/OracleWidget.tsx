
import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Loader2, Sparkles, ArrowRight, Pin, PinOff } from 'lucide-react';
import { Link } from 'react-router-dom';
import { consultOracle } from '../services/geminiService';
import { OracleMessage } from '../types';

const OracleWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isPinned, setIsPinned] = useState(false); // Default to unpinned (absolute positioning)
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<OracleMessage[]>([
    { role: 'model', text: 'Eu sou Ekô. Escuto as frequências entre os mundos. O que você deseja saber hoje?', timestamp: Date.now() }
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMsg: OracleMessage = { role: 'user', text: input, timestamp: Date.now() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
        const response = await consultOracle(input);
        
        // Mark as used for quest validation
        localStorage.setItem('quest_oracle_used', 'true');

        const modelMsg: OracleMessage = { 
            role: 'model', 
            text: response.text, 
            timestamp: Date.now(),
            action: response.suggestedPath ? {
                path: response.suggestedPath,
                label: response.suggestedLabel || 'Seguir o Fluxo'
            } : undefined
        };
        setMessages(prev => [...prev, modelMsg]);
    } catch (err) {
        setMessages(prev => [...prev, { role: 'model', text: '...Ruído no sinal...', timestamp: Date.now() }]);
    } finally {
        setIsLoading(false);
    }
  };

  return (
    <div className={`${isPinned ? 'fixed' : 'absolute'} bottom-6 right-6 z-50 flex flex-col items-end transition-all duration-300`}>
      
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4 w-80 sm:w-96 bg-black/90 backdrop-blur-xl border border-amber-500/30 rounded-2xl shadow-[0_0_30px_rgba(251,191,36,0.1)] overflow-hidden flex flex-col animate-float">
          {/* Header */}
          <div className="bg-gradient-to-r from-amber-900/40 to-black p-3 flex justify-between items-center border-b border-amber-500/20">
            <div className="flex items-center gap-2">
              <Sparkles className="text-amber-400 w-4 h-4" />
              <span className="text-amber-100 font-mono text-sm tracking-widest">ORÁCULO EKÔ</span>
            </div>
            <div className="flex items-center gap-1">
                {/* Pin Toggle */}
                <button 
                    onClick={() => setIsPinned(!isPinned)}
                    className={`p-1 rounded hover:bg-white/10 transition-colors ${isPinned ? 'text-amber-400' : 'text-gray-500'}`}
                    title={isPinned ? "Desafixar da tela" : "Fixar na tela"}
                >
                    {isPinned ? <Pin size={14} /> : <PinOff size={14} />}
                </button>
                <button onClick={() => setIsOpen(false)} className="p-1 text-amber-400/60 hover:text-amber-400 hover:bg-white/10 rounded">
                    <X size={16} />
                </button>
            </div>
          </div>

          {/* Messages */}
          <div className="h-80 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                <div className={`max-w-[85%] rounded-lg p-3 text-sm ${
                  msg.role === 'user' 
                    ? 'bg-amber-900/30 text-amber-50 border border-amber-500/20' 
                    : 'bg-white/5 text-gray-300 border border-white/10'
                }`}>
                  {msg.text}
                </div>
                
                {/* Action Button (Redirect) */}
                {msg.action && (
                    <Link 
                        to={msg.action.path}
                        onClick={() => setIsOpen(false)} // Close chat on navigation
                        className="mt-2 ml-1 inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 border border-amber-500/40 rounded-full text-xs font-mono text-amber-400 hover:bg-amber-500/20 transition-colors animate-pulse-slow"
                    >
                        {msg.action.label} <ArrowRight size={12} />
                    </Link>
                )}
              </div>
            ))}
            {isLoading && (
              <div className="flex justify-start">
                <div className="bg-white/5 rounded-lg p-3 border border-white/10">
                  <Loader2 className="w-4 h-4 animate-spin text-amber-400" />
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <form onSubmit={handleSubmit} className="p-3 border-t border-white/10 bg-black/50">
            <div className="relative">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Pergunte à frequência..."
                className="w-full bg-white/5 border border-white/10 rounded-full py-2 pl-4 pr-10 text-sm text-white focus:outline-none focus:border-amber-500/50"
              />
              <button 
                type="submit" 
                disabled={isLoading}
                className="absolute right-1 top-1 p-1.5 bg-amber-600/20 rounded-full text-amber-400 hover:bg-amber-600/40 disabled:opacity-50 transition-colors"
              >
                <Send size={14} />
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group relative flex items-center justify-center w-14 h-14 rounded-full bg-black border border-amber-500/40 shadow-[0_0_20px_rgba(251,191,36,0.2)] hover:shadow-[0_0_30px_rgba(251,191,36,0.4)] transition-all duration-300"
      >
        <div className="absolute inset-0 rounded-full bg-amber-500/10 animate-pulse-slow"></div>
        {isOpen ? <X className="text-amber-400" /> : <MessageSquare className="text-amber-400 group-hover:scale-110 transition-transform" />}
      </button>
    </div>
  );
};

export default OracleWidget;
