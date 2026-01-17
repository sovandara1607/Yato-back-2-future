
import React, { useState, useRef, useEffect } from 'react';
import { generatePosterImage, AspectRatio } from '../services/geminiService';
import { ResultPanel } from '../components/ResultPanel';
import { SparklesIcon } from '../components/icons/SparklesIcon';
import { Loader } from '../components/Loader';
import { translations } from '../lib/i18n';
import { ImageUploadPanel } from '../components/ImageUploadPanel';
import { FullscreenPreview } from '../components/FullscreenPreview';
import { Y2KErrorDisplay } from '../components/Y2KErrorDisplay';
import { SceneAnalyzerPanel } from '../components/SceneAnalyzerPanel';
import { PromptHelper } from '../components/PromptHelper';
import { CloneIcon } from '../components/icons/CloneIcon';

interface PosterDesignViewProps {
    t: typeof translations.en;
    trayImages: string[];
    onAddToTray: (image: string) => void;
}

const Y2KPanel: React.FC<{title: string, children: React.ReactNode, note?: string, headerAction?: React.ReactNode }> = ({ title, children, note, headerAction }) => (
    <div className="holo-panel p-6">
        <div className="flex justify-between items-start mb-1">
            <h2 className="text-xl font-mono font-bold text-cyan-300 animate-y2k-glow" style={{textShadow: '0 0 5px currentColor'}}>{title}</h2>
            {headerAction}
        </div>
        {note && <p className="text-sm font-mono text-indigo-200 mb-4">{note}</p>}
        {children}
    </div>
);


const Y2KTextInput: React.FC<{id: string, label: string, value: string, onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void, placeholder: string, rows?: number, type?: string}> = 
({id, label, value, onChange, placeholder, rows, type = 'text'}) => {
    const y2kInputClass = "w-full bg-indigo-950/50 border-2 border-cyan-400/30 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 sm:text-sm p-3 transition-colors placeholder-indigo-300/50 text-cyan-200 font-mono shadow-inner shadow-black/50 resize-none";
    const textareaRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
        }
    }, [value]);

    return (
        <div>
            <label htmlFor={id} className="block text-sm font-mono text-cyan-200 mb-1.5">{label}</label>
            {rows ? (
                <textarea
                    ref={textareaRef}
                    id={id}
                    name={id}
                    rows={1}
                    className={`${y2kInputClass} responsive-textarea`}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                />
            ) : (
                <input
                    type={type}
                    id={id}
                    name={id}
                    className={y2kInputClass}
                    value={value}
                    onChange={(e) => onChange(e as React.ChangeEvent<HTMLInputElement>)}
                    placeholder={placeholder}
                />
            )}
        </div>
    );
};

