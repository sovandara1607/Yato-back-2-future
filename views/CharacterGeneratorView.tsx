import React, { useState, useRef, useEffect } from 'react';
import { ResultPanel } from '../components/ResultPanel';
import { SparklesIcon } from '../components/icons/SparklesIcon';
import { Loader } from '../components/Loader';
import { translations } from '../lib/i18n';
import { Y2KErrorDisplay } from '../components/Y2KErrorDisplay';
import { SceneAnalyzerPanel } from '../components/SceneAnalyzerPanel';
import { generateCharacter, AspectRatio } from '../services/geminiService';
import { FullscreenPreview } from '../components/FullscreenPreview';
import { ImageUploadPanel } from '../components/ImageUploadPanel';
import { CloneIcon } from '../components/icons/CloneIcon';
import { CharacterEditorPanel } from '../components/CharacterEditorPanel';
import { HistoryIcon } from '../components/icons/HistoryIcon';
import { PromptHelper } from '../components/PromptHelper';
import { PromptEnhancer } from '../components/PromptEnhancer';

interface CharacterGeneratorViewProps {
    t: typeof translations.en;
    trayImages: string[];
    onAddToTray: (image: string) => void;
}

export type Scenario = 'default' | 'multi_angle_separate' | 'multi_angle_composite' | 'character_sheet_from_photo';

