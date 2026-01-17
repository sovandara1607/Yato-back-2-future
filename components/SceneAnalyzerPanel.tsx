
import React, { useState, useRef, useEffect } from 'react';
import { translations } from '../lib/i18n';
import { analyzeImageForPrompt } from '../services/geminiService';
import { ImageUploadPanel } from './ImageUploadPanel';
import { CloseIcon } from './icons/CloseIcon';
import { SparklesIcon } from './icons/SparklesIcon';

interface SceneAnalyzerPanelProps {
    isOpen: boolean;
    onClose: () => void;
    onAppendPrompt: (prompt: string) => void;
    onReplacePrompt: (prompt: string) => void;
    t: typeof translations.en;
}

export const SceneAnalyzerPanel: React.FC<SceneAnalyzerPanelProps> = ({ isOpen, onClose, onAppendPrompt, onReplacePrompt, t }) => {
    const [image, setImage] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [generatedPrompt, setGeneratedPrompt] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [focusAspects, setFocusAspects] = useState<string[]>([]);
    const promptTextareaRef = useRef<HTMLTextAreaElement>(null);
    
    useEffect(() => {
        if (!isOpen) {
            setImage(null);
            setIsLoading(false);
            setGeneratedPrompt('');
            setError(null);
            setFocusAspects([]);
        }
    }, [isOpen]);

    if (!isOpen) return null;
    
    const handleImageUpload = (files: FileList | null) => {
        if (!files || files.length === 0) return;
        setError(null);
        setGeneratedPrompt('');

        const file = files[0];
        const reader = new FileReader();
        reader.onload = (e) => {
            const base64 = (e.target?.result as string).split(',')[1];
            if (base64) setImage(base64);
        };
        reader.readAsDataURL(file);
    };

    const handleAnalyze = async () => {
        if (!image) return;
        setIsLoading(true);
        setError(null);
        try {
            const prompt = await analyzeImageForPrompt(image, focusAspects);
            setGeneratedPrompt(prompt);
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Analysis failed.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleToggleAspect = (aspectKey: string) => {
        setFocusAspects(prev =>
            prev.includes(aspectKey) ? prev.filter(a => a !== aspectKey) : [...prev, aspectKey]
        );
    };

    const suggestions = [
        { key: 'Fashion', label: t.suggestionFashion },
        { key: 'Hairstyle', label: t.suggestionHairstyle },
        { key: 'Pose & Action', label: t.suggestionPoseAction },
        { key: 'Background', label: t.suggestionBackground },
        { key: 'Composition', label: t.suggestionComposition },
        { key: 'Lighting', label: t.suggestionLighting },
        { key: 'Overall Style', label: t.suggestionOverallStyle },
        { key: 'Color Palette', label: t.suggestionColorPalette },
        { key: 'Editing & Effects', label: t.suggestionEditingEffects },
    ];

    const y2kInputClass = "w-full bg-black/40 border border-cyan-400/30 rounded-lg p-4 text-cyan-200 font-mono text-sm shadow-inner resize-none focus:outline-none focus:border-pink-500/50";

    return (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-[100] flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
            <div className="relative w-full max-w-2xl p-6 md:p-8 flex flex-col gap-6 holo-panel border-2 border-cyan-500/40" onClick={(e) => e.stopPropagation()}>
                <div className="flex justify-between items-center border-b border-cyan-500/20 pb-4">
                    <div className="flex items-center gap-3">
                        <div className="w-3 h-3 rounded-full bg-red-500 animate-pulse"></div>
                        <h2 className="text-xl font-mono font-bold text-cyan-300 uppercase tracking-widest">
                            {isLoading ? 'ANALYZING SIGNAL...' : 'CLONE NO JUTSU: SCANNER'}
                        </h2>
                    </div>
                    <button onClick={onClose} className="p-1 text-pink-400 hover:text-white rounded-full transition-all">
                        <CloseIcon className="w-6 h-6" />
                    </button>
                </div>

                {!generatedPrompt && !isLoading && (
                    <>
                        <ImageUploadPanel
                            images={image ? [image] : []}
                            onUpload={handleImageUpload}
                            onRemove={() => setImage(null)}
                            t={t}
                            maxImages={1}
                            displayStyle="y2k"
                        />
                         <div className="flex flex-col gap-4">
                            <h3 className="font-mono text-cyan-200/70 text-xs uppercase tracking-tighter">{t.analyzeFocusTitle}</h3>
                            <div className="flex flex-wrap gap-2">
                                {suggestions.map((s) => (
                                    <button
                                        key={s.key}
                                        onClick={() => handleToggleAspect(s.key)}
                                        className={`px-3 py-1.5 text-[10px] font-mono font-bold rounded-md border transition-all duration-300 uppercase
                                            ${focusAspects.includes(s.key)
                                                ? 'bg-pink-500/40 border-pink-500 text-white shadow-[0_0_10px_rgba(236,72,153,0.3)]'
                                                : 'bg-cyan-500/5 border-cyan-500/20 text-cyan-200/60 hover:border-cyan-400 hover:text-cyan-200'
                                        }`}
                                    >
                                       {s.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {image && (
                            <button
                                type="button"
                                onClick={handleAnalyze}
                                className="w-full inline-flex items-center justify-center font-bold text-lg rounded-full py-4 text-white y2k-generate-button uppercase tracking-widest"
                            >
                                <SparklesIcon className="w-5 h-5 mr-3" />
                                Initiate Scan
                            </button>
                        )}
                    </>
                )}

                {isLoading && (
                    <div className="w-full aspect-video flex flex-col items-center justify-center gap-6 relative overflow-hidden bg-black/60 rounded-xl border border-cyan-500/20">
                        <div className="scanning-line"></div>
                        <div className="relative w-48 h-48 rounded-full border-2 border-pink-500/30 overflow-hidden flex items-center justify-center p-2">
                            {image && <img src={`data:image/jpeg;base64,${image}`} className="w-full h-full object-cover rounded-full opacity-60 blur-sm scale-110" alt="Scanning" />}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-32 h-32 border-4 border-cyan-400/40 border-t-cyan-400 rounded-full animate-spin"></div>
                            </div>
                        </div>
                        <p className="font-pixel text-[10px] text-cyan-300 animate-pulse tracking-[0.2em]">DECODING NEURAL PATTERNS...</p>
                    </div>
                )}
                
                {generatedPrompt && !isLoading && (
                    <div className="flex flex-col gap-6 animate-fade-in">
                        <div className="relative">
                            <textarea
                                ref={promptTextareaRef}
                                readOnly
                                value={generatedPrompt}
                                className={`${y2kInputClass} h-48`}
                                aria-label="Decoded Prompt"
                            />
                            <div className="absolute bottom-2 right-2 text-[8px] font-mono text-cyan-500/50 uppercase">Neural Copy Confirmed</div>
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <button onClick={() => onAppendPrompt(generatedPrompt)} className="flex-1 py-3 font-mono font-bold rounded-lg border border-cyan-500 text-cyan-300 hover:bg-cyan-500/10 transition-all uppercase text-sm tracking-tight">
                                {t.appendPromptButton}
                            </button>
                            <button onClick={() => onReplacePrompt(generatedPrompt)} className="flex-1 py-3 font-mono font-bold rounded-lg bg-pink-600 text-white hover:bg-pink-500 shadow-lg shadow-pink-500/30 transition-all uppercase text-sm tracking-tight">
                                {t.replacePromptButton}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};
