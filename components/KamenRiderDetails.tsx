import React from 'react';
import { translations } from '../lib/i18n';
import { kamenRiderDbData, CharacterDetails } from '../lib/dbData';
import { Y2KErrorDisplay } from './Y2KErrorDisplay';
import { View, PreselectedCharacter } from '../App';
import { SparklesIcon } from './icons/SparklesIcon';

interface KamenRiderDetailsProps {
    seriesKey: string;
    onBack: () => void;
    t: typeof translations.en;
    setActiveView: (view: View) => void;
    onUseCharacter: (character: PreselectedCharacter) => void;
}

const CharacterCard: React.FC<{
    character: CharacterDetails;
    seriesKey: string;
    onUse: (character: PreselectedCharacter) => void;
    t: typeof translations.en;
}> = ({ character, seriesKey, onUse, t }) => {
    return (
        <div className="flex flex-col gap-2 bg-black/20 p-4 rounded-lg border border-cyan-400/20 h-full text-center sm:text-left justify-between">
            <div>
                <h4 className="font-mono font-bold text-cyan-200 text-lg">{character.name}</h4>
                <p className="text-sm font-mono text-indigo-200 mt-1">{character.description}</p>
            </div>
            <button 
                onClick={() => onUse({ seriesKey, characterName: character.name, dataSource: 'kamen-rider' })}
                className="mt-4 w-full flex items-center justify-center gap-2 px-3 py-2 text-xs font-mono font-bold rounded-lg transition-all duration-300 y2k-interactive-scan bg-pink-500/20 text-pink-200 hover:bg-pink-500/40 hover:text-white"
            >
                <SparklesIcon className="w-4 h-4" />
                <span>{t.tabFilmsXDream}</span>
            </button>
        </div>
    );
};

export const KamenRiderDetails: React.FC<KamenRiderDetailsProps> = ({ seriesKey, onBack, t, setActiveView, onUseCharacter }) => {
    const seriesDetails = kamenRiderDbData[seriesKey];
    const [error, setError] = React.useState<string | null>(null);
    
    React.useEffect(() => {
        if (!seriesDetails) {
            setError(`Kamen Rider series with key "${seriesKey}" not found.`);
        }
    }, [seriesKey, seriesDetails]);

    return (
        <div className="flex flex-col gap-8 animate-fade-in">
             <Y2KErrorDisplay message={error} onClose={() => { setError(null); onBack(); }} />
            <div className="flex justify-between items-center flex-wrap gap-4">
                <button
                    onClick={onBack}
                    className="font-bold text-base rounded-full px-6 py-2.5 bg-transparent border-2 border-pink-500 text-pink-400 hover:bg-pink-500/20 focus:outline-none focus:ring-4 focus:ring-pink-500/50 transition-all hover:scale-105 hover:text-cyan-300 hover:[text-shadow:0_0_8px_rgba(103,232,249,0.8)] y2k-interactive-scan"
                >
                    &larr; {t.backToSeriesList}
                </button>
                 <button
                    onClick={() => setActiveView('main')}
                    className="font-bold text-base rounded-full px-6 py-2.5 bg-transparent border-2 border-cyan-500 text-cyan-400 hover:bg-cyan-500/20 focus:outline-none focus:ring-4 focus:ring-cyan-500/50 transition-all hover:scale-105 hover:text-white y2k-interactive-scan"
                >
                    Back to App &rarr;
                </button>
            </div>
            
            {seriesDetails && (
                 <>
                    <div className="holo-panel p-6 md:p-8">
                        <h2 className="text-3xl font-mono font-bold text-cyan-300 text-center mb-4" style={{textShadow: '0 0 8px rgba(0, 255, 255, 0.5)'}}>{seriesDetails.name}</h2>
                        <p className="text-indigo-200 text-center">{seriesDetails.seriesDescription}</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                        {seriesDetails.characters.map((character, index) => (
                            <CharacterCard 
                                key={index} 
                                character={character} 
                                seriesKey={seriesKey}
                                onUse={onUseCharacter}
                                t={t}
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};