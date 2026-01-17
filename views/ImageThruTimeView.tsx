import React, { useState, useMemo } from 'react';
import { generateImagesThruTime, regenerateSingleEraImage } from '../services/geminiService';
import { ImageUploadPanel } from '../components/ImageUploadPanel';
import { ResultPanel } from '../components/ResultPanel';
import { SparklesIcon } from '../components/icons/SparklesIcon';
import { Loader } from '../components/Loader';
import { translations } from '../lib/i18n';
import { FullscreenPreview } from '../components/FullscreenPreview';
import { Y2KErrorDisplay } from '../components/Y2KErrorDisplay';
import { createAndDownloadAlbum } from '../lib/albumUtils';
import { OneByOneOptionsPanel } from '../components/OneByOneOptionsPanel';
import { Y2KProgressIndicator } from '../components/Y2KProgressIndicator';
import { Tooltip } from '../components/Tooltip';
import { InfoIcon } from '../components/icons/InfoIcon';

type Gender = 'male' | 'female' | 'unspecified';
type ThruTimeStep = 'upload' | 'options' | 'results';
type OneByOneStep = 'upload' | 'options' | 'results';
type Mode = 'thruTime' | 'oneByOne';

interface ImageThruTimeViewProps {
    t: typeof translations.en;
    trayImages: string[];
    onAddToTray: (image: string) => void;
}

const StarIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 21.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
    </svg>
);

