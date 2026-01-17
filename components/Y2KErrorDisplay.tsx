import React, { useEffect } from 'react';
import { CloseIcon } from './icons/CloseIcon';

interface Y2KErrorDisplayProps {
    message: string | null;
    onClose: () => void;
    title?: string;
}

export const Y2KErrorDisplay: React.FC<Y2KErrorDisplayProps> = ({ message, onClose, title = "SYSTEM ALERT" }) => {
    useEffect(() => {
        if (message) {
            const timer = setTimeout(() => {
                onClose();
            }, 7000); // Auto-dismiss after 7 seconds
            return () => clearTimeout(timer);
        }
    }, [message, onClose]);

    if (!message) {
        return null;
    }

    return (
        <div
            className="fixed top-5 left-1/2 -translate-x-1/2 w-[90vw] max-w-lg bg-red-900/80 text-red-300 border-2 border-red-500/80 rounded-lg shadow-2xl shadow-red-500/30 p-4 z-[100] backdrop-blur-sm animate-fade-in-down y2k-error-banner"
            role="alert"
        >
            <div className="flex items-start gap-4">
                <div className="flex-grow">
                    <h3 className="text-sm font-bold uppercase glitch-text" style={{ textShadow: '0 0 5px #f00, 0 0 2px #f00' }}>{'> '}{title}</h3>
                    <p className="text-xs mt-2 whitespace-pre-wrap">{message}</p>
                </div>
                <button
                    onClick={onClose}
                    className="p-1 text-red-400/80 hover:text-white hover:bg-red-500/30 rounded-full transition-colors flex-shrink-0"
                    aria-label="Close"
                >
                    <CloseIcon className="w-5 h-5" />
                </button>
            </div>
        </div>
    );
};