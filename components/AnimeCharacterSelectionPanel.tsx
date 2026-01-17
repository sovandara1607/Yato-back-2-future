import React from 'react';
import { translations } from '../lib/i18n';
import { AnimeSeries } from '../lib/animeData';

interface AnimeCharacterSelectionPanelProps {
    t: typeof translations.en;
    data: { [key: string]: AnimeSeries };
    selectedAnime: string;
    onAnimeSelect: (series: string) => void;
    selectedCharacter: string;
    onCharacterSelect: (character: string) => void;
    customCharacter: string;
    onCustomCharacterChange: (value: string) => void;
}

export const AnimeCharacterSelectionPanel: React.FC<AnimeCharacterSelectionPanelProps> = ({
    t,
    data,
    selectedAnime,
    onAnimeSelect,
    selectedCharacter,
    onCharacterSelect,
    customCharacter,
    onCustomCharacterChange,
}) => {
    
    const y2kInputClass = "w-full bg-indigo-950/50 border-2 border-cyan-400/30 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 sm:text-sm p-3 transition-colors placeholder-indigo-300/50 text-cyan-200 font-mono shadow-inner shadow-black/50";
    
    // Sort keys: by year if present, otherwise alphabetically.
    const seriesKeys = Object.keys(data).sort((a, b) => {
        const yearRegex = /\((\d{4})\)/;
        const yearA = data[a].name.match(yearRegex);
        const yearB = data[b].name.match(yearRegex);

        if (yearA && yearB) {
            return parseInt(yearA[1], 10) - parseInt(yearB[1], 10);
        }
        // Fallback to alphabetical sort if years are not found in one or both names
        return data[a].name.localeCompare(data[b].name);
    });

    const handleCharacterSelect = (character: string) => {
        onCustomCharacterChange(''); // Clear custom input when a button is selected
        onCharacterSelect(character);
    };

    const handleCustomInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onCharacterSelect(''); // Clear button selection when typing
        onCustomCharacterChange(e.target.value);
    };

    return (
        <div className="holo-panel p-6 md:p-8 animate-fade-in">
            <div className="flex flex-col gap-6 md:gap-8">
                {/* Series Selection */}
                <div className="flex flex-col gap-4">
                    <h3 className="text-xl font-mono font-bold text-cyan-300 text-center animate-y2k-glow" style={{textShadow: '0 0 5px currentColor'}}>{t.animeSeriesSelectionTitle}</h3>
                    <div className="flex flex-row flex-wrap justify-center gap-3">
                        {seriesKeys.map(seriesKey => (
                            <button
                                key={seriesKey}
                                onClick={() => onAnimeSelect(seriesKey)}
                                className={`px-4 py-2 font-mono font-bold rounded-lg transition-all duration-300 text-sm text-center y2k-interactive-scan 
                                    ${selectedAnime === seriesKey 
                                        ? 'bg-pink-500 text-white shadow-lg shadow-pink-500/40 scale-105' 
                                        : 'bg-indigo-800/70 text-cyan-200 hover:bg-indigo-700/70'}`}
                            >
                                {data[seriesKey].name}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Character Selection */}
                <div className="flex flex-col gap-4">
                    <h3 className="text-xl font-mono font-bold text-cyan-300 text-center animate-y2k-glow" style={{textShadow: '0 0 5px currentColor'}}>{t.animeCharacterSelectionTitle}</h3>
                    <div className="h-64 overflow-y-auto pr-2 flex flex-wrap content-start gap-2 bg-black/20 p-3 rounded-lg border border-cyan-400/20">
                        {(data[selectedAnime]?.characters || []).map(character => (
                            <button
                                key={character}
                                onClick={() => handleCharacterSelect(character)}
                                className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-full transition-all duration-300 y2k-interactive-scan 
                                    ${selectedCharacter === character 
                                        ? 'bg-pink-500 text-white shadow-md shadow-pink-500/30' 
                                        : 'bg-cyan-500/20 text-cyan-200 hover:bg-cyan-500/40'}`}
                            >
                                {character}
                            </button>
                        ))}
                    </div>
                    <input
                        type="text"
                        value={customCharacter}
                        onChange={handleCustomInputChange}
                        placeholder={t.animeCustomCharacterPlaceholder}
                        className={y2kInputClass}
                    />
                </div>
            </div>
        </div>
    );
};