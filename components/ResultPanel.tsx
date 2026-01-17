import React, { useState, useEffect } from 'react';
import { translations } from '../lib/i18n';
import { DownloadIcon } from './icons/DownloadIcon';
import { ShareIcon } from './icons/ShareIcon';
import { handleShare, isShareSupported } from '../lib/shareUtils';
import { EditIcon } from './icons/EditIcon';
import { TrayIcon } from './icons/TrayIcon';
import { GlitchLoader } from './GlitchLoader';

interface ResultPanelProps {
    images: (string | null)[] | null;
    isLoading: boolean;
    t: typeof translations.en;
    labels?: string[];
    displayStyle?: 'grid' | 'y2k-hologram' | 'paper' | 'journal' | 'glass' | 'notecard';
    onImageClick?: (index: number) => void;
    onRegenerate?: (index: number) => void;
    onEdit?: (index: number) => void;
    currentIndex?: number;
    onCurrentIndexChange?: (index: number) => void;
    loadingSkeletonCount?: number;
    onAlbumCreate?: () => void;
    onAddToTray?: (image: string) => void;
    imageFormat?: 'jpeg' | 'png';
    allowDownloadAll?: boolean;
}

const CarouselArrow: React.FC<{ direction: 'left' | 'right'; onClick: () => void }> = ({ direction, onClick }) => (
    <button
        onClick={onClick}
        className={`absolute top-1/2 -translate-y-1/2 z-20 p-2.5 rounded-full bg-indigo-950/60 hover:bg-pink-500 text-white backdrop-blur-md transition-all duration-300 focus:outline-none focus:ring-4 ring-cyan-400/50
            shadow-[0_0_15px_rgba(0,255,255,0.2)] border border-cyan-500/30 group
            ${direction === 'left' ? 'left-2' : 'right-2'}`}
        aria-label={direction === 'left' ? 'Previous image' : 'Next image'}
    >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 transform group-hover:scale-110 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
            {direction === 'left' ? <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /> : <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />}
        </svg>
    </button>
);

const HoloProjectorLoader: React.FC<{ message: string }> = ({ message }) => (
    <div className="relative w-full aspect-[3/4] p-1 bg-indigo-950/80 border border-cyan-500/30 shadow-[0_0_30px_rgba(0,255,255,0.2)] flex flex-col items-center justify-center rounded-xl overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/10 to-transparent"></div>
        <div className="ai-scan-line"></div>
        <p className="font-mono text-[10px] sm:text-xs text-cyan-200 z-10 p-6 text-center leading-relaxed max-w-[85%] uppercase tracking-widest animate-pulse">
            {'> '}{message}
        </p>
    </div>
);

