import React from 'react';
import { Character, ZoneType } from '../types';
import { BookOpen } from 'lucide-react';
import PostingWidget from './PostingWidget';

interface ZonePageProps {
  zone: ZoneType;
  title: string;
  subtitle: string;
  guide: Character;
  themeColor: string;
  borderColor: string;
  bgColor: string;
  icon: React.ReactNode;
}

const ZonePage: React.FC<ZonePageProps> = ({
  zone,
  title,
  subtitle,
  guide,
  themeColor,
  borderColor,
  bgColor,
  icon
}) => {
  return (
    <div className="min-h-screen pb-20">
      {/* Header Section */}
      <div className={`relative pt-20 pb-16 px-4 overflow-hidden border-b ${borderColor} border-opacity-20`}>
        <div className={`absolute top-0 left-0 w-full h-full ${bgColor} blur-3xl opacity-20 pointer-events-none`}></div>
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
            <div className={`inline-block p-3 rounded-full border ${borderColor} border-opacity-30 bg-black/50 mb-6`}>
                {icon}
            </div>
          <h1 className={`text-4xl md:text-6xl font-bold mb-4 tracking-tight ${themeColor} drop-shadow-[0_0_10px_rgba(0,0,0,0.8)]`}>
            {title}
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
            {subtitle}
          </p>
        </div>
      </div>

      {/* Content Grid */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Main Content (Left) */}
        <div className="lg:col-span-8 space-y-8">
          <div className="flex items-center gap-2 mb-6">
            <BookOpen size={20} className={themeColor} />
            <h2 className="text-xl font-mono text-white tracking-widest uppercase">Transmissões da Zona</h2>
          </div>

          {/* PostingWidget Component */}
          <PostingWidget zone={zone} themeColor={themeColor} borderColor={borderColor} />
        </div>

        {/* Sidebar / Guide (Right) */}
        <div className="lg:col-span-4">
          <div className={`sticky top-24 p-6 rounded-2xl bg-gradient-to-b from-white/5 to-transparent border ${borderColor} border-opacity-20`}>
            <div className="flex items-center gap-4 mb-4">
                <img src={guide.avatarUrl} alt={guide.name} className="w-16 h-16 rounded-full border-2 border-white/10 object-cover" />
                <div>
                    <h3 className={`text-lg font-bold ${themeColor}`}>{guide.name}</h3>
                    <p className="text-xs text-gray-400 uppercase tracking-widest">{guide.title}</p>
                </div>
            </div>
            <p className="text-gray-300 text-sm italic mb-6 border-l-2 border-gray-700 pl-4 py-1">
              "{guide.quote}"
            </p>
            <div className="space-y-4">
                <h4 className="text-xs font-bold text-gray-500 uppercase">Status do Sistema</h4>
                <div className="w-full bg-gray-800 rounded-full h-1.5">
                    <div className={`h-1.5 rounded-full ${themeColor.replace('text', 'bg')} w-[75%] animate-pulse`}></div>
                </div>
                <div className="flex justify-between text-xs font-mono text-gray-400">
                    <span>Estabilidade</span>
                    <span>75%</span>
                </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ZonePage;