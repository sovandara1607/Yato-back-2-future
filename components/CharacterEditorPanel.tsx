import React, { useState, useEffect, useRef } from 'react';
import { translations } from '../lib/i18n';
import { editCharacterImage } from '../services/geminiService';
import { CloseIcon } from './icons/CloseIcon';
import { Y2KSkeletonLoader } from './Y2KSkeletonLoader';
import { SparklesIcon } from './icons/SparklesIcon';
import { TrayIcon } from './icons/TrayIcon';
import { RedoIcon } from './icons/RedoIcon';
import { Loader } from './Loader';
import { Y2KErrorDisplay } from './Y2KErrorDisplay';

interface CharacterEditorPanelProps {
    isOpen: boolean;
    onClose: () => void;
    sourceImage: string | null;
    onAddToTray: (image: string) => void;
    onAcceptEdit: (newImage: string) => void;
    t: typeof translations.en;
}

export const CharacterEditorPanel: React.FC<CharacterEditorPanelProps> = ({ isOpen, onClose, sourceImage, onAddToTray, onAcceptEdit, t }) => {
    const [editPrompt, setEditPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [currentImage, setCurrentImage] = useState<string | null>(null);
    const [editedImage, setEditedImage] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [addedToTray, setAddedToTray] = useState(false);

    const textareaRef = useRef<HTMLTextAreaElement>(null);

    useEffect(() => {
        if (isOpen) {
            setCurrentImage(sourceImage);
            setEditedImage(null);
            setError(null);
            setEditPrompt('');
            setAddedToTray(false);
        }
    }, [isOpen, sourceImage]);

    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
        }
    }, [editPrompt]);

    if (!isOpen) {
        return null;
    }

    const handleGenerate = async () => {
        if (!editPrompt.trim() || !currentImage) return;
        setIsLoading(true);
        setError(null);
        setEditedImage(null);
        try {
            const newImage = await editCharacterImage(currentImage, editPrompt);
            if (newImage) {
                setEditedImage(newImage);
            } else {
                throw new Error("The model did not return an image. Please try again.");
            }
        } catch (err) {
            setError(err instanceof Error ? err.message : 'An unknown error occurred.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleReset = () => {
        setCurrentImage(sourceImage);
        setEditedImage(null);
        setError(null);
        setAddedToTray(false);
    };

    const handleAddToTrayClick = () => {
        const imageToAdd = editedImage || currentImage;
        if (imageToAdd) {
            onAddToTray(imageToAdd);
            setAddedToTray(true);
            setTimeout(() => setAddedToTray(false), 2000);
        }
    };

    const handleAccept = () => {
        if (editedImage) {
            onAcceptEdit(editedImage);
            onClose();
        }
    };

    const handleSetAsCurrent = () => {
        if (editedImage) {
            setCurrentImage(editedImage);
            setEditedImage(null);
        }
    };
    
    const y2kInputClass = "w-full bg-indigo-950/50 border-2 border-cyan-400/30 rounded-lg focus:ring-2 focus:ring-pink-500 focus:border-pink-500 sm:text-sm p-3 transition-colors placeholder-indigo-300/50 text-cyan-200 font-mono shadow-inner shadow-black/50 resize-none";

    const ImageDisplay: React.FC<{ image: string | null; alt: string; isLoading?: boolean; title: string; onSetAsCurrent?: () => void; }> = ({ image, alt, isLoading, title, onSetAsCurrent }) => (
        <div className="relative w-full aspect-[3/4]">
            <p className="absolute -top-1 left-2 z-10 font-pixel text-xs text-cyan-200 bg-indigo-950/80 px-2 py-1 rounded">{title}</p>
            <div className="w-full h-full p-1.5 bg-indigo-900/50 y2k-hologram-frame">
                {isLoading ? (
                    <Y2KSkeletonLoader message="APPLYING EDITS..." />
                ) : image ? (
                    <img src={`data:image/jpeg;base64,${image}`} alt={alt} className="w-full h-full object-contain" />
                ) : null}
                <div className="y2k-hologram-scanline"></div>
                {onSetAsCurrent && image && (
                    <button
                        onClick={(e) => { e.stopPropagation(); onSetAsCurrent(); }}
                        className="absolute bottom-2 left-1/2 -translate-x-1/2 z-10 px-3 py-1.5 text-xs font-mono font-bold rounded-full transition-all duration-300 y2k-interactive-scan bg-pink-500/80 text-white hover:bg-pink-500"
                        aria-label={t.useAsNewBaseButton}
                    >
                        {t.useAsNewBaseButton}
                    </button>
                )}
            </div>
        </div>
    );

    return (
        <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
            onClick={onClose}
            aria-modal="true"
            role="dialog"
            aria-labelledby="editor-modal-title"
        >
            <Y2KErrorDisplay message={error} onClose={() => setError(null)} />
            <div
                className="relative w-full max-w-5xl p-4 md:p-6 flex flex-col lg:flex-row gap-6 holo-panel"
                onClick={(e) => e.stopPropagation()}
            >
                <button onClick={onClose} className="absolute top-2 right-2 p-2 text-pink-400 hover:text-white rounded-full transition-colors z-20">
                    <CloseIcon className="w-6 h-6" />
                </button>
                
                {/* Image Display */}
                <div className="flex-1 w-full lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-4 items-center justify-center">
                   <ImageDisplay image={currentImage} alt="Original character" title="Original" />
                   <ImageDisplay image={editedImage} alt="Edited character" isLoading={isLoading} title="Edited" onSetAsCurrent={editedImage ? handleSetAsCurrent : undefined} />
                </div>

                {/* Controls */}
                <div className="flex-shrink-0 w-full lg:w-1/3 flex flex-col gap-4">
                    <h2 id="editor-modal-title" className="text-2xl font-mono font-bold text-cyan-300 animate-y2k-glow">Character Editor</h2>
                    
                    <div className="flex flex-col gap-1">
                        <label htmlFor="edit-prompt" className="font-mono text-cyan-200 text-sm">Describe your change:</label>
                         <textarea
                            ref={textareaRef}
                            id="edit-prompt"
                            rows={3}
                            className={`${y2kInputClass} responsive-textarea`}
                            value={editPrompt}
                            onChange={(e) => setEditPrompt(e.target.value)}
                            placeholder={t.describeChangePlaceholder}
                            disabled={isLoading}
                        />
                    </div>
                    
                    <button
                        type="button"
                        onClick={handleGenerate}
                        disabled={isLoading || !editPrompt.trim()}
                        className="w-full inline-flex items-center justify-center font-bold text-base rounded-full px-6 py-3 text-white disabled:opacity-50 disabled:cursor-not-allowed y2k-generate-button"
                    >
                        {isLoading ? <Loader /> : <SparklesIcon className="w-5 h-5 mr-2" />}
                        {isLoading ? t.applyingChangeButton : t.applyChangeButton}
                    </button>
                    
                    <div className="border-t-2 border-cyan-400/20 my-2"></div>

                     <div className="flex flex-col gap-4">
                        <button
                            onClick={handleAccept}
                            disabled={!editedImage || isLoading}
                            className="w-full font-bold text-base rounded-full px-6 py-2.5 text-white bg-pink-500 hover:bg-pink-600 disabled:opacity-40 y2k-interactive-scan"
                        >
                           {t.acceptAndCloseButton}
                        </button>
                        <div className="grid grid-cols-2 gap-4">
                            <button
                                onClick={handleAddToTrayClick}
                                disabled={!currentImage && !editedImage}
                                className="w-full flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-mono font-bold rounded-lg transition-all duration-300 y2k-interactive-scan bg-cyan-500/20 text-cyan-200 hover:bg-cyan-500/40 hover:text-white disabled:opacity-40"
                            >
                                <TrayIcon className="w-5 h-5" />
                                {addedToTray ? 'Added!' : t.addToTray}
                            </button>
                             <button
                                onClick={handleReset}
                                disabled={isLoading || (!editedImage && currentImage === sourceImage)}
                                className="w-full flex items-center justify-center gap-2 px-3 py-2.5 text-sm font-mono font-bold rounded-lg transition-all duration-300 y2k-interactive-scan bg-pink-500/20 text-pink-200 hover:bg-pink-500/40 hover:text-white disabled:opacity-40"
                            >
                                <RedoIcon className="w-5 h-5 transform -scale-x-100" />
                                {t.resetImageButton}
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};