export const PosterDesignView: React.FC<PosterDesignViewProps> = ({ t, trayImages, onAddToTray }) => {
    const [mainImages, setMainImages] = useState<string[]>([]);
    const [styleReferenceImage, setStyleReferenceImage] = useState<string[]>([]);
    
    const [title, setTitle] = useState('');
    const [subtitle, setSubtitle] = useState('');
    const [bodyText, setBodyText] = useState('');
    const [footerText, setFooterText] = useState('');
    const [ctaText, setCtaText] = useState('');
    const [prompt, setPrompt] = useState('');
    
    const [aspectRatio, setAspectRatio] = useState<AspectRatio>('9:16');
    const [numberOfImages, setNumberOfImages] = useState<number>(1);
    const [generatedImages, setGeneratedImages] = useState<(string | null)[] | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [fullscreenIndex, setFullscreenIndex] = useState<number | null>(null);
    const [isAnalyzerOpen, setIsAnalyzerOpen] = useState(false);
    
    const aspectRatios: { value: AspectRatio; label: string }[] = [
        { value: '9:16', label: 'Portrait' },
        { value: '1:1', label: 'Square' },
        { value: '16:9', label: 'Landscape' },
    ];
    
    const handleAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const value = parseInt(e.target.value, 10);
        if (e.target.value === '') {
             setNumberOfImages(1);
        } else if (!isNaN(value) && value >= 1 && value <= 4) {
            setNumberOfImages(value);
        }
    };

    const handleImageUpload = (files: FileList | null | string, type: 'main' | 'style') => {
        if (!files) return;
        setError(null);

        const targetStateSetter = type === 'main' ? setMainImages : setStyleReferenceImage;
        const currentImages = type === 'main' ? mainImages : styleReferenceImage;
        const maxImages = type === 'main' ? 6 : 1;
        const errorMsg = type === 'main' ? t.errorMaxMainImages : t.errorSingleImage;

        const processFiles = (fileList: FileList) => {
            const newImages: string[] = [];
            Array.from(fileList).forEach(file => {
                if (currentImages.length + newImages.length >= maxImages) {
                    setError(errorMsg); return;
                }
                const allowedTypes = ['image/jpeg', 'image/png', 'image/webp'];
                if (!allowedTypes.includes(file.type)) {
                    setError(t.errorFileType(file.type)); return;
                }
                
                const reader = new FileReader();
                reader.onload = (e) => {
                    const base64 = (e.target?.result as string).split(',')[1];
                    if (base64) {
                        newImages.push(base64);
                        if (newImages.length === fileList.length) {
                           targetStateSetter(prev => [...prev, ...newImages].slice(0, maxImages));
                        }
                    }
                };
                reader.readAsDataURL(file);
            });
        };

        if (typeof files === 'string') { // From camera
            if (currentImages.length < maxImages) {
                targetStateSetter(prev => [...prev, files]);
            } else {
                setError(errorMsg);
            }
        } else { // From file upload
            processFiles(files);
        }
    };

    const handleRemoveImage = (index: number, type: 'main' | 'style') => {
        if (type === 'main') {
            setMainImages(prev => prev.filter((_, i) => i !== index));
        } else {
            setStyleReferenceImage(prev => prev.filter((_, i) => i !== index));
        }
    };
    
    const handleUseFromTray = (type: 'main' | 'style') => {
        if (type === 'main') {
            setMainImages(prev => [...prev, ...trayImages].slice(0, 6));
        } else {
            setStyleReferenceImage(trayImages.slice(0, 1));
        }
    };

    const handleGenerate = async () => {
        setError(null);
        const hasText = [title, subtitle, bodyText, footerText, ctaText, prompt].some(field => field.trim() !== '');
        if (mainImages.length === 0 && !hasText) {
            setError(t.errorEmptyPrompt);
            return;
        }
        setIsLoading(true);
        setGeneratedImages(null);

        try {
            const imageBytesArray = await generatePosterImage(
                mainImages,
                { title, subtitle, body: bodyText, footer: footerText, cta: ctaText },
                prompt,
                styleReferenceImage.length > 0 ? styleReferenceImage[0] : null,
                aspectRatio,
                numberOfImages
            );
            setGeneratedImages(imageBytesArray);
        } catch (err: unknown) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleRegenerateSingle = async (index: number) => {
        const originalImages = [...(generatedImages || [])];
        setError(null);
        setGeneratedImages(prev => {
            if (!prev) return null;
            const newImages = [...prev];
            newImages[index] = null;
            return newImages;
        });
        try {
            const imageBytesArray = await generatePosterImage(
                mainImages,
                { title, subtitle, body: bodyText, footer: footerText, cta: ctaText },
                prompt,
                styleReferenceImage.length > 0 ? styleReferenceImage[0] : null,
                aspectRatio,
                1 // Just one image
            );
            const newImage = imageBytesArray[0];
            setGeneratedImages(prev => {
                if (!prev) return null;
                const newImages = [...prev];
                newImages[index] = newImage;
                return newImages;
            });
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
            setGeneratedImages(originalImages);
        }
    };

    const handleAddSuggestion = (suggestion: string) => {
        setPrompt(prev => {
            const trimmed = prev.trim();
            if (trimmed === '') return suggestion;
            if (trimmed.endsWith(',')) return `${trimmed} ${suggestion}`;
            return `${trimmed}, ${suggestion}`;
        });
    };

    const handleAppendPrompt = (newPrompt: string) => {
        setPrompt(prev => {
            const trimmed = prev.trim();
            if (trimmed === '') return newPrompt;
            if (trimmed.endsWith(',')) return `${trimmed} ${newPrompt}`;
            return `${trimmed}, ${newPrompt}`;
        });
        setIsAnalyzerOpen(false);
    };

    const handleReplacePrompt = (newPrompt: string) => {
        setPrompt(newPrompt);
        setIsAnalyzerOpen(false);
    };

    const validGeneratedImages = generatedImages?.filter((img): img is string => !!img) || [];

    const handleRegenerateFromFullscreen = (indexInFiltered: number) => {
        const imageToRegen = validGeneratedImages[indexInFiltered];
        const originalIndex = generatedImages?.findIndex(img => img === imageToRegen);
        if (originalIndex !== undefined && originalIndex > -1) {
            handleRegenerateSingle(originalIndex);
        }
    };
    
    return (
        <div className="animate-fade-in w-full">
            <Y2KErrorDisplay message={error} onClose={() => setError(null)} title={t.errorBannerTitle} />
            <SceneAnalyzerPanel
                isOpen={isAnalyzerOpen}
                onClose={() => setIsAnalyzerOpen(false)}
                onAppendPrompt={handleAppendPrompt}
                onReplacePrompt={handleReplacePrompt}
                t={t}
            />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                {/* Left Panel: Inputs */}
                <div className="w-full flex flex-col gap-6">
                    <Y2KPanel title={t.posterMainImagesTitle}>
                         <ImageUploadPanel images={mainImages} onUpload={(files) => handleImageUpload(files, 'main')} onRemove={(index) => handleRemoveImage(index, 'main')} t={t} maxImages={6} displayStyle="y2k" onUseFromTray={() => handleUseFromTray('main')} trayImageCount={trayImages.length} />
                    </Y2KPanel>
                    <Y2KPanel title={t.posterStyleImageTitle} note={t.posterStyleImageSubtitle}>
                        <ImageUploadPanel images={styleReferenceImage} onUpload={(files) => handleImageUpload(files, 'style')} onRemove={(index) => handleRemoveImage(index, 'style')} t={t} maxImages={1} displayStyle="y2k" onUseFromTray={() => handleUseFromTray('style')} trayImageCount={trayImages.length} />
                    </Y2KPanel>
                     <Y2KPanel title={t.posterTextContentTitle}>
                        <div className="flex flex-col gap-4">
                            <Y2KTextInput id="title" label={t.posterTitleLabel} value={title} onChange={(e) => setTitle(e.target.value)} placeholder={t.posterTitlePlaceholder} />
                            <Y2KTextInput id="subtitle" label={t.posterSubtitleLabel} value={subtitle} onChange={(e) => setSubtitle(e.target.value)} placeholder={t.posterSubtitlePlaceholder} />
                            <Y2KTextInput id="bodyText" label={t.posterBodyLabel} value={bodyText} onChange={(e) => setBodyText(e.target.value)} placeholder={t.posterBodyPlaceholder} rows={3} />
                            <Y2KTextInput id="footer" label={t.posterFooterLabel} value={footerText} onChange={(e) => setFooterText(e.target.value)} placeholder={t.posterFooterPlaceholder} />
                            <Y2KTextInput id="cta" label={t.posterCtaLabel} value={ctaText} onChange={(e) => setCtaText(e.target.value)} placeholder={t.posterCtaPlaceholder} />
                        </div>
                    </Y2KPanel>
                     <Y2KPanel 
                        title={t.posterPromptTitle}
                        headerAction={
                            <button 
                                onClick={() => setIsAnalyzerOpen(true)}
                                className="flex-shrink-0 flex items-center gap-2 px-3 py-1.5 text-xs font-mono font-bold rounded-full transition-all duration-300 y2k-interactive-scan bg-pink-500/20 text-pink-200 hover:bg-pink-500/40 hover:text-white transform hover:scale-105"
                                aria-label="Analyze an image to generate a prompt"
                            >
                                <CloneIcon className="w-3 h-3" />
                                {t.cloneNoJutsuButton}
                            </button>
                        }
                    >
                        <div className="flex flex-col gap-4">
                            <Y2KTextInput id="prompt" label={t.posterPromptNote} value={prompt} onChange={(e) => setPrompt(e.target.value)} placeholder={t.posterPromptPlaceholder} rows={3} />
                            <PromptHelper t={t} onAddSuggestion={handleAddSuggestion} />
                             <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                                <div>
                                    <label className="block text-sm font-mono text-cyan-200 mb-2">{t.posterAspectRatioTitle}</label>
                                    <div className="flex flex-wrap gap-2">
                                        {aspectRatios.map((ratio, index) => (
                                            <button
                                                key={ratio.value}
                                                onClick={() => setAspectRatio(ratio.value)}
                                                className={`px-3 py-1.5 text-xs font-mono font-semibold rounded-full transition-all duration-300 y2k-interactive-scan ${
                                                    aspectRatio === ratio.value
                                                        ? 'bg-pink-500 text-white shadow-md shadow-pink-500/30'
                                                        : 'bg-cyan-500/20 text-cyan-200 hover:bg-cyan-500/40'
                                                }`}
                                                aria-pressed={aspectRatio === ratio.value}
                                                style={{ '--animation-order': index } as React.CSSProperties}
                                            >
                                                {ratio.label} <span className="opacity-70">{ratio.value}</span>
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <label htmlFor="amount" className="block text-sm font-mono text-cyan-200 mb-2">{t.amountLabel}</label>
                                    <input
                                        type="number"
                                        id="amount"
                                        name="amount"
                                        min="1"
                                        max="4"
                                        value={numberOfImages}
                                        onChange={handleAmountChange}
                                        className="w-full bg-indigo-950/50 border-2 border-cyan-400/30 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 sm:text-sm p-3 transition-colors placeholder-indigo-300/50 text-cyan-200 font-mono shadow-inner shadow-black/50 w-24 text-center"
                                    />
                                </div>
                            </div>
                        </div>
                    </Y2KPanel>
                </div>

                {/* Right Panel: Result */}
                <div className="w-full lg:sticky top-24">
                     <ResultPanel
                        images={generatedImages}
                        isLoading={isLoading}
                        t={t}
                        displayStyle="y2k-hologram"
                        onImageClick={(index) => setFullscreenIndex(index)}
                        onRegenerate={handleRegenerateSingle}
                        loadingSkeletonCount={numberOfImages}
                        onAddToTray={onAddToTray}
                        allowDownloadAll={true}
                    />
                </div>
            </div>
            
             <div className="mt-8 text-center">
                <button
                    type="button"
                    onClick={handleGenerate}
                    disabled={isLoading}
                    className="w-full max-w-md mx-auto inline-flex items-center justify-center font-bold text-lg rounded-full px-8 py-4 text-white disabled:opacity-50 disabled:cursor-not-allowed y2k-generate-button"
                >
                    {isLoading ? <Loader /> : <SparklesIcon className="w-6 h-6 mr-3" />}
                    {isLoading ? t.generatingButton : t.generatePosterButton}
                </button>
           </div>
           {fullscreenIndex !== null && validGeneratedImages.length > 0 && (
                <FullscreenPreview 
                    images={validGeneratedImages}
                    currentIndex={fullscreenIndex}
                    onClose={() => setFullscreenIndex(null)}
                    onPrev={() => setFullscreenIndex(prev => (prev! - 1 + validGeneratedImages.length) % validGeneratedImages.length)}
                    onNext={() => setFullscreenIndex(prev => (prev! + 1) % validGeneratedImages.length)}
                    onRegenerate={handleRegenerateFromFullscreen}
                />
            )}
        </div>
    );
};
