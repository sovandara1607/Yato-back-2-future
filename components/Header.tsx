import React from 'react';
import { AngkorWatIcon } from './icons/AngkorWatIcon';
import { Language, translations } from '../lib/i18n';
import { View } from '../App';

interface HeaderProps {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: typeof translations.en;
    setActiveView: (view: View) => void;
}

export const Header: React.FC<HeaderProps> = ({ language, setLanguage, t, setActiveView }) => {
    
    return (
        <header className="sticky top-0 z-50 bg-indigo-950/70 backdrop-blur-lg">
            <div className="container mx-auto px-4 py-4 flex items-center justify-between flex-wrap gap-4 border-b border-cyan-400/20">
                <button onClick={() => setActiveView('main')} className="flex items-center gap-4 group focus:outline-none focus-visible:ring-2 ring-pink-400 rounded-lg">
                    <AngkorWatIcon className="w-10 h-10 text-cyan-300 breathing-glow group-hover:text-pink-400 transition-colors" style={{filter: 'drop-shadow(0 0 5px currentColor)'}} />
                    <h1 className="text-2xl font-mono font-bold text-cyan-200 group-hover:text-pink-300 transition-colors" style={{textShadow: '0 0 8px rgba(103, 232, 249, 0.5)'}}>
                       {t.headerTitle}
                    </h1>
                </button>
                <div className="flex items-center gap-2 flex-wrap">
                    <button 
                      onClick={() => setActiveView('animeDb')} 
                      className="px-3 py-1.5 text-sm font-mono font-bold rounded-full transition-all duration-300 y2k-interactive-scan bg-cyan-500/20 text-cyan-200 hover:bg-cyan-500/40 hover:text-white"
                    >
                        {t.tabAnimeDb}
                    </button>
                    <button 
                      onClick={() => setActiveView('kamenRiderDb')} 
                      className="px-3 py-1.5 text-sm font-mono font-bold rounded-full transition-all duration-300 y2k-interactive-scan bg-cyan-500/20 text-cyan-200 hover:bg-cyan-500/40 hover:text-white"
                    >
                        {t.tabKamenRiderDb}
                    </button>
                    <div className="flex items-center gap-1 p-1 bg-indigo-900/80 border border-pink-500/30 rounded-full ml-2">
                        <button 
                          onClick={() => setLanguage('en')} 
                          className={`px-4 py-1.5 text-sm font-mono font-bold rounded-full transition-all duration-300 ${language === 'en' ? 'bg-pink-500 text-white shadow-lg shadow-pink-500/30' : 'text-pink-300/80 hover:bg-pink-500/30 hover:text-white'}`}
                        >
                            English
                        </button>
                        <button 
                          onClick={() => setLanguage('km')} 
                           className={`px-4 py-1.5 text-sm font-mono font-bold rounded-full transition-all duration-300 ${language === 'km' ? 'bg-pink-500 text-white shadow-lg shadow-pink-500/30' : 'text-pink-300/80 hover:bg-pink-500/30 hover:text-white'}`}
                        >
                            ខ្មែរ
                        </button>
                    </div>
                </div>
            </div>
        </header>
    );
};