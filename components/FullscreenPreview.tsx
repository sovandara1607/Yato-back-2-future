import React, { useState, useEffect, useRef } from 'react';
import { DownloadIcon } from './icons/DownloadIcon';
import { ShareIcon } from './icons/ShareIcon';
import { CloseIcon } from './icons/CloseIcon';
import { handleShare, isShareSupported } from '../lib/shareUtils';
import { RedoIcon } from './icons/RedoIcon';
import { ZoomInIcon } from './icons/ZoomInIcon';
import { AdjustmentsIcon } from './icons/AdjustmentsIcon';
import { EditIcon } from './icons/EditIcon';

interface FullscreenPreviewProps {
    images: string[];
    currentIndex: number;
    onClose: () => void;
    onPrev: () => void;
    onNext: () => void;
    onRegenerate?: (index: number) => void;
    onEdit?: (index: number) => void;
}

interface ImageFilters {
    brightness: number;
    contrast: number;
    saturate: number;
    grayscale: number;
    sepia: number;
}

const defaultFilters: ImageFilters = {
    brightness: 100,
    contrast: 100,
    saturate: 100,
    grayscale: 0,
    sepia: 0,
};

const ArrowButton: React.FC<{ direction: 'left' | 'right'; onClick: (e: React.MouseEvent) => void; }> = ({ direction, onClick }) => (
    <button
        onClick={onClick}
        className={`absolute top-1/2 -translate-y-1/2 p-3 bg-black/50 hover:bg-black/80 text-white rounded-full transition-all duration-300 focus:outline-none focus:ring-4 ring-white/50 z-20
            ${direction === 'left' ? 'left-4' : 'right-4'}`}
        aria-label={direction === 'left' ? 'Previous image' : 'Next image'}
    >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            {direction === 'left' ? <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" /> : <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />}
        </svg>
    </button>
);

export const FullscreenPreview: React.FC<FullscreenPreviewProps> = ({ images, currentIndex, onClose, onPrev, onNext, onRegenerate, onEdit }) => {
    const [zoom, setZoom] = useState(1);
    const [pan, setPan] = useState({ x: 0, y: 0 });
    const [isDragging, setIsDragging] = useState(false);
    const [wasDragging, setWasDragging] = useState(false);
    const [startPoint, setStartPoint] = useState({ x: 0, y: 0 });
    const [filters, setFilters] = useState<ImageFilters>(defaultFilters);
    const [showEditControls, setShowEditControls] = useState(false);
    
    const imageRef = useRef<HTMLImageElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);

    // Reset state when image changes
    useEffect(() => {
        setZoom(1);
        setPan({ x: 0, y: 0 });
        setFilters(defaultFilters);
        setShowEditControls(false);
    }, [currentIndex]);

    // Reset pan when zoom is reset
    useEffect(() => {
        if (zoom === 1) {
            setPan({ x: 0, y: 0 });
        }
    }, [zoom]);

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') onClose();
            if (images.length > 1) {
                 if (event.key === 'ArrowLeft') onPrev();
                 if (event.key === 'ArrowRight') onNext();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [onClose, onPrev, onNext, images.length]);

    const handleContainerClick = (event: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
        if (wasDragging) return;
        if (event.target === event.currentTarget) {
            onClose();
        }
    };

    const handleNavigationClick = (e: React.MouseEvent, action: 'prev' | 'next') => {
        e.stopPropagation();
        if (action === 'prev') onPrev();
        else onNext();
    }

    const getCoords = (e: React.MouseEvent | React.TouchEvent): { x: number, y: number } => {
        if ('touches' in e && e.touches.length > 0) {
            return { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }
        if ('clientX' in e) {
            return { x: e.clientX, y: e.clientY };
        }
        return { x: 0, y: 0 };
    };
    
    const clampPan = (panVal: {x: number, y: number}, zoomVal: number) => {
        if (!imageRef.current || !containerRef.current) {
            return panVal;
        }

        const imgWidth = imageRef.current.clientWidth;
        const imgHeight = imageRef.current.clientHeight;
        const containerWidth = containerRef.current.clientWidth;
        const containerHeight = containerRef.current.clientHeight;

        const scaledWidth = imgWidth * zoomVal;
        const scaledHeight = imgHeight * zoomVal;
        
        const overhangX = Math.max(0, scaledWidth - containerWidth);
        const overhangY = Math.max(0, scaledHeight - containerHeight);

        const maxX = overhangX / 2;
        const minX = -maxX;
        const maxY = overhangY / 2;
        const minY = -maxY;

        return {
            x: Math.max(minX, Math.min(maxX, panVal.x)),
            y: Math.max(minY, Math.min(maxY, panVal.y)),
        };
    };

    const handlePanStart = (e: React.MouseEvent | React.TouchEvent) => {
        if (zoom <= 1) return;
        e.preventDefault();
        const coords = getCoords(e);
        setIsDragging(true);
        setWasDragging(false);
        setStartPoint({ x: coords.x - pan.x, y: coords.y - pan.y });
    };
    
    const handlePanMove = (e: React.MouseEvent | React.TouchEvent) => {
        if (!isDragging || zoom <= 1) return;
        e.preventDefault();
        setWasDragging(true);
        const coords = getCoords(e);
        const newPan = {
            x: coords.x - startPoint.x,
            y: coords.y - startPoint.y,
        };
        setPan(clampPan(newPan, zoom));
    };
    
    const handlePanEnd = (e: React.MouseEvent | React.TouchEvent) => {
        if (isDragging) {
            setIsDragging(false);
        }
    };

    const handleWheel = (e: React.WheelEvent) => {
        e.preventDefault();
        const newZoom = zoom - e.deltaY * 0.005;
        const clampedZoom = Math.max(1, Math.min(3, newZoom));
        
        if (clampedZoom === 1) { // When zooming out to 1x, reset pan
            setZoom(1);
            setPan({ x: 0, y: 0 });
            return;
        }
        if (clampedZoom === zoom) return;

        const rect = (e.currentTarget as HTMLElement).getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const newPanX = mouseX - (mouseX - pan.x) * (clampedZoom / zoom);
        const newPanY = mouseY - (mouseY - pan.y) * (clampedZoom / zoom);

        setZoom(clampedZoom);
        setPan(clampPan({ x: newPanX, y: newPanY }, clampedZoom));
    };

    const applyFiltersToCanvas = (image: HTMLImageElement): HTMLCanvasElement => {
        const canvas = document.createElement('canvas');
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error("Could not get canvas context");
    
        ctx.filter = `brightness(${filters.brightness}%) contrast(${filters.contrast}%) saturate(${filters.saturate}%) grayscale(${filters.grayscale}%) sepia(${filters.sepia}%)`;
        ctx.drawImage(image, 0, 0);
        return canvas;
    };
    
    const handleDownloadWithEdits = async () => {
        const image = new Image();
        image.crossOrigin = 'anonymous';
        image.src = `data:image/jpeg;base64,${currentImage}`;
        image.onload = () => {
            try {
                const canvas = applyFiltersToCanvas(image);
                const link = document.createElement('a');
                link.download = `edited-image-${currentIndex + 1}.jpeg`;
                link.href = canvas.toDataURL('image/jpeg', 1.0);
                link.click();
            } catch (error) {
                console.error("Error creating edited image for download:", error);
                alert("Sorry, there was an error applying the edits for download.");
            }
        };
    };

    const handleShareWithEdits = async () => {
        const image = new Image();
        image.crossOrigin = 'anonymous';
        image.src = `data:image/jpeg;base64,${currentImage}`;
        image.onload = () => {
            try {
                const canvas = applyFiltersToCanvas(image);
                canvas.toBlob(async (blob) => {
                    if (!blob) return alert('Could not process image for sharing.');
                    const file = new File([blob], `edited-image-${currentIndex + 1}.jpeg`, { type: 'image/jpeg' });
                    await handleShare(file, 'Check out this edited image!');
                }, 'image/jpeg', 1.0);
            } catch (error) {
                 console.error("Error creating edited image for sharing:", error);
                 alert("Sorry, there was an error applying the edits for sharing.");
            }
        };
    };
    
    const currentImage = images[currentIndex];
    const canShare = isShareSupported();
    const showNavigation = images.length > 1;
    const cssFilter = `brightness(${filters.brightness}%) contrast(${filters.contrast}%) saturate(${filters.saturate}%) grayscale(${filters.grayscale}%) sepia(${filters.sepia}%)`;

    return (
        <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center cursor-default"
            aria-modal="true"
            role="dialog"
            aria-label="Fullscreen image preview"
        >
            {showNavigation && <ArrowButton direction="left" onClick={(e) => handleNavigationClick(e, 'prev')} />}
            
            <div 
                ref={containerRef}
                className="relative w-full h-full flex items-center justify-center overflow-hidden" 
                role="document"
                onClick={handleContainerClick}
                onMouseMove={handlePanMove}
                onMouseUp={(e) => handlePanEnd(e)}
                onMouseLeave={(e) => isDragging && handlePanEnd(e)}
                onTouchMove={handlePanMove}
                onTouchEnd={(e) => {
                    handlePanEnd(e);
                    handleContainerClick(e);
                }}
                onWheel={handleWheel}
            >
                <div
                    style={{
                        transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
                        transition: isDragging ? 'none' : 'transform 0.1s ease-out',
                        cursor: zoom > 1 ? (isDragging ? 'grabbing' : 'grab') : 'default',
                    }}
                    onMouseDown={handlePanStart}
                    onTouchStart={handlePanStart}
                    onDragStart={(e) => e.preventDefault()}
                >
                     {images.map((imageSrc, index) => (
                        <img
                            key={index}
                            ref={index === currentIndex ? imageRef : null}
                            src={`data:image/jpeg;base64,${imageSrc}`}
                            alt={`Fullscreen preview ${index + 1}`}
                            className={`max-w-[95vw] max-h-[95vh] object-contain rounded-lg shadow-2xl transition-opacity duration-300 ease-in-out ${index === currentIndex ? 'opacity-100' : 'opacity-0 absolute inset-0'}`}
                            style={{ 
                                willChange: 'transform',
                                filter: index === currentIndex ? cssFilter : 'none'
                            }}
                        />
                    ))}
                </div>
            </div>

            {showNavigation && <ArrowButton direction="right" onClick={(e) => handleNavigationClick(e, 'next')} />}

            <button
                onClick={(e) => { e.stopPropagation(); onClose(); }}
                className="absolute top-4 right-4 p-3 bg-black/50 hover:bg-black/80 text-white rounded-full transition-all duration-300 focus:outline-none focus:ring-4 ring-white/50 z-20"
                aria-label="Close preview"
            >
                <CloseIcon className="w-8 h-8" />
            </button>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-20 pointer-events-auto">
                {showEditControls && (
                    <div className="bg-black/60 p-4 rounded-xl mb-2 backdrop-blur-sm animate-fade-in w-72 text-white text-sm" onClick={(e) => e.stopPropagation()}>
                        <div className="grid grid-cols-[auto,1fr,auto] items-center gap-x-3 gap-y-2">
                            {/* Brightness */}
                            <label htmlFor="brightness" className="font-medium">Brightness</label>
                            <input type="range" id="brightness" min="0" max="200" value={filters.brightness} onChange={(e) => setFilters(f => ({ ...f, brightness: +e.target.value }))} className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-white" />
                            <span className="w-10 text-right">{filters.brightness}%</span>
                            
                            {/* Contrast */}
                            <label htmlFor="contrast" className="font-medium">Contrast</label>
                            <input type="range" id="contrast" min="0" max="200" value={filters.contrast} onChange={(e) => setFilters(f => ({ ...f, contrast: +e.target.value }))} className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-white" />
                            <span className="w-10 text-right">{filters.contrast}%</span>

                            {/* Saturation */}
                            <label htmlFor="saturate" className="font-medium">Saturate</label>
                            <input type="range" id="saturate" min="0" max="200" value={filters.saturate} onChange={(e) => setFilters(f => ({ ...f, saturate: +e.target.value }))} className="w-full h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-white" />
                            <span className="w-10 text-right">{filters.saturate}%</span>
                        </div>
                        <div className="mt-3 pt-3 border-t border-white/20 flex justify-between gap-1">
                            <button onClick={() => setFilters(f => ({ ...f, grayscale: 0, sepia: 0 }))} className="px-2 py-1 rounded text-xs hover:bg-white/20 transition-colors">Normal</button>
                            <button onClick={() => setFilters(f => ({ ...f, grayscale: 100, sepia: 0 }))} className="px-2 py-1 rounded text-xs hover:bg-white/20 transition-colors">Grayscale</button>
                            <button onClick={() => setFilters(f => ({ ...f, grayscale: 0, sepia: 100 }))} className="px-2 py-1 rounded text-xs hover:bg-white/20 transition-colors">Sepia</button>
                            <button onClick={() => setFilters(defaultFilters)} className="px-2 py-1 rounded text-xs bg-white/10 hover:bg-white/30 transition-colors">Reset</button>
                        </div>
                    </div>
                )}

                <div className="flex items-center gap-1 bg-black/50 p-2 rounded-full">
                    {onEdit && (
                        <button
                            onClick={(e) => { e.stopPropagation(); onEdit(currentIndex); }}
                            className="p-3 text-white hover:bg-white/20 rounded-full transition-colors"
                            aria-label="Edit image"
                        >
                            <EditIcon className="w-6 h-6" />
                        </button>
                    )}
                    {onRegenerate && (
                        <button
                            onClick={(e) => { e.stopPropagation(); onRegenerate(currentIndex); onClose(); }}
                            className="p-3 text-white hover:bg-white/20 rounded-full transition-colors"
                            aria-label="Regenerate image"
                        >
                            <RedoIcon className="w-6 h-6" />
                        </button>
                    )}
                    <button
                        onClick={(e) => { e.stopPropagation(); handleDownloadWithEdits(); }}
                        className="p-3 text-white hover:bg-white/20 rounded-full transition-colors"
                        aria-label="Download image"
                    >
                        <DownloadIcon className="w-6 h-6" />
                    </button>
                    {canShare && (
                        <button
                            onClick={(e) => { e.stopPropagation(); handleShareWithEdits(); }}
                            className="p-3 text-white hover:bg-white/20 rounded-full transition-colors"
                            aria-label="Share image"
                        >
                            <ShareIcon className="w-6 h-6" />
                        </button>
                    )}
                    <button
                        onClick={(e) => { e.stopPropagation(); setShowEditControls(prev => !prev); }}
                        className={`p-3 text-white rounded-full transition-colors ${showEditControls ? 'bg-white/20' : 'hover:bg-white/20'}`}
                        aria-label="Adjust image"
                        aria-pressed={showEditControls}
                    >
                        <AdjustmentsIcon className="w-6 h-6" />
                    </button>
                    <div className="flex items-center gap-2 p-1">
                        <ZoomInIcon className="w-6 h-6 text-white/70" />
                        <input
                            type="range" min="1" max="3" step="0.1" value={zoom}
                            onChange={(e) => setZoom(parseFloat(e.target.value))}
                            onClick={(e) => e.stopPropagation()}
                            className="w-32 transition-all duration-300 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer accent-white"
                            aria-label="Zoom slider"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};
