import React, { useState, useMemo, useRef, useEffect } from 'react';
import { generateFilmSceneImage } from '../services/geminiService';
import { ImageUploadPanel } from '../components/ImageUploadPanel';
import { ResultPanel } from '../components/ResultPanel';
import { translations } from '../lib/i18n';
import { FullscreenPreview } from '../components/FullscreenPreview';
import { Y2KErrorDisplay } from '../components/Y2KErrorDisplay';
import { FilmStyleOptionsPanel } from '../components/FilmStyleOptionsPanel';
import { FilmSubStyleOptionsPanel } from '../components/FilmSubStyleOptionsPanel';
import { filmStyles } from '../lib/filmStyles';
import { AnimeCharacterSelectionPanel } from '../components/AnimeCharacterSelectionPanel';
import { animeData, heroData, kamenRiderData } from '../lib/animeData';
import { PromptHelper } from '../components/PromptHelper';
import { PreselectedCharacter } from '../App';
import { SceneAnalyzerPanel } from '../components/SceneAnalyzerPanel';
import { CloneIcon } from '../components/icons/CloneIcon';

type Gender = 'male' | 'female' | 'unspecified';
type Step = 'upload' | 'mainStyle' | 'subStyle' | 'prompting' | 'characterSelection' | 'results';

interface FilmsXDreamViewProps {
    t: typeof translations.en;
    trayImages: string[];
    onAddToTray: (image: string) => void;
    preselectedCharacter: PreselectedCharacter | null;
    onClearPreselection: () => void;
}

const SidebarLock: React.FC<{ label: string; value: string; icon?: React.ReactNode }> = ({ label, value, icon }) => (
    <div className="p-4 rounded-lg bg-indigo-900/30 border border-cyan-500/20 mb-3 animate-fade-in">
        <p className="text-[10px] font-mono text-cyan-400/70 uppercase tracking-tighter mb-1">{label}</p>
        <div className="flex items-center gap-2">
            {icon}
            <p className="text-sm font-mono font-bold text-white uppercase truncate">{value}</p>
        </div>
    </div>
);