export const ResultPanel: React.FC<ResultPanelProps> = ({ 
    images, isLoading, t, labels, displayStyle = 'grid', onImageClick, onRegenerate, onEdit,
    currentIndex: controlledIndex,
    onCurrentIndexChange,
    loadingSkeletonCount = 1,
    onAlbumCreate,
    onAddToTray,
    imageFormat = 'jpeg',
    allowDownloadAll = false,
}) => {
    const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
    const [addedToTray, setAddedToTray] = useState<number | null>(null);
    const [isSyncing, setIsSyncing] = useState(false);

    const [internalIndex, setInternalIndex] = useState(0);
    const isControlled = controlledIndex !== undefined && onCurrentIndexChange;
    const currentIndex = isControlled ? controlledIndex : internalIndex;
    const setCurrentIndex = isControlled ? onCurrentIndexChange ?? setInternalIndex : setInternalIndex;

    useEffect(() => {
        let interval: number | undefined;
        if (isLoading) {
            interval = window.setInterval(() => {
                setCurrentMessageIndex(prev => (prev + 1) % t.generatingMessages.length);
            }, 3500);
        }
        return () => clearInterval(interval);
    }, [isLoading, t.generatingMessages.length]);

    // Trigger sync animation when index changes
    useEffect(() => {
        setIsSyncing(true);
        const timer = setTimeout(() => setIsSyncing(false), 800);
        return () => clearTimeout(timer);
    }, [currentIndex]);

    if (displayStyle === 'y2k-hologram') {
        if (isLoading) {
            return (
                <div className="w-full flex flex-col items-center gap-6 py-4 animate-neural-reveal">
                    <div className="relative w-full max-w-sm">
                        <HoloProjectorLoader message={t.generatingMessages[currentMessageIndex]} />
                    </div>
                </div>
            );
        }
    
        if (images && images.length > 0) {
            const currentImage = images[currentIndex];
            const currentLabel = labels?.[currentIndex] || `Result ${currentIndex + 1}`;
            const extension = imageFormat;
            const mimeType = `image/${extension}`;
            const downloadFilename = `${currentLabel.replace(/\s+/g, '-')}-${currentIndex + 1}.${extension}`;
        
            return (
                <div className="w-full flex flex-col items-center gap-6 py-4 animate-neural-reveal">
                    <div className="relative w-full max-w-sm group">
                        <div 
                            className="relative w-full aspect-[3/4] p-1.5 bg-indigo-950/40 rounded-xl border border-cyan-500/40 shadow-[0_0_40px_rgba(0,255,255,0.15)] transition-all duration-500 overflow-hidden"
                            onClick={() => currentImage && onImageClick?.(currentIndex)}
                            role={currentImage ? "button" : "figure"}
                        >
                            <div className="holo-beam breathing-glow opacity-30"></div>
                            
                            {images.map((image, index) => (
                                <div
                                    key={index}
                                    className={`absolute inset-1.5 transition-all duration-700 ease-out ${index === currentIndex ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'}`}
                                >
                                    {image ? (
                                        <img
                                            src={`data:image/jpeg;base64,${image}`}
                                            alt={labels?.[index] || `Image ${index + 1}`}
                                            className={`w-full h-full object-cover rounded-lg ${isSyncing && index === currentIndex ? 'neural-sync-active' : ''}`}
                                        />
                                    ) : (
                                        <GlitchLoader message="SYNCING..." />
                                    )}
                                </div>
                            ))}
        
                            <div className="absolute top-3 right-3 flex flex-col gap-2 z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                                {onEdit && (
                                    <button onClick={(e) => { e.stopPropagation(); onEdit(currentIndex); }} className="bg-pink-600/90 text-white rounded-full p-2.5 hover:bg-pink-500 shadow-lg border border-white/10 transition-transform active:scale-90">
                                        <EditIcon className="w-4 h-4" />
                                    </button>
                                )}
                                {onAddToTray && currentImage && (
                                    <button onClick={(e) => { e.stopPropagation(); onAddToTray(currentImage); setAddedToTray(currentIndex); setTimeout(() => setAddedToTray(null), 1500); }} className="bg-cyan-600/90 text-white rounded-full p-2.5 hover:bg-cyan-500 shadow-lg border border-white/10 transition-transform active:scale-90">
                                        {addedToTray === currentIndex ? <span className="text-[10px] font-bold">OK</span> : <TrayIcon className="w-4 h-4" />}
                                    </button>
                                )}
                                <a href={`data:${mimeType};base64,${currentImage}`} download={downloadFilename} className="bg-emerald-600/90 text-white rounded-full p-2.5 hover:bg-emerald-500 shadow-lg border border-white/10 transition-transform active:scale-90" onClick={(e) => e.stopPropagation()}>
                                    <DownloadIcon className="w-4 h-4" />
                                </a>
                            </div>
                        </div>
                        {images.length > 1 && (
                            <>
                                <CarouselArrow direction="left" onClick={() => setCurrentIndex((currentIndex - 1 + images.length) % images.length)} />
                                <CarouselArrow direction="right" onClick={() => setCurrentIndex((currentIndex + 1) % images.length)} />
                            </>
                        )}
                    </div>
        
                    <div className="flex flex-col items-center gap-2">
                        <p className="font-mono text-sm text-cyan-300 uppercase tracking-[0.2em] neon-text-flicker">
                            {currentLabel}
                        </p>
                        <div className="flex gap-2">
                            {images.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentIndex(index)}
                                    className={`w-3 h-1 rounded-full transition-all duration-300 ${index === currentIndex ? 'bg-pink-500 w-8 shadow-[0_0_8px_#ec4899]' : 'bg-cyan-500/20 hover:bg-cyan-500/40'}`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            );
        }
    }
    
    return (
        <div className="flex flex-col gap-6 p-6 holo-panel animate-neural-reveal">
            <h2 className="text-xl font-mono font-bold text-cyan-300 neon-text-flicker uppercase tracking-widest">{t.resultTitle}</h2>
            <div className="w-full aspect-square bg-black/40 rounded-lg flex flex-col items-center justify-center border border-cyan-500/20 border-dashed">
                <p className="text-indigo-200/50 font-mono text-[10px] uppercase tracking-tighter">{t.resultPlaceholderTitle}</p>
            </div>
        </div>
    );
};