export const ImageThruTimeView: React.FC<ImageThruTimeViewProps> = ({ t, trayImages, onAddToTray }) => {
    const [mode, setMode] = useState<Mode>('thruTime');
    const [sourceImages, setSourceImages] = useState<string[]>([]);
    const [thruTimeStep, setThruTimeStep] = useState<ThruTimeStep>('upload');
    const [oneByOneStep, setOneByOneStep] = useState<OneByOneStep>('upload');
    
    const [gender, setGender] = useState<Gender>('unspecified');
    const [futureIsMonochrome, setFutureIsMonochrome] = useState(true);
    const [isAggressive, setIsAggressive] = useState(false);
    const [cultureMix, setCultureMix] = useState<string>('none');
    
    const [eraImages, setEraImages] = useState<(string | null)[] | null>(null);
    const [oneByOneImage, setOneByOneImage] = useState<string | null>(null);
    const [selectedEraIndex, setSelectedEraIndex] = useState<number>(0);
    
    const [isGenerating, setIsGenerating] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [fullscreenIndex, setFullscreenIndex] = useState<number | null>(null);
    const [carouselIndex, setCarouselIndex] = useState<number>(0);
    
    const eraLabels = [t.eraAncientKhmer, t.eraCambodia1950s, t.eraCambodia1960s, t.era2000s, t.eraHighschoolY2K, t.era2010s, t.era2020s, t.eraFutureState, t.eraFutureStateCityNight];

    const validEraImages = useMemo(() => eraImages?.filter((img): img is string => !!img) || [], [eraImages]);

    const handleImageClick = (originalIndex: number) => {
        if (!eraImages || !eraImages[originalIndex]) return;

        let filteredIndex = -1;
        let validCount = 0;
        for (let i = 0; i < eraImages.length; i++) {
            if (eraImages[i]) {
                if (i === originalIndex) {
                    filteredIndex = validCount;
                    break;
                }
                validCount++;
            }
        }
        
        if (filteredIndex !== -1) {
            setFullscreenIndex(filteredIndex);
        }
    };

    const handleImageUpload = (files: FileList | null | string) => {
        if (!files) return;
        setError(null);
    
        const processFiles = (fileList: FileList) => {
            const newImages: string[] = [];
            Array.from(fileList).forEach(file => {
                if (sourceImages.length + newImages.length >= 6) {
                    setError(t.errorMaxImagesThruTime);
                    return;
                }
                const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
                if (!allowedTypes.includes(file.type)) {
                    setError(t.errorFileType(file.type));
                    return;
                }
                
                const reader = new FileReader();
                reader.onload = (e) => {
                    const base64 = (e.target?.result as string).split(',')[1];
                    if (base64) {
                        newImages.push(base64);
                        if (newImages.length === fileList.length) {
                           setSourceImages(prev => [...prev, ...newImages].slice(0, 6));
                        }
                    }
                };
                reader.readAsDataURL(file);
            });
        };

        if (typeof files === 'string') { // From camera
            if (sourceImages.length < 6) {
                setSourceImages(prev => [...prev, files]);
            } else {
                setError(t.errorMaxImagesThruTime);
            }
        } else { // From file upload
            processFiles(files);
        }
    };

    const handleRemoveImage = (index: number) => {
        setSourceImages(prev => prev.filter((_, i) => i !== index));
    };

    const handleUseFromTray = () => {
        setSourceImages(prev => [...prev, ...trayImages].slice(0, 6));
    };

    const handleGenerateThruTime = async () => {
        if (sourceImages.length === 0) {
            setError(t.errorMinImageThruTime);
            return;
        }
        
        setCarouselIndex(0);
        setIsGenerating(true);
        setError(null);
        setEraImages(Array(eraLabels.length).fill(null));
        setThruTimeStep('results');

        const onImageGenerated = (index: number, image: string) => {
            setEraImages(prev => {
                if (!prev) return null;
                const newImages = [...prev];
                newImages[index] = image;
                return newImages;
            });
        };

        try {
            await generateImagesThruTime(sourceImages, gender, '3:4', { isMonochrome: futureIsMonochrome, isAggressive: isAggressive, cultureMix }, onImageGenerated);
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
            setThruTimeStep('options'); // Go back to options on error
        } finally {
            setIsGenerating(false);
        }
    };

    const handleRegenerateEra = async (index: number) => {
        if (sourceImages.length === 0) {
            setError(t.errorMinImageThruTime);
            return;
        }
        setError(null);
        setCarouselIndex(index);
    
        setEraImages(prev => {
            if (!prev) return null;
            const newImages = [...prev];
            newImages[index] = null;
            return newImages;
        });
    
        try {
            const newImage = await regenerateSingleEraImage(sourceImages, gender, '3:4', index, { isMonochrome: futureIsMonochrome, isAggressive: isAggressive, cultureMix });
            setEraImages(prev => {
                if (!prev) return null;
                const newImages = [...prev];
                newImages[index] = newImage;
                return newImages;
            });
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
        }
    };

    const handleGenerateOneByOne = async () => {
        if (sourceImages.length === 0) {
            setError(t.errorMinImageThruTime);
            return;
        }
        
        setIsGenerating(true);
        setError(null);
        setOneByOneImage(null);
        setOneByOneStep('results');
    
        try {
            const newImage = await regenerateSingleEraImage(sourceImages, gender, '3:4', selectedEraIndex, { isMonochrome: futureIsMonochrome, isAggressive: isAggressive, cultureMix });
            setOneByOneImage(newImage);
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
            setOneByOneStep('options'); // Go back on error
        } finally {
            setIsGenerating(false);
        }
    };

    const handleStartAgain = () => {
        setSourceImages([]);
        setEraImages(null);
        setOneByOneImage(null);
        setError(null);
        setGender('unspecified');
        setThruTimeStep('upload');
        setOneByOneStep('upload');
        setIsGenerating(false);
        setCarouselIndex(0);
        setCultureMix('none');
        setSelectedEraIndex(0);
    };

    const handleSaveAll = () => {
        if (!eraImages) return;
        eraImages.forEach((base64Image, index) => {
            if (base64Image) {
                const label = eraLabels[index] || `era-${index + 1}`;
                const filename = `${label.toLowerCase().replace(/\s+/g, '-')}.jpeg`;
                const link = document.createElement('a');
                link.href = `data:image/jpeg;base64,${base64Image}`;
                link.download = filename;
                document.body.appendChild(link);
                link.click();
                document.body.removeChild(link);
            }
        });
    };
    
    const handleCreateAlbum = async () => {
        if (!eraImages) return;
        try {
            await createAndDownloadAlbum(eraImages, eraLabels, 'back-2-future-album.jpeg');
        } catch (err) {
            const message = err instanceof Error ? err.message : 'An unknown error occurred.';
            console.error("Failed to create album:", err);
            setError(`Could not create album: ${message}`);
        }
    };

    const genderOptions: { id: Gender; label: string }[] = [
        { id: 'male', label: t.genderMale },
        { id: 'female', label: t.genderFemale },
        { id: 'unspecified', label: t.genderUnspecified },
    ];

    const renderUploadAndGenderStep = (nextStep: 'options') => (
         <div className="holo-panel p-6 md:p-8 flex flex-col gap-6 animate-fade-in">
            <StarIcon className="absolute -top-2 -left-2 w-10 h-10 text-pink-400/80 transform rotate-12" />
            <div className="text-center">
                <h2 className="text-cyan-300 font-mono text-3xl font-bold" style={{textShadow: '0 0 8px rgba(0, 255, 255, 0.5)'}}>{t.imageThruTimeTitle}</h2>
                <p className="text-indigo-200 mt-1">{t.imageThruTimeSubtitle}</p>
            </div>
            <ImageUploadPanel
                images={sourceImages}
                onUpload={handleImageUpload}
                onRemove={handleRemoveImage}
                t={t}
                maxImages={6}
                displayStyle="y2k"
                onUseFromTray={handleUseFromTray}
                trayImageCount={trayImages.length}
            />
            <div className="flex flex-col gap-4 pt-4 border-t border-cyan-400/20">
                <h2 className="text-cyan-300 font-mono text-xl font-bold text-center" style={{textShadow: '0 0 8px rgba(0, 255, 255, 0.5)'}}>{t.genderSelectionTitle}</h2>
                <div className="flex items-center justify-center gap-3 self-center" role="group">
                    {genderOptions.map((option, index) => (
                        <button
                            key={option.id}
                            type="button"
                            onClick={() => setGender(option.id)}
                            className={`px-5 py-2.5 font-mono font-bold rounded-full transition-all duration-300 text-base y2k-interactive-scan ${gender === option.id ? 'bg-pink-500 text-white shadow-lg shadow-pink-500/40' : 'bg-indigo-800/70 text-cyan-200 hover:bg-indigo-700/70'}`}
                            style={{'--animation-order': index} as React.CSSProperties}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>
            </div>
             <div className="flex flex-col items-center gap-4 mt-2">
                 <button
                    type="button"
                    onClick={() => mode === 'thruTime' ? setThruTimeStep(nextStep) : setOneByOneStep(nextStep)}
                    disabled={sourceImages.length === 0}
                    className="w-full max-w-xs font-bold text-lg rounded-full px-8 py-3 text-white bg-pink-500 hover:bg-pink-600 focus:outline-none focus:ring-4 focus:ring-pink-500/50 disabled:opacity-40 disabled:cursor-not-allowed transition-all transform hover:scale-105 shadow-lg shadow-pink-500/30 hover:text-cyan-300 hover:[text-shadow:0_0_8px_rgba(103,232,249,0.8)] y2k-interactive-scan"
                    style={{ '--animation-order': 1 } as React.CSSProperties}
                 >
                    {t.nextButton} &rarr;
                 </button>
             </div>
        </div>
    );

    const renderThruTimeContent = () => {
        switch (thruTimeStep) {
            case 'upload':
                return renderUploadAndGenderStep('options');
                
            case 'options':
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
                         <StarIcon className="absolute -bottom-3 -right-3 w-12 h-12 text-cyan-400/70 transform -rotate-12" />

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

                        <div className="flex flex-col gap-3 p-4 bg-black/20 rounded-lg border border-cyan-400/20">
                            <h3 className="font-mono text-cyan-300 text-lg">{t.aggressiveModeTitle}</h3>
                            <label htmlFor="future-monochrome-toggle" className="flex items-center justify-center gap-3 cursor-pointer group">
                                <input
                                    type="checkbox"
                                    id="future-monochrome-toggle"
                                    className="sr-only"
                                    checked={futureIsMonochrome}
                                    onChange={(e) => setFutureIsMonochrome(e.target.checked)}
                                />
                                <div className={`w-10 h-5 flex items-center rounded-full p-1 transition-colors duration-300 ${futureIsMonochrome ? 'bg-pink-500' : 'bg-gray-600'}`}>
                                    <div className={`w-3 h-3 bg-white rounded-full shadow-md transform transition-transform duration-300 ${futureIsMonochrome ? 'translate-x-5' : ''}`}></div>
                                </div>
                                <span className="font-mono text-indigo-200 group-hover:text-white transition-colors">{t.futureMonochrome}</span>
                            </label>
                            <div className="flex items-center justify-center gap-3">
                                <label htmlFor="aggressive-mode-toggle" className="flex items-center gap-3 cursor-pointer group">
                                    <input
                                        type="checkbox"
                                        id="aggressive-mode-toggle"
                                        className="sr-only"
                                        checked={isAggressive}
                                        onChange={(e) => setIsAggressive(e.target.checked)}
                                    />
                                    <div className={`w-10 h-5 flex items-center rounded-full p-1 transition-colors duration-300 ${isAggressive ? 'bg-pink-500' : 'bg-gray-600'}`}>
                                        <div className={`w-3 h-3 bg-white rounded-full shadow-md transform transition-transform duration-300 ${isAggressive ? 'translate-x-5' : ''}`}></div>
                                    </div>
                                    <span className="font-mono text-indigo-200 group-hover:text-white transition-colors">{t.aggressiveModeToggle}</span>
                                </label>
                                <Tooltip text={t.aggressiveModeTooltip}>
                                    <InfoIcon className="w-5 h-5 text-cyan-300/70" />
                                </Tooltip>
                            </div>
                            <p className="text-xs text-indigo-300/70 font-mono">{t.aggressiveModeNote}</p>
                        </div>

                        <div className="flex flex-col gap-3 p-4 bg-black/20 rounded-lg border border-cyan-400/20">
                            <h3 className="font-mono text-cyan-300 text-lg">{t.cultureFusionTitle}</h3>
                            <p className="text-xs text-indigo-300/70 font-mono">{t.cultureFusionNote}</p>
                            <div className="flex flex-wrap items-center justify-center gap-2">
                                {cultureOptions.map((option) => (
                                    <button
                                        key={option.id}
                                        onClick={() => setCultureMix(option.id)}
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


                         <div className="flex flex-col-reverse sm:flex-row items-center justify-center gap-4 mt-2">
                             <button
                                type="button"
                                onClick={() => setThruTimeStep('upload')}
                                className="w-full sm:w-auto font-bold text-lg rounded-full px-8 py-3 bg-transparent border-2 border-pink-500 text-pink-400 hover:bg-pink-500/20 focus:outline-none focus:ring-4 focus:ring-pink-500/50 transition-all hover:scale-105 hover:text-cyan-300 hover:[text-shadow:0_0_8px_rgba(103,232,249,0.8)] y2k-interactive-scan"
                                style={{ '--animation-order': 1 } as React.CSSProperties}
                            >
                               {t.backButton}
                            </button>
                            <button
                                type="button"
                                onClick={handleGenerateThruTime}
                                disabled={isGenerating}
                                className="w-full sm:w-auto font-bold text-lg rounded-full px-8 py-3 text-white bg-pink-500 hover:bg-pink-600 focus:outline-none focus:ring-4 focus:ring-pink-500/50 transition-all transform hover:scale-105 shadow-lg shadow-pink-500/30 hover:text-cyan-300 hover:[text-shadow:0_0_8px_rgba(103,232,249,0.8)] y2k-interactive-scan disabled:opacity-50 disabled:cursor-not-allowed"
                                style={{ '--animation-order': 2 } as React.CSSProperties}
                            >
                               {isGenerating ? <Loader/> : t.generateThruTimeButton}
                            </button>
                         </div>
                    </div>
                );

            case 'results':
                const completedCount = eraImages?.filter(img => img !== null).length ?? 0;
                const allDone = completedCount === eraLabels.length;
                return (
                    <>
                        {(isGenerating || (eraImages && completedCount < eraLabels.length)) && (
                            <Y2KProgressIndicator 
                                labels={eraLabels}
                                completedCount={completedCount}
                                totalCount={eraLabels.length}
                                isGenerating={isGenerating || (eraImages && completedCount < eraLabels.length)}
                            />
                        )}
                        {eraImages && (
                             <>
                                <ResultPanel
                                    images={eraImages}
                                    isLoading={false}
                                    t={t}
                                    labels={eraLabels}
                                    displayStyle="y2k-hologram"
                                    onImageClick={handleImageClick}
                                    onRegenerate={handleRegenerateEra}
                                    currentIndex={carouselIndex}
                                    onCurrentIndexChange={setCarouselIndex}
                                    loadingSkeletonCount={eraLabels.length}
                                    onAlbumCreate={allDone ? handleCreateAlbum : undefined}
                                    onAddToTray={onAddToTray}
                                />
                                <div className="flex flex-col sm:flex-row-reverse items-center justify-center gap-4 mt-8 animate-fade-in">
                                    <button
                                        type="button"
                                        onClick={handleStartAgain}
                                        className="w-full sm:w-auto font-bold text-lg rounded-full px-8 py-3 bg-transparent border-2 border-pink-500 text-pink-400 hover:bg-pink-500/20 focus:outline-none focus:ring-4 focus:ring-pink-500/50 transition-colors hover:scale-105 hover:text-cyan-300 hover:[text-shadow:0_0_8px_rgba(103,232,249,0.8)] y2k-interactive-scan"
                                        style={{ '--animation-order': 1 } as React.CSSProperties}
                                    >
                                       {t.startAgainButton}
                                    </button>
                                    {allDone && (
                                        <button
                                            type="button"
                                            onClick={handleSaveAll}
                                            className="w-full sm:w-auto font-bold text-lg rounded-full px-8 py-3 text-white bg-cyan-500 hover:bg-cyan-600 focus:outline-none focus:ring-4 focus:ring-cyan-500/50 transition-all transform hover:scale-105 shadow-lg shadow-cyan-500/30 hover:text-pink-300 hover:[text-shadow:0_0_8px_rgba(251,154,203,0.8)] y2k-interactive-scan"
                                            style={{ '--animation-order': 2 } as React.CSSProperties}
                                        >
                                           {t.saveAllButton}
                                        </button>
                                    )}
                                </div>
                            </>
                        )}
                    </>
                );
        }
    };
    
    const renderOneByOneContent = () => {
        switch (oneByOneStep) {
            case 'upload':
                return renderUploadAndGenderStep('options');
            case 'options':
                return (
                    <>
                        <OneByOneOptionsPanel
                            t={t}
                            sourceImages={sourceImages}
                            eraLabels={eraLabels}
                            selectedEraIndex={selectedEraIndex}
                            onEraSelect={setSelectedEraIndex}
                            futureIsMonochrome={futureIsMonochrome}
                            onFutureIsMonochromeChange={setFutureIsMonochrome}
                            isAggressive={isAggressive}
                            onIsAggressiveChange={setIsAggressive}
                            cultureMix={cultureMix}
                            onCultureMixChange={setCultureMix}
                        />
                         <div className="flex flex-col-reverse sm:flex-row items-center justify-center gap-4 mt-2">
                             <button
                                type="button"
                                onClick={() => setOneByOneStep('upload')}
                                className="w-full sm:w-auto font-bold text-lg rounded-full px-8 py-3 bg-transparent border-2 border-pink-500 text-pink-400 hover:bg-pink-500/20 focus:outline-none focus:ring-4 focus:ring-pink-500/50 transition-all hover:scale-105 hover:text-cyan-300 hover:[text-shadow:0_0_8px_rgba(103,232,249,0.8)] y2k-interactive-scan"
                            >
                               {t.backButton}
                            </button>
                            <button
                                type="button"
                                onClick={handleGenerateOneByOne}
                                disabled={isGenerating}
                                className="w-full sm:w-auto inline-flex items-center justify-center font-bold text-lg rounded-full px-8 py-3 text-white bg-pink-500 hover:bg-pink-600 focus:outline-none focus:ring-4 focus:ring-pink-500/50 transition-all transform hover:scale-105 shadow-lg shadow-pink-500/30 hover:text-cyan-300 hover:[text-shadow:0_0_8px_rgba(103,232,249,0.8)] y2k-interactive-scan disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                               {isGenerating ? <Loader/> : <SparklesIcon className="w-6 h-6 mr-3" />}
                               {isGenerating ? t.generatingButton : t.generateOneEraButton}
                            </button>
                         </div>
                    </>
                );
            case 'results':
                 return (
                    <>
                        <ResultPanel
                            images={oneByOneImage ? [oneByOneImage] : null}
                            isLoading={isGenerating}
                            t={t}
                            labels={[eraLabels[selectedEraIndex]]}
                            displayStyle="y2k-hologram"
                            onImageClick={() => oneByOneImage && setFullscreenIndex(0)}
                            onRegenerate={handleGenerateOneByOne}
                            loadingSkeletonCount={1}
                            onAddToTray={onAddToTray}
                        />
                        <div className="flex items-center justify-center gap-4 mt-8 animate-fade-in">
                            <button
                                type="button"
                                onClick={handleStartAgain}
                                className="w-full sm:w-auto font-bold text-lg rounded-full px-8 py-3 bg-transparent border-2 border-pink-500 text-pink-400 hover:bg-pink-500/20 focus:outline-none focus:ring-4 focus:ring-pink-500/50 transition-colors hover:scale-105 hover:text-cyan-300 hover:[text-shadow:0_0_8px_rgba(103,232,249,0.8)] y2k-interactive-scan"
                            >
                               {t.startAgainButton}
                            </button>
                        </div>
                    </>
                );
        }
    };


    const fullscreenImages = mode === 'thruTime' ? validEraImages : 
                             (oneByOneImage ? [oneByOneImage] : []);

    return (
        <div className="flex flex-col gap-8 animate-fade-in">
            <Y2KErrorDisplay message={error} onClose={() => setError(null)} title={t.errorBannerTitle} />

            <div className="flex items-center justify-center gap-1 p-1 bg-indigo-900/50 border border-pink-500/30 rounded-full mb-8 max-w-md mx-auto">
                <button
                    onClick={() => setMode('thruTime')}
                    className={`w-1/2 px-4 py-2 text-sm font-mono font-bold rounded-full transition-all duration-300 y2k-interactive-scan ${mode === 'thruTime' ? 'bg-pink-500 text-white shadow-lg shadow-pink-500/30' : 'text-pink-300/80 hover:bg-pink-500/30 hover:text-white'}`}
                    style={{ '--animation-order': 1 } as React.CSSProperties}
                >
                    {t.thruTimeMode}
                </button>
                <button
                    onClick={() => setMode('oneByOne')}
                    className={`w-1/2 px-4 py-2 text-sm font-mono font-bold rounded-full transition-all duration-300 y2k-interactive-scan ${mode === 'oneByOne' ? 'bg-pink-500 text-white shadow-lg shadow-pink-500/30' : 'text-pink-300/80 hover:bg-pink-500/30 hover:text-white'}`}
                    style={{ '--animation-order': 2 } as React.CSSProperties}
                >
                    {t.oneByOneMode}
                </button>
            </div>
            
            {mode === 'thruTime' ? renderThruTimeContent() : renderOneByOneContent()}

            {fullscreenIndex !== null && (
                <FullscreenPreview 
                    images={fullscreenImages}
                    currentIndex={fullscreenIndex}
                    onClose={() => setFullscreenIndex(null)}
                    onPrev={() => setFullscreenIndex(prev => (prev! - 1 + fullscreenImages.length) % fullscreenImages.length)}
                    onNext={() => setFullscreenIndex(prev => (prev! + 1) % fullscreenImages.length)}
                    onRegenerate={(indexInFilteredArray) => {
                       if (mode === 'thruTime') {
                           let originalIndex = -1;
                           let validCount = -1;
                           if (eraImages) {
                               for (let i = 0; i < eraImages.length; i++) {
                                   if (eraImages[i]) {
                                       validCount++;
                                       if (validCount === indexInFilteredArray) {
                                           originalIndex = i;
                                           break;
                                       }
                                   }
                               }
                           }
                           if (originalIndex !== -1) {
                               handleRegenerateEra(originalIndex);
                           }
                       } else if (mode === 'oneByOne') {
                            handleGenerateOneByOne();
                       }
                    }}
                />
            )}
        </div>
    );
};