import React, { useState } from 'react';
import { TrayIcon } from './icons/TrayIcon';
import { CloseIcon } from './icons/CloseIcon';
import { translations } from '../lib/i18n';

interface CreationTrayProps {
    images: string[];
    onRemove: (index: number) => void;
    t: typeof translations.en;
    onImageClick: (index: number) => void;
}

export const CreationTray: React.FC<CreationTrayProps> = ({ images, onRemove, t, onImageClick }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <div 
                className={`fixed bottom-0 right-4 transform transition-transform duration-500 ease-in-out ${isOpen ? 'translate-y-0' : 'translate-y-full mt-20'} z-40`}
            >
                <div className="w-96 max-w-[90vw] bg-indigo-950/80 backdrop-blur-lg border-2 border-t-pink-500 border-x-pink-500 border-b-0 rounded-t-2xl shadow-[0_0_20px_rgba(236,72,153,0.5)]">
                    <div className="p-4 border-b border-cyan-400/20 flex justify-between items-center">
                        <h3 className="font-mono font-bold text-cyan-200">Image Tray</h3>
                        <button onClick={() => setIsOpen(false)} className="text-pink-400 hover:text-white transition-colors">
                            <CloseIcon className="w-5 h-5" />
                        </button>
                    </div>
                    <div className="p-4 grid grid-cols-4 gap-3 max-h-48 overflow-y-auto">
                        {images.map((image, index) => (
                            <div 
                                key={index} 
                                className="relative group cursor-pointer"
                                onClick={() => onImageClick(index)}
                            >
                                <img src={`data:image/jpeg;base64,${image}`} alt={`Tray item ${index + 1}`} className="w-full aspect-square object-cover rounded-md border-2 border-cyan-400/50" />
                                <button
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onRemove(index);
                                    }}
                                    className="absolute -top-1.5 -right-1.5 bg-pink-500 text-white rounded-full p-1 transition-all hover:bg-pink-400 z-10 opacity-0 group-hover:opacity-100 shadow-md border-2 border-indigo-900"
                                    aria-label={`Remove image ${index + 1}`}
                                >
                                    <CloseIcon className="w-3 h-3" />
                                </button>
                            </div>
                        ))}
                         {images.length === 0 && (
                            <p className="col-span-4 text-center text-sm font-mono text-indigo-300 py-4">{t.trayEmpty}</p>
                        )}
                    </div>
                </div>
            </div>

            <button
                onClick={() => setIsOpen(!isOpen)}
                className={`fixed bottom-4 right-4 z-50 flex items-center gap-3 px-5 py-3 bg-pink-500 text-white font-mono font-bold rounded-full shadow-lg shadow-pink-500/40 transition-all transform hover:scale-105 y2k-interactive-scan
                    ${isOpen ? 'opacity-0 scale-90 pointer-events-none' : 'opacity-100 scale-100'}`}
                aria-expanded={isOpen}
            >
                <TrayIcon className="w-6 h-6" />
                <span>Tray ({images.length})</span>
            </button>
        </>
    );
};