export const CharacterGeneratorView: React.FC<CharacterGeneratorViewProps> = ({ t, trayImages, onAddToTray }) => {
    const [prompt, setPrompt] = useState('');
    const [referenceImages, setReferenceImages] = useState<string[]>([]);
    const [numberOfImages, setNumberOfImages] = useState(1);
    const [numberOfSubjects, setNumberOfSubjects] = useState(1);
    const [aspectRatio, setAspectRatio] = useState<AspectRatio>('3:4');
    const [transparentBg, setTransparentBg] = useState(false);
    const [generatedImages, setGeneratedImages] = useState<(string | null)[] | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [fullscreenIndex, setFullscreenIndex] = useState<number | null>(null);
    const [isAnalyzerOpen, setIsAnalyzerOpen] = useState(false);
    const [isEditorOpen, setIsEditorOpen] = useState(false);
    const [editingImage, setEditingImage] = useState<{ image: string; index: number } | null>(null);
    const [promptHistory, setPromptHistory] = useState<string[]>([]);
    const [isHistoryOpen, setIsHistoryOpen] = useState(false);
    const [activeScenario, setActiveScenario] = useState<Scenario>('default');

    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const historyRef = useRef<HTMLDivElement>(null);

    const PROMPT_HISTORY_KEY = 'b2f_promptHistory';
    const MAX_HISTORY_SIZE = 15;

    useEffect(() => {
        try {
            const storedHistory = localStorage.getItem(PROMPT_HISTORY_KEY);
            if (storedHistory) setPromptHistory(JSON.parse(storedHistory));
        } catch (error) { console.error(error); }
    }, []);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (historyRef.current && !historyRef.current.contains(event.target as Node)) {
                setIsHistoryOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);
    
    const saveHistory = (newHistory: string[]) => {
        try {
            localStorage.setItem(PROMPT_HISTORY_KEY, JSON.stringify(newHistory));
            setPromptHistory(newHistory);
        } catch (error) { console.error(error); }
    };

    const handleClearHistory = (e: React.MouseEvent) => {
        e.stopPropagation();
        saveHistory([]);
        setIsHistoryOpen(false);
    };

    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
        }
    }, [prompt]);
    
    const aspectRatios: { value: AspectRatio; label: string }[] = [
        { value: '3:4', label: 'Portrait' },
        { value: '1:1', label: 'Square' },
        { value: '4:3', label: 'Landscape' },
    ];

    const handleGenerate = async () => {
        if (numberOfImages < 1 || numberOfImages > 6 || numberOfSubjects < 1 || numberOfSubjects > 6) {
            setError("Check subject and image amounts (1-6).");
            return;
        }
        if (!prompt.trim() && referenceImages.length === 0) {
            setError(t.errorEmptyPrompt);
            return;
        }

        if (prompt.trim()) {
            const newHistory = [prompt.trim(), ...promptHistory.filter(p => p.toLowerCase() !== prompt.trim().toLowerCase())].slice(0, MAX_HISTORY_SIZE);
            saveHistory(newHistory);
        }

        setError(null);
        setIsLoading(true);
        setGeneratedImages(null);

        try {
            const images = await generateCharacter(prompt, referenceImages, aspectRatio, numberOfImages, { transparentBg, numberOfSubjects });
            setGeneratedImages(images);
        } catch (err: any) {
            setError(err.message || 'Transmission error.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleImageUpload = (files: FileList | null | string) => {
        if (!files) return;
        if (typeof files === 'string') {
            if (referenceImages.length < 6) setReferenceImages(prev => [...prev, files]);
            else setError(t.errorMaxImages);
        } else {
            const newImages: string[] = [];
            Array.from(files).forEach(file => {
                if (referenceImages.length + newImages.length >= 6) return;
                const reader = new FileReader();
                reader.onload = (e) => {
                    const base64 = (e.target?.result as string).split(',')[1];
                    if (base64) {
                        newImages.push(base64);
                        if (newImages.length === files.length) setReferenceImages(prev => [...prev, ...newImages].slice(0, 6));
                    }
                };
                reader.readAsDataURL(file);
            });
        }
    };
    
    const handleSetScenario = (scenarioKey: Exclude<Scenario, 'default'>) => {
        const newScenario = activeScenario === scenarioKey ? 'default' : scenarioKey;
        const triggers = {
            multi_angle_separate: "[Multi-Angle Shot]",
            multi_angle_composite: "[Multi-Angle Composite]",
            character_sheet_from_photo: "[Character Sheet from Photo]",
        };
    
        let newPrompt = prompt;
        Object.values(triggers).forEach(trigger => {
            newPrompt = newPrompt.replace(new RegExp(trigger.replace(/\[/g, '\\[').replace(/\]/g, '\\]'), 'g'), '').trim();
        });
    
        if (newScenario === 'multi_angle_separate') { setNumberOfImages(4); newPrompt = `${newPrompt} ${triggers.multi_angle_separate}`.trim(); }
        else if (newScenario === 'multi_angle_composite') { setNumberOfImages(1); newPrompt = `${newPrompt} ${triggers.multi_angle_composite}`.trim(); }
        else if (newScenario === 'character_sheet_from_photo') { setNumberOfImages(1); newPrompt = `${newPrompt} ${triggers.character_sheet_from_photo}`.trim(); }
        
        setPrompt(newPrompt);
        setActiveScenario(newScenario);
    };

    const showResultsLayout = isLoading || generatedImages;

    return (
        <div className="animate-fade-in w-full">
            <Y2KErrorDisplay message={error} onClose={() => setError(null)} title="NEURAL DESYNC" />
            <SceneAnalyzerPanel isOpen={isAnalyzerOpen} onClose={() => setIsAnalyzerOpen(false)} onAppendPrompt={p => setPrompt(prev => prev ? `${prev}, ${p}` : p)} onReplacePrompt={setPrompt} t={t} />
            <CharacterEditorPanel isOpen={isEditorOpen} onClose={() => setIsEditorOpen(false)} sourceImage={editingImage?.image || null} onAddToTray={onAddToTray} onAcceptEdit={img => setGeneratedImages(prev => { const n = [...(prev||[])]; if(editingImage) n[editingImage.index] = img; return n; })} t={t} />

            <div className={showResultsLayout ? "grid grid-cols-1 xl:grid-cols-5 gap-8 items-start" : "max-w-4xl mx-auto"}>
                <div className={showResultsLayout ? "xl:col-span-3" : "w-full"}>
                    <div className="holo-panel flex flex-col">
                        <div className="flex items-center justify-between px-6 py-4 bg-black/40 border-b border-cyan-400/20">
                            <div className="flex items-center gap-3">
                                <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
                                <h2 className="text-xl font-mono font-bold text-cyan-300 uppercase tracking-widest">{t.describeTitle}</h2>
                            </div>
                            <div className="flex gap-2">
                                <PromptEnhancer prompt={prompt} onEnhanced={setPrompt} label="POLISH PROMPT" />
                                <button onClick={() => setIsAnalyzerOpen(true)} className="px-3 py-1.5 bg-pink-600/20 text-pink-300 rounded-full border border-pink-500/30 text-[10px] font-mono hover:bg-pink-600/40 transition-all flex items-center gap-2">
                                    <CloneIcon className="w-3 h-3" /> SCANNER
                                </button>
                            </div>
                        </div>
                        
                        <div className="p-6 flex flex-col gap-6">
                            <textarea
                                ref={textareaRef}
                                className="w-full bg-black/40 border border-cyan-400/30 rounded-xl p-6 text-cyan-100 font-mono text-sm min-h-[160px] focus:outline-none focus:border-pink-500/50 shadow-inner transition-all"
                                value={prompt}
                                onChange={e => setPrompt(e.target.value)}
                                placeholder={t.promptPlaceholder}
                            />
                            
                            <div className="flex justify-between items-center -mt-2">
                                <div className="flex gap-2" ref={historyRef}>
                                    <button onClick={() => setIsHistoryOpen(!isHistoryOpen)} className="p-2 text-cyan-300/50 hover:text-cyan-300 transition-colors"><HistoryIcon className="w-5 h-5"/></button>
                                    {isHistoryOpen && (
                                        <div className="absolute mt-10 w-64 holo-panel p-2 z-50">
                                            <div className="flex justify-between p-2 text-[10px] font-mono"><span>HISTORY</span><button onClick={handleClearHistory} className="text-pink-400">CLEAR</button></div>
                                            <div className="max-h-48 overflow-y-auto">
                                                {promptHistory.map((p, i) => <button key={i} onClick={() => { setPrompt(p); setIsHistoryOpen(false); }} className="w-full text-left p-2 hover:bg-white/5 rounded text-[10px] font-mono truncate">{p}</button>)}
                                            </div>
                                        </div>
                                    )}
                                </div>
                                <p className="text-[10px] font-mono text-indigo-300/60 uppercase tracking-tighter">AI Ready for Deployment</p>
                            </div>

                            <PromptHelper t={t} onAddSuggestion={s => setPrompt(p => p ? `${p}, ${s}` : s)} onSetScenario={handleSetScenario} activeScenario={activeScenario} referenceImageCount={referenceImages.length} />

                            <div className="border-t border-cyan-400/20 pt-6">
                                <h3 className="text-xs font-mono text-cyan-300 mb-4 uppercase tracking-widest opacity-70">Physical References</h3>
                                <ImageUploadPanel images={referenceImages} onUpload={handleImageUpload} onRemove={i => setReferenceImages(p => p.filter((_, idx) => idx !== i))} t={t} maxImages={6} displayStyle="y2k" onUseFromTray={() => setReferenceImages(p => [...p, ...trayImages].slice(0, 6))} trayImageCount={trayImages.length} />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-cyan-400/20 pt-6">
                                <div className="flex flex-col gap-3">
                                    <label className="text-[10px] font-mono text-indigo-300 uppercase">Aspect Framing</label>
                                    <div className="flex gap-2">
                                        {aspectRatios.map(r => (
                                            <button key={r.value} onClick={() => setAspectRatio(r.value)} className={`flex-1 py-2 rounded-lg font-mono text-[10px] font-bold border transition-all ${aspectRatio === r.value ? 'bg-pink-600 border-pink-400 text-white' : 'bg-black/20 border-white/10 text-indigo-300'}`}>{r.label}</button>
                                        ))}
                                    </div>
                                </div>
                                <div className="flex flex-col gap-3">
                                    <label className="text-[10px] font-mono text-indigo-300 uppercase">Subject Matrix (1-6)</label>
                                    <input type="number" min="1" max="6" value={numberOfSubjects} onChange={e => setNumberOfSubjects(parseInt(e.target.value)||1)} className="bg-black/40 border border-cyan-400/30 rounded-lg p-2 text-cyan-200 font-mono text-sm text-center w-full"/>
                                </div>
                                <div className="flex flex-col gap-3">
                                    <label className="text-[10px] font-mono text-indigo-300 uppercase">Result Matrix (1-6)</label>
                                    <input type="number" min="1" max="6" value={numberOfImages} onChange={e => setNumberOfImages(parseInt(e.target.value)||1)} className="bg-black/40 border border-cyan-400/30 rounded-lg p-2 text-cyan-200 font-mono text-sm text-center w-full"/>
                                </div>
                            </div>

                            <button onClick={handleGenerate} disabled={isLoading} className="w-full py-5 rounded-full font-mono font-bold text-lg text-white shadow-2xl y2k-generate-button uppercase tracking-[0.2em] flex items-center justify-center gap-3">
                                {isLoading ? <Loader /> : <SparklesIcon className="w-6 h-6" />}
                                {isLoading ? 'PROCESSING...' : 'INITIALIZE GENERATION'}
                            </button>
                        </div>
                    </div>
                </div>

                {showResultsLayout && (
                    <div className="xl:col-span-2 xl:sticky top-24">
                        <ResultPanel images={generatedImages} isLoading={isLoading} t={t} displayStyle="y2k-hologram" onImageClick={setFullscreenIndex} onRegenerate={handleGenerate} onEdit={i => { setEditingImage({image: generatedImages![i]!, index: i}); setIsEditorOpen(true); }} loadingSkeletonCount={numberOfImages} onAddToTray={onAddToTray} allowDownloadAll={true} />
                        {generatedImages && <button onClick={() => { setGeneratedImages(null); setPrompt(''); setReferenceImages([]); }} className="w-full mt-6 py-3 rounded-full border border-pink-500/50 text-pink-400 font-mono text-xs uppercase hover:bg-pink-500/10 transition-all">Clear Session</button>}
                    </div>
                )}
            </div>

            {fullscreenIndex !== null && (
                <FullscreenPreview images={generatedImages?.filter(i=>!!i) as string[]} currentIndex={fullscreenIndex} onClose={() => setFullscreenIndex(null)} onPrev={() => setFullscreenIndex(p => p! - 1)} onNext={() => setFullscreenIndex(p => p! + 1)} />
            )}
        </div>
    );
};