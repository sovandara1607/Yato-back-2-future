import React from 'react';
import { translations } from '../lib/i18n';

interface OneByOneOptionsPanelProps {
    t: typeof translations.en;
    sourceImages: string[];
    eraLabels: string[];
    selectedEraIndex: number;
    onEraSelect: (index: number) => void;
    futureIsMonochrome: boolean;
    onFutureIsMonochromeChange: (checked: boolean) => void;
    isAggressive: boolean;
    onIsAggressiveChange: (checked: boolean) => void;
    cultureMix: string;
    onCultureMixChange: (culture: string) => void;
}

export const OneByOneOptionsPanel: React.FC<OneByOneOptionsPanelProps> = ({
    t,
    sourceImages,
    eraLabels,
    selectedEraIndex,
    onEraSelect,
    futureIsMonochrome,
    onFutureIsMonochromeChange,
    isAggressive,
    onIsAggressiveChange,
    cultureMix,
    onCultureMixChange,
}) => {
    
    const cultureOptions: { id: string; label: string }[] = [
        { id: 'none', label: t.cultureNone },
        { id: 'japanese', label: t.cultureJapanese },
        { id: 'chinese', label: t.cultureChinese },
        { id: 'korean', label: t.cultureKorean },
        { id: 'medieval', label: t.cultureMedieval },
        { id: 'norse', label: t.cultureNorse },
    ];

    return (
        <div className="holo-panel p-6 md:p-8 text-center animate-fade-in flex flex-col gap-8">
            {sourceImages.length > 0 && (
                <div className="flex justify-center gap-2">
                    {sourceImages.map((img, index) => (
                        <img 
                            key={index}
                            src={`data:image/jpeg;base64,${img}`}
                            alt={`Selected portrait ${index + 1}`}
                            className="w-24 h-24 object-cover rounded-xl border-2 border-pink-400/50 shadow-lg"
                        />
                    ))}
                </div>
            )}

            <div className="flex flex-col gap-4">
                <h2 className="text-cyan-300 font-mono text-2xl font-bold" style={{textShadow: '0 0 8px rgba(0, 255, 255, 0.5)'}}>{t.eraSelectionTitle}</h2>
                 <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {eraLabels.map((label, index) => (
                        <button
                            key={index}
                            onClick={() => onEraSelect(index)}
                             className={`p-3 font-mono font-bold rounded-lg transition-all duration-300 text-sm y2k-interactive-scan ${selectedEraIndex === index ? 'bg-pink-500 text-white shadow-lg shadow-pink-500/40' : 'bg-indigo-800/70 text-cyan-200 hover:bg-indigo-700/70'}`}
                             style={{'--animation-order': index} as React.CSSProperties}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex flex-col gap-3 p-4 bg-black/20 rounded-lg border border-cyan-400/20">
                <h3 className="font-mono text-cyan-300 text-lg">{t.aggressiveModeTitle}</h3>
                <label htmlFor="future-monochrome-toggle-one" className="flex items-center justify-center gap-3 cursor-pointer group">
                    <input
                        type="checkbox"
                        id="future-monochrome-toggle-one"
                        className="sr-only"
                        checked={futureIsMonochrome}
                        onChange={(e) => onFutureIsMonochromeChange(e.target.checked)}
                    />
                    <div className={`w-10 h-5 flex items-center rounded-full p-1 transition-colors duration-300 ${futureIsMonochrome ? 'bg-pink-500' : 'bg-gray-600'}`}>
                        <div className={`w-3 h-3 bg-white rounded-full shadow-md transform transition-transform duration-300 ${futureIsMonochrome ? 'translate-x-5' : ''}`}></div>
                    </div>
                    <span className="font-mono text-indigo-200 group-hover:text-white transition-colors">{t.futureMonochrome}</span>
                </label>
                <label htmlFor="aggressive-mode-toggle-one" className="flex items-center justify-center gap-3 cursor-pointer group">
                    <input
                        type="checkbox"
                        id="aggressive-mode-toggle-one"
                        className="sr-only"
                        checked={isAggressive}
                        onChange={(e) => onIsAggressiveChange(e.target.checked)}
                    />
                    <div className={`w-10 h-5 flex items-center rounded-full p-1 transition-colors duration-300 ${isAggressive ? 'bg-pink-500' : 'bg-gray-600'}`}>
                        <div className={`w-3 h-3 bg-white rounded-full shadow-md transform transition-transform duration-300 ${isAggressive ? 'translate-x-5' : ''}`}></div>
                    </div>
                    <span className="font-mono text-indigo-200 group-hover:text-white transition-colors">{t.aggressiveModeToggle}</span>
                </label>
                <p className="text-xs text-indigo-300/70 font-mono">{t.aggressiveModeNote}</p>
            </div>

            <div className="flex flex-col gap-3 p-4 bg-black/20 rounded-lg border border-cyan-400/20">
                <h3 className="font-mono text-cyan-300 text-lg">{t.cultureFusionTitle}</h3>
                <p className="text-xs text-indigo-300/70 font-mono">{t.cultureFusionNote}</p>
                <div className="flex flex-wrap items-center justify-center gap-2">
                    {cultureOptions.map((option) => (
                        <button
                            key={option.id}
                            onClick={() => onCultureMixChange(option.id)}
                            className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-full transition-all duration-300 y2k-interactive-scan ${
                                cultureMix === option.id
                                    ? 'bg-pink-500 text-white shadow-md shadow-pink-500/30'
                                    : 'bg-cyan-500/20 text-cyan-200 hover:bg-cyan-500/40'
                            }`}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
};