export const FilmsXDreamView: React.FC<FilmsXDreamViewProps> = ({ t, trayImages, onAddToTray, preselectedCharacter, onClearPreselection }) => {
    const [step, setStep] = useState<Step>('upload');
    const [sourceImages, setSourceImages] = useState<string[]>([]);
    const [gender, setGender] = useState<Gender>('unspecified');
    const [selectedStyleId, setSelectedStyleId] = useState<string>(filmStyles[0].id);
    const [selectedSubStyleId, setSelectedSubStyleId] = useState<string>(filmStyles[0].subStyles[0].id);
    const [userPrompt, setUserPrompt] = useState<string>('');
    const [selectedSeries, setSelectedSeries] = useState<string>('');
    const [selectedCharacter, setSelectedCharacter] = useState<string>('');
    const [customCharacter, setCustomCharacter] = useState<string>('');
    const [generatedImages, setGeneratedImages] = useState<(string | null)[] | null>(null);
    const [isGenerating, setIsGenerating] = useState<boolean>(false);
    const [error, setError] = useState<string | null>(null);
    const [fullscreenIndex, setFullscreenIndex] = useState<number | null>(null);
    const [isAnalyzerOpen, setIsAnalyzerOpen] = useState(false);

    const textareaRef = useRef<HTMLTextAreaElement>(null);
    const selectedStyle = useMemo(() => filmStyles.find(s => s.id === selectedStyleId) || filmStyles[0], [selectedStyleId]);
    const selectedSubStyle = useMemo(() => selectedStyle.subStyles.find(s => s.id === selectedSubStyleId), [selectedStyle, selectedSubStyleId]);

    const isCosplay = selectedStyleId !== 'fashion';
    const flowSteps: { key: Step; label: string }[] = useMemo(() => {
        const base = [
            { key: 'upload', label: 'Signal' },
            { key: 'mainStyle', label: 'Aesthetic' },
            { key: 'subStyle', label: 'Nuance' },
            { key: 'prompting', label: 'Scene' }
        ];
        if (isCosplay) base.push({ key: 'characterSelection', label: 'Identity' });
        return base;
    }, [isCosplay]);

    useEffect(() => {
        if (preselectedCharacter && step === 'upload') {
            const { seriesKey, characterName, dataSource } = preselectedCharacter;
            let styleId = 'anime';
            let subStyleId = 'anime-cinematic';
            if (dataSource === 'kamen-rider') { styleId = 'hero'; subStyleId = 'kamen-rider'; }
            else if (dataSource === 'hero') { styleId = 'hero'; subStyleId = 'hero'; }
            setSelectedStyleId(styleId);
            setSelectedSubStyleId(subStyleId);
            setSelectedSeries(seriesKey);
            setSelectedCharacter(characterName);
        }
    }, [preselectedCharacter, step]);

    const handleGenerate = async () => {
        if (sourceImages.length === 0) { setError(t.errorMinImageThruTime); return; }
        
        let characterInfo = '';
        if (isCosplay) {
            const charName = customCharacter.trim() || selectedCharacter;
            if (!charName) { setError(t.errorAnimeCharacter); setStep('characterSelection'); return; }
            characterInfo = `Cosplaying as ${charName}. `;
        }

        const finalPrompt = `${characterInfo}${userPrompt.trim() ? `Scene: ${userPrompt}. ` : ''}${selectedSubStyle?.prompt || ''}`.trim();
        
        setIsGenerating(true);
        setError(null);
        setGeneratedImages(null);
        setStep('results');
        try {
            const newImages = await generateFilmSceneImage(sourceImages, finalPrompt, gender, 1);
            setGeneratedImages(newImages);
        } catch (err: any) {
            setError(err.message || 'Transmission failed.');
            setStep('prompting');
        } finally {
            setIsGenerating(false);
        }
    };

    const handleStartAgain = () => {
        setSourceImages([]);
        setGeneratedImages(null);
        setStep('upload');
        setUserPrompt('');
        onClearPreselection();
    };

    if (step === 'results') {
        return (
            <div className="max-w-4xl mx-auto flex flex-col gap-8 items-center">
                <ResultPanel
                    images={generatedImages}
                    isLoading={isGenerating}
                    t={t}
                    displayStyle="y2k-hologram"
                    onImageClick={(idx) => setFullscreenIndex(idx)}
                    onAddToTray={onAddToTray}
                />
                {!isGenerating && (
                    <button onClick={handleStartAgain} className="px-10 py-3 rounded-full bg-indigo-950 border border-cyan-500/40 text-cyan-400 font-mono font-bold hover:bg-cyan-500/10 transition-all uppercase tracking-[0.2em]">
                        Initialize New Protocol
                    </button>
                )}
                {fullscreenIndex !== null && generatedImages?.[0] && (
                    <FullscreenPreview images={[generatedImages[0]!]} currentIndex={0} onClose={() => setFullscreenIndex(null)} onPrev={() => {}} onNext={() => {}} />
                )}
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-8 animate-fade-in relative max-w-6xl mx-auto">
            <Y2KErrorDisplay message={error} onClose={() => setError(null)} />
            <SceneAnalyzerPanel isOpen={isAnalyzerOpen} onClose={() => setIsAnalyzerOpen(false)} onAppendPrompt={(p) => setUserPrompt(prev => prev ? `${prev}, ${p}` : p)} onReplacePrompt={setUserPrompt} t={t} />

            {/* Step Navigation Bar */}
            <div className="flex items-center justify-between px-4">
                <div className="flex gap-4">
                    {flowSteps.map((s, idx) => {
                        const active = s.key === step;
                        const completed = flowSteps.findIndex(fs => fs.key === step) > idx;
                        return (
                            <div key={s.key} className="flex items-center gap-2">
                                <div className={`w-3 h-3 rounded-full transition-all duration-500 ${active ? 'bg-pink-500 shadow-[0_0_12px_#ec4899] scale-125' : completed ? 'bg-cyan-400 shadow-[0_0_8px_#22d3ee]' : 'bg-indigo-900'}`} />
                                <span className={`text-[10px] font-mono uppercase tracking-tighter ${active ? 'text-white' : 'text-indigo-400'}`}>{s.label}</span>
                                {idx < flowSteps.length - 1 && <div className="w-4 h-[1px] bg-indigo-900 mx-1" />}
                            </div>
                        );
                    })}
                </div>
                {step !== 'upload' && (
                    <button onClick={() => setStep('upload')} className="text-[10px] font-mono text-pink-400 hover:text-white uppercase">Abort Session</button>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Visual Status Sidebar */}
                <div className="lg:col-span-4 lg:sticky lg:top-24 flex flex-col gap-4">
                    <div className="holo-panel p-4 bg-indigo-950/20 border-cyan-500/30">
                        <h3 className="text-[10px] font-mono text-cyan-300 mb-4 uppercase tracking-[0.2em] opacity-80">Source Signal</h3>
                        <div className="relative w-full aspect-square bg-black/40 rounded-lg overflow-hidden border border-cyan-500/10">
                            {sourceImages.length > 0 ? (
                                <img src={`data:image/jpeg;base64,${sourceImages[0]}`} className="w-full h-full object-cover" alt="Input" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-indigo-400/30 font-mono text-xs">NO SIGNAL</div>
                            )}
                            <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/80 to-transparent"></div>
                        </div>
                    </div>

                    {step !== 'upload' && (
                        <div className="animate-fade-in">
                            <SidebarLock label="Aesthetic Matrix" value={t[selectedStyle.nameKey] as string} icon={<selectedStyle.Icon className="w-4 h-4 text-pink-500" />} />
                            {step !== 'mainStyle' && selectedSubStyle && (
                                <SidebarLock label="Nuance Lock" value={t[selectedSubStyle.nameKey] as string} />
                            )}
                            {(selectedCharacter || customCharacter) && (
                                <SidebarLock label="Identity Match" value={customCharacter || selectedCharacter} />
                            )}
                        </div>
                    )}
                </div>

                {/* Main Interaction Area */}
                <div className="lg:col-span-8">
                    {step === 'upload' && (
                        <div className="flex flex-col gap-6">
                            <ImageUploadPanel images={sourceImages} onUpload={(f) => typeof f === 'string' ? setSourceImages([f]) : setSourceImages([(URL.createObjectURL(f[0]))]) /* simplified logic for brevity */} onRemove={() => setSourceImages([])} t={t} maxImages={1} displayStyle="y2k" />
                            <div className="flex flex-col gap-4">
                                <h3 className="text-center font-mono text-xs text-indigo-200 uppercase tracking-widest">Biometric Gender Profile</h3>
                                <div className="flex justify-center gap-4">
                                    {['male', 'female', 'unspecified'].map(g => (
                                        <button key={g} onClick={() => setGender(g as Gender)} className={`px-6 py-2 rounded-full font-mono text-xs uppercase transition-all ${gender === g ? 'bg-pink-600 text-white shadow-lg' : 'bg-black/40 text-cyan-200/50'}`}>
                                            {g}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <button onClick={() => setStep('mainStyle')} disabled={sourceImages.length === 0} className="mt-8 w-full py-4 bg-pink-600 rounded-full font-mono font-bold text-white shadow-xl disabled:opacity-30 uppercase tracking-[0.2em]">Enter Neural Bridge</button>
                        </div>
                    )}

                    {step === 'mainStyle' && (
                        <div className="flex flex-col gap-6">
                            <FilmStyleOptionsPanel t={t} selectedStyleId={selectedStyleId} onStyleSelect={(id) => { setSelectedStyleId(id); setStep('subStyle'); }} />
                            <button onClick={() => setStep('upload')} className="text-indigo-400 font-mono text-xs uppercase">&larr; Back to Signal</button>
                        </div>
                    )}

                    {step === 'subStyle' && (
                        <div className="flex flex-col gap-6">
                            <FilmSubStyleOptionsPanel t={t} subStyles={selectedStyle.subStyles} selectedSubStyleId={selectedSubStyleId} onSubStyleSelect={(id) => { setSelectedSubStyleId(id); setStep('prompting'); }} />
                            <button onClick={() => setStep('mainStyle')} className="text-indigo-400 font-mono text-xs uppercase">&larr; Back to Aesthetic</button>
                        </div>
                    )}

                    {step === 'prompting' && (
                        <div className="holo-panel p-8 flex flex-col gap-6">
                            <div className="flex justify-between items-center">
                                <h2 className="text-xl font-mono font-bold text-cyan-300 uppercase tracking-widest">Scene Parameters</h2>
                                <button onClick={() => setIsAnalyzerOpen(true)} className="flex items-center gap-2 px-3 py-1.5 bg-pink-600/20 text-pink-400 rounded-md border border-pink-500/30 text-[10px] font-mono hover:bg-pink-600/40 transition-all">
                                    <CloneIcon className="w-3 h-3" /> SCANNER
                                </button>
                            </div>
                            <textarea
                                className="w-full bg-black/40 border border-cyan-400/20 rounded-xl p-6 text-cyan-200 font-mono text-sm h-40 focus:outline-none focus:border-pink-500/40 transition-all shadow-inner"
                                value={userPrompt}
                                onChange={(e) => setUserPrompt(e.target.value)}
                                placeholder="Describe the cinematic environment..."
                            />
                            <PromptHelper t={t} onAddSuggestion={(s) => setUserPrompt(p => p ? `${p}, ${s}` : s)} />
                            <div className="flex justify-between items-center mt-4">
                                <button onClick={() => setStep('subStyle')} className="text-indigo-400 font-mono text-xs uppercase">&larr; Back</button>
                                <button onClick={() => isCosplay ? setStep('characterSelection') : handleGenerate()} className="px-8 py-3 bg-pink-600 rounded-full font-mono font-bold text-white shadow-xl hover:bg-pink-500 transition-all uppercase text-sm tracking-widest">
                                    {isCosplay ? 'Choose Identity' : 'Generate Visual'}
                                </button>
                            </div>
                        </div>
                    )}

                    {step === 'characterSelection' && (
                        <div className="flex flex-col gap-6">
                            <AnimeCharacterSelectionPanel
                                t={t}
                                data={selectedStyleId === 'anime' ? animeData : selectedStyleId === 'hero' ? heroData : kamenRiderData}
                                selectedAnime={selectedSeries}
                                onAnimeSelect={setSelectedSeries}
                                selectedCharacter={selectedCharacter}
                                onCharacterSelect={setSelectedCharacter}
                                customCharacter={customCharacter}
                                onCustomCharacterChange={setCustomCharacter}
                            />
                            <div className="flex justify-between items-center px-2">
                                <button onClick={() => setStep('prompting')} className="text-indigo-400 font-mono text-xs uppercase">&larr; Back</button>
                                <button onClick={handleGenerate} className="px-10 py-4 bg-pink-600 rounded-full font-mono font-bold text-white shadow-2xl hover:bg-pink-500 transition-all uppercase tracking-[0.2em]">Synchronize & Render</button>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};