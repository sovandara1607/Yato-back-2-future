import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Tabs, Tab } from './components/Tabs';
import { CharacterGeneratorView } from './views/CharacterGeneratorView';
import { ImageThruTimeView } from './views/ImageThruTimeView';
import { PosterDesignView } from './views/PosterDesignView';
import { FilmsXDreamView } from './views/FilmsXDreamView';
import { AnimeDatabaseView } from './views/AnimeDatabaseView';
import { KamenRiderDatabaseView } from './views/KamenRiderDatabaseView';
import { CreationTray } from './components/CreationTray';
import { Language, useTranslations } from './lib/i18n';
import { FullscreenPreview } from './components/FullscreenPreview';

export type View = 'main' | 'animeDb' | 'kamenRiderDb';

export interface PreselectedCharacter {
    seriesKey: string;
    characterName: string;
    dataSource: 'anime' | 'kamen-rider' | 'hero';
}

function App() {
    const [language, setLanguage] = useState<Language>('en');
    const [activeView, setActiveView] = useState<View>('main');
    const [activeTab, setActiveTab] = useState<Tab>('character');
    const [trayImages, setTrayImages] = useState<string[]>([]);
    const [fullscreenTrayImageIndex, setFullscreenTrayImageIndex] = useState<number | null>(null);
    const [preselectedDreamCharacter, setPreselectedDreamCharacter] = useState<PreselectedCharacter | null>(null);

    const t = useTranslations(language);

    useEffect(() => {
        document.documentElement.lang = language;
    }, [language]);

    const handleAddToTray = (image: string) => {
        setTrayImages(prev => [image, ...prev].slice(0, 10)); 
    };

    const handleRemoveFromTray = (index: number) => {
        setTrayImages(prev => prev.filter((_, i) => i !== index));
    };

    const handleUseCharacterInDream = (character: PreselectedCharacter) => {
        setPreselectedDreamCharacter(character);
        setActiveView('main');
        setActiveTab('film');
    };

    const renderMainContent = () => {
        switch (activeTab) {
            case 'character':
                return <CharacterGeneratorView t={t} trayImages={trayImages} onAddToTray={handleAddToTray} />;
            case 'time':
                return <ImageThruTimeView t={t} trayImages={trayImages} onAddToTray={handleAddToTray} />;
            case 'poster':
                return <PosterDesignView t={t} trayImages={trayImages} onAddToTray={handleAddToTray} />;
            case 'film':
                return <FilmsXDreamView t={t} trayImages={trayImages} onAddToTray={handleAddToTray} preselectedCharacter={preselectedDreamCharacter} onClearPreselection={() => setPreselectedDreamCharacter(null)} />;
            default:
                return <CharacterGeneratorView t={t} trayImages={trayImages} onAddToTray={handleAddToTray} />;
        }
    };

    const renderView = () => {
        switch (activeView) {
            case 'animeDb':
                return <AnimeDatabaseView t={t} setActiveView={setActiveView} onUseCharacter={handleUseCharacterInDream} />;
            case 'kamenRiderDb':
                 return <KamenRiderDatabaseView t={t} setActiveView={setActiveView} onUseCharacter={handleUseCharacterInDream} />;
            case 'main':
            default:
                return (
                    <div key={activeTab} className="animate-neural-reveal">
                        <div className="my-8">
                            <Tabs activeTab={activeTab} setActiveTab={setActiveTab} t={t} />
                        </div>
                        <div className="w-full">
                            {renderMainContent()}
                        </div>
                    </div>
                );
        }
    };

    return (
        <div className="min-h-screen bg-indigo-950 text-gray-100 font-sans body-holodeck-bg relative">
            <Header language={language} setLanguage={setLanguage} t={t} setActiveView={setActiveView} />
            <main className="container mx-auto px-4 py-8 relative z-10">
                <div key={activeView} className="animate-neural-reveal">
                    {renderView()}
                </div>
            </main>
            <CreationTray 
                images={trayImages} 
                onRemove={handleRemoveFromTray} 
                t={t} 
                onImageClick={setFullscreenTrayImageIndex} 
            />
            <Footer t={t} />

            {fullscreenTrayImageIndex !== null && (
                <FullscreenPreview
                    images={trayImages}
                    currentIndex={fullscreenTrayImageIndex}
                    onClose={() => setFullscreenTrayImageIndex(null)}
                    onPrev={() => setFullscreenTrayImageIndex(prev => (prev! - 1 + trayImages.length) % trayImages.length)}
                    onNext={() => setFullscreenTrayImageIndex(prev => (prev! + 1) % trayImages.length)}
                />
            )}
        </div>
    );
}

export default App;