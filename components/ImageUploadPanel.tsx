import React, { useRef, useState } from 'react';
import { translations } from '../lib/i18n';
import { CloseIcon } from './icons/CloseIcon';
import { CameraCapture } from './CameraCapture';
import { CameraIcon } from './icons/CameraIcon';
import { TrayIcon } from './icons/TrayIcon';

interface ImageUploadPanelProps {
    images: string[];
    onUpload: (files: FileList | null | string) => void;
    onRemove: (index: number) => void;
    t: typeof translations.en;
    maxImages?: number;
    displayStyle?: 'grid' | 'polaroid' | 'y2k' | 'scrapbook' | 'journal' | 'glass' | 'notecard';
    noteColor?: string;
    onUseFromTray?: () => void;
    trayImageCount?: number;
}

const UploadIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
    </svg>
);

export const ImageUploadPanel: React.FC<ImageUploadPanelProps> = ({ images, onUpload, onRemove, t, maxImages = 6, displayStyle = 'grid', noteColor = 'bg-orange-100', onUseFromTray, trayImageCount = 0 }) => {
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [isCameraOpen, setIsCameraOpen] = useState(false);

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
            onUpload(e.dataTransfer.files);
            e.dataTransfer.clearData();
        }
    };
    
    const handleCapture = (base64: string) => {
        onUpload(base64);
        setIsCameraOpen(false);
    };
    
    const dropzoneText = maxImages === 1 ? t.dropzoneTitleSingle : t.dropzoneTitle;

    // ... (other display styles remain the same, so they are omitted for brevity) ...

    if (displayStyle === 'y2k') {
        return (
            <div className="flex flex-col items-center justify-center gap-6 py-4">
                {isCameraOpen && <CameraCapture onCapture={handleCapture} onClose={() => setIsCameraOpen(false)} t={t} />}
                <input
                    ref={fileInputRef}
                    type="file"
                    multiple={maxImages > 1}
                    accept="image/png, image/jpeg, image/webp"
                    className="hidden"
                    onChange={(e) => onUpload(e.target.files)}
                />
                {images.length > 0 && (
                     <div className={`grid grid-cols-2 sm:grid-cols-3 gap-6 w-full`}>
                         {images.map((image, index) => (
                             <div key={index} className="relative group w-full">
                                 <div className="p-1.5 bg-gradient-to-br from-cyan-400 to-pink-500 rounded-xl shadow-[0_0_15px_rgba(236,72,153,0.5),0_0_10px_rgba(34,211,238,0.5)] transition-all duration-300 transform group-hover:scale-105">
                                     <div className="bg-indigo-900 p-2 rounded-lg">
                                         <div className="y2k-mosaic-container rounded-md">
                                             <img 
                                                 src={`data:image/jpeg;base64,${image}`} 
                                                 alt={`Reference ${index + 1}`}
                                                 className="w-full aspect-square object-cover rounded-md border-2 border-cyan-400/50" 
                                             />
                                         </div>
                                     </div>
                                 </div>
                                 <button
                                     onClick={() => onRemove(index)}
                                     className="absolute -top-2 -right-2 bg-pink-500 text-white rounded-full p-1.5 transition-all hover:bg-pink-400 z-10 opacity-0 group-hover:opacity-100 shadow-[0_0_10px_rgba(236,72,153,0.8)] border-2 border-indigo-900"
                                     aria-label={`Remove image ${index + 1}`}
                                 >
                                     <CloseIcon className="w-5 h-5" />
                                 </button>
                             </div>
                         ))}
                     </div>
                )}
    
                {images.length < maxImages && (
                    <div className="w-full max-w-sm flex flex-col gap-4">
                        <div
                            className="relative w-full h-40 cursor-pointer group p-1.5 bg-gradient-to-br from-cyan-400/50 to-pink-500/50 rounded-xl hover:from-cyan-400 hover:to-pink-500 transition-all duration-300"
                            onClick={() => fileInputRef.current?.click()}
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                        >
                            <div className={`w-full h-full flex flex-col items-center justify-center text-center transition-colors rounded-lg bg-indigo-900/80 backdrop-blur-sm p-4 border-2 border-dashed ${isDragging ? 'border-pink-400 bg-indigo-800/80' : 'border-cyan-400/50'}`}>
                                <UploadIcon className="w-8 h-8 mx-auto text-cyan-300 mb-2 transition-transform group-hover:scale-110" style={{filter: 'drop-shadow(0 0 5px rgba(34, 211, 238, 0.7))'}} />
                                <p className="text-cyan-200 font-semibold font-mono" style={{textShadow: '0 0 8px rgba(103, 232, 249, 0.5)'}}>{dropzoneText}</p>
                                <p className="text-sm text-indigo-200 mt-1 font-mono">{t.dropzoneSubtitle}</p>
                            </div>
                        </div>
                         <div className="grid grid-cols-2 gap-4">
                             <button 
                                onClick={() => setIsCameraOpen(true)}
                                className="w-full flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-mono font-bold rounded-lg transition-all duration-300 y2k-interactive-scan bg-cyan-500/20 text-cyan-200 hover:bg-cyan-500/40 hover:text-white"
                             >
                                <CameraIcon className="w-5 h-5" />
                                {t.useCamera}
                             </button>
                             <button
                                onClick={onUseFromTray}
                                disabled={!onUseFromTray || trayImageCount === 0}
                                className="w-full flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-mono font-bold rounded-lg transition-all duration-300 y2k-interactive-scan bg-pink-500/20 text-pink-200 hover:bg-pink-500/40 hover:text-white disabled:opacity-40 disabled:cursor-not-allowed"
                             >
                                <TrayIcon className="w-5 h-5" />
                                {t.useFromTray} ({trayImageCount})
                             </button>
                         </div>
                    </div>
                )}
            </div>
        );
    }

    // ... (other display styles remain the same) ...

    // Default grid style
    return (
        <div className="flex flex-col gap-4">
             {isCameraOpen && <CameraCapture onCapture={handleCapture} onClose={() => setIsCameraOpen(false)} t={t} />}
            <div 
                className={`w-full p-6 border-2 border-dashed rounded-lg text-center cursor-pointer transition-colors ${isDragging ? 'border-red-500 bg-red-500/20' : 'border-white/20 bg-white/5 hover:border-red-500/50'}`}
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
            >
                <input
                    ref={fileInputRef}
                    type="file"
                    multiple={maxImages > 1}
                    accept="image/png, image/jpeg, image/webp"
                    className="hidden"
                    onChange={(e) => onUpload(e.target.files)}
                />
                <UploadIcon className="w-10 h-10 mx-auto text-gray-500 mb-2" />
                <p className="text-gray-300 font-semibold">{dropzoneText}</p>
                <p className="text-sm text-gray-400">{t.dropzoneSubtitle}</p>
            </div>
             <div className="grid grid-cols-2 gap-4">
                 <button onClick={() => setIsCameraOpen(true)} className="w-full py-2.5 text-sm font-bold rounded-lg transition-all duration-300 bg-gray-500/20 text-gray-200 hover:bg-gray-500/40 hover:text-white">{t.useCamera}</button>
                 <button onClick={onUseFromTray} disabled={!onUseFromTray || trayImageCount === 0} className="w-full py-2.5 text-sm font-bold rounded-lg transition-all duration-300 bg-gray-500/20 text-gray-200 hover:bg-gray-500/40 hover:text-white disabled:opacity-40">{t.useFromTray} ({trayImageCount})</button>
             </div>

            {images.length > 0 && (
                <div className={`grid gap-4 ${maxImages === 1 ? 'grid-cols-1 justify-items-center' : 'grid-cols-3'}`}>
                    {images.map((image, index) => (
                        <div key={index} className={`relative group ${maxImages === 1 ? 'w-2/3' : 'w-full'}`}>
                            <img 
                                src={`data:image/jpeg;base64,${image}`} 
                                alt={`Reference ${index + 1}`}
                                className="w-full aspect-square object-cover rounded-lg border border-white/10" 
                            />
                            <button
                                onClick={() => onRemove(index)}
                                className="absolute top-1 right-1 bg-black/70 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black"
                                aria-label={`Remove image ${index + 1}`}
                            >
                                <CloseIcon className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
