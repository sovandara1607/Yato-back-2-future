import React, { useState, useEffect, useRef } from 'react';
import { translations } from '../lib/i18n';
import { kamenRiderData } from '../lib/animeData';
import { KamenRiderDetails } from '../components/KamenRiderDetails';
import { View, PreselectedCharacter } from '../App';
import { generateSeriesPreviewImage } from '../services/geminiService';
import { Y2KSkeletonLoader } from '../components/Y2KSkeletonLoader';

interface KamenRiderDatabaseViewProps {
    t: typeof translations.en;
    setActiveView: (view: View) => void;
    onUseCharacter: (character: PreselectedCharacter) => void;
}

const SeriesCard: React.FC<{ seriesName: string; onClick: () => void; }> = ({ seriesName, onClick }) => {
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const cardRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                const entry = entries[0];
                if (entry.isIntersecting) {
                    const cacheKey = `preview-kamen-rider-${seriesName}`;
                    const cachedImage = sessionStorage.getItem(cacheKey);

                    if (cachedImage) {
                        setImageUrl(cachedImage);
                        setIsLoading(false);
                    } else {
                        const fetchImage = async () => {
                            try {
                                const cleanName = seriesName.replace(/\s*\(\d{4}\)/, '');
                                const image = await generateSeriesPreviewImage(cleanName, 'kamen rider');
                                setImageUrl(image);
                                sessionStorage.setItem(cacheKey, image);
                            } catch (error) {
                                console.error(`Failed to load image for ${seriesName}`, error);
                            } finally {
                                setIsLoading(false);
                            }
                        };
                        fetchImage();
                    }
                    observer.unobserve(entry.target);
                }
            },
            { rootMargin: '0px 0px 200px 0px' } // Load images 200px before they enter viewport
        );
        
        if (cardRef.current) {
            observer.observe(cardRef.current);
        }

        return () => {
            if (cardRef.current) {
                // eslint-disable-next-line react-hooks/exhaustive-deps
                observer.unobserve(cardRef.current);
            }
        };
    }, [seriesName]);

    return (
        <button
            ref={cardRef}
            onClick={onClick}
            className="w-full text-center p-4 bg-indigo-900/50 rounded-xl border-2 border-cyan-400/30 hover:border-pink-500 hover:bg-pink-500/10 transition-all duration-300 transform hover:scale-105 y2k-hologram-frame focus:outline-none focus:ring-4 ring-pink-400/50 flex flex-col gap-4"
        >
            <div className="w-full aspect-square rounded-lg overflow-hidden bg-black/30">
                {isLoading ? (
                    <Y2KSkeletonLoader />
                ) : imageUrl ? (
                    <img src={`data:image/jpeg;base64,${imageUrl}`} alt={`Preview for ${seriesName}`} className="w-full h-full object-cover" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center text-indigo-300/50">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4 8v10a2 2 0 002 2h12a2 2 0 002-2V8m-6 4l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                    </div>
                )}
            </div>
            <h3 className="text-lg font-mono font-bold text-cyan-200 animate-y2k-glow" style={{textShadow: '0 0 5px currentColor'}}>{seriesName}</h3>
            <div className="y2k-hologram-scanline"></div>
        </button>
    );
};

export const KamenRiderDatabaseView: React.FC<KamenRiderDatabaseViewProps> = ({ t, setActiveView, onUseCharacter }) => {
    const [selectedKey, setSelectedKey] = useState<string | null>(null);

    // Sort keys chronologically based on the year in the name
    const sortedSeriesKeys = Object.keys(kamenRiderData).sort((a, b) => {
        const yearRegex = /\((\d{4})\)/;
        const yearA = kamenRiderData[a].name.match(yearRegex);
        const yearB = kamenRiderData[b].name.match(yearRegex);

        if (yearA && yearB) {
            return parseInt(yearA[1], 10) - parseInt(yearB[1], 10);
        }
        return kamenRiderData[a].name.localeCompare(kamenRiderData[b].name);
    });

    if (selectedKey) {
        return (
            <KamenRiderDetails 
                seriesKey={selectedKey} 
                onBack={() => setSelectedKey(null)} 
                t={t}
                setActiveView={setActiveView}
                onUseCharacter={onUseCharacter}
            />
        );
    }

    return (
        <div className="flex flex-col gap-8 animate-fade-in">
            <div className="text-center bg-indigo-900/50 border-2 border-cyan-400/50 rounded-2xl p-6 backdrop-blur-sm shadow-[0_0_20px_rgba(0,255,255,0.3)]">
                <h2 className="text-3xl font-mono font-bold text-cyan-300" style={{textShadow: '0 0 8px rgba(0, 255, 255, 0.5)'}}>{t.kamenRiderDbTitle}</h2>
                <p className="text-indigo-200 mt-1">{t.kamenRiderDbSubtitle}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {sortedSeriesKeys.map(key => (
                    <SeriesCard 
                        key={key}
                        seriesName={kamenRiderData[key].name}
                        onClick={() => setSelectedKey(key)}
                    />
                ))}
            </div>
        </div>
    );
};