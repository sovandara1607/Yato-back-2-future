import React from 'react';
import { translations } from '../lib/i18n';
import { filmStyles } from '../lib/filmStyles';

interface FilmStyleOptionsPanelProps {
    t: typeof translations.en;
    selectedStyleId: string;
    onStyleSelect: (id: string) => void;
}

export const FilmStyleOptionsPanel: React.FC<FilmStyleOptionsPanelProps> = ({
    t,
    selectedStyleId,
    onStyleSelect,
}) => {
    
    return (
        <div className="holo-panel p-6 md:p-8 h-full text-center animate-fade-in flex flex-col gap-8 justify-center">
            <div className="flex flex-col gap-4">
                <h2 className="text-cyan-300 font-mono text-2xl font-bold" style={{textShadow: '0 0 8px rgba(0, 255, 255, 0.5)'}}>{t.styleSelectionTitle}</h2>
                <div className="grid grid-cols-2 gap-4" role="radiogroup">
                    {filmStyles.map((style, index) => (
                        <button
                            key={style.id}
                            type="button"
                            role="radio"
                            aria-checked={selectedStyleId === style.id}
                            onClick={() => onStyleSelect(style.id)}
                            className={`relative aspect-[4/3] w-full rounded-lg overflow-hidden border-4 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-pink-500/80 flex flex-col items-center justify-center gap-2 p-2
                                ${selectedStyleId === style.id 
                                    ? 'border-pink-500 scale-105 shadow-[0_0_15px_rgba(236,72,153,0.7)] bg-pink-500/20' 
                                    : 'border-cyan-400/30 hover:border-cyan-400 bg-black/20 hover:bg-cyan-400/20'}`}
                        >
                            <style.Icon className={`w-12 h-12 transition-colors ${selectedStyleId === style.id ? 'text-pink-300' : 'text-cyan-300'}`} />
                            <p className="text-center text-sm font-mono font-bold text-white" style={{textShadow: '0 0 3px black'}}>
                                {t[style.nameKey] as string}
                            </p>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};