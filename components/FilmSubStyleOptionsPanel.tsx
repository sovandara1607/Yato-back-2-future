import React from 'react';
import { translations } from '../lib/i18n';
import { FilmSubStyle } from '../lib/filmStyles';

interface FilmSubStyleOptionsPanelProps {
    t: typeof translations.en;
    subStyles: FilmSubStyle[];
    selectedSubStyleId: string;
    onSubStyleSelect: (id: string) => void;
}

export const FilmSubStyleOptionsPanel: React.FC<FilmSubStyleOptionsPanelProps> = ({
    t,
    subStyles,
    selectedSubStyleId,
    onSubStyleSelect,
}) => {
    
    return (
        <div className="holo-panel p-6 md:p-8 h-full text-center animate-fade-in flex flex-col gap-8">
            <div className="flex flex-col gap-4">
                <h2 className="text-cyan-300 font-mono text-2xl font-bold" style={{textShadow: '0 0 8px rgba(0, 255, 255, 0.5)'}}>{t.subStyleSelectionTitle}</h2>
                <div className="grid grid-cols-1 gap-4" role="radiogroup">
                    {subStyles.map((subStyle) => (
                        <button
                            key={subStyle.id}
                            type="button"
                            role="radio"
                            aria-checked={selectedSubStyleId === subStyle.id}
                            onClick={() => onSubStyleSelect(subStyle.id)}
                            className={`relative w-full rounded-lg border-4 p-4 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-pink-500/80 flex items-center gap-4 text-left
                                ${selectedSubStyleId === subStyle.id 
                                    ? 'border-pink-500 scale-105 shadow-[0_0_15px_rgba(236,72,153,0.7)] bg-pink-500/20' 
                                    : 'border-cyan-400/30 hover:border-cyan-400 bg-black/20 hover:bg-cyan-400/20'}`}
                        >
                            <subStyle.Icon className={`w-10 h-10 flex-shrink-0 transition-colors ${selectedSubStyleId === subStyle.id ? 'text-pink-300' : 'text-cyan-300'}`} />
                            <div>
                                <p className="text-base font-mono font-bold text-white">
                                    {t[subStyle.nameKey] as string}
                                </p>
                                <p className="text-xs font-mono text-indigo-200/80 line-clamp-2">
                                    {subStyle.prompt}
                                </p>
                            </div>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};