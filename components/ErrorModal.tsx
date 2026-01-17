
import React from 'react';
import { CloseIcon } from './icons/CloseIcon';

interface ErrorModalProps {
    message: string;
    onClose: () => void;
}

export const ErrorModal: React.FC<ErrorModalProps> = ({ message, onClose }) => {
    // Stop propagation to prevent closing modal when clicking inside
    const stopPropagation = (e: React.MouseEvent) => e.stopPropagation();

    return (
        <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in"
            onClick={onClose}
            aria-modal="true"
            role="dialog"
            aria-labelledby="error-modal-title"
        >
            <div 
                className="relative w-full max-w-md bg-white dark:bg-zinc-800 rounded-2xl shadow-2xl p-6 text-center border dark:border-zinc-700"
                onClick={stopPropagation}
            >
                <h2 id="error-modal-title" className="text-2xl font-bold text-red-600 dark:text-red-500 mb-4">
                    An Error Occurred
                </h2>
                <p className="text-gray-700 dark:text-gray-300 mb-6 whitespace-pre-wrap">
                    {message}
                </p>
                <button
                    onClick={onClose}
                    className="px-6 py-2 bg-red-600 text-white font-semibold rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 dark:focus:ring-offset-zinc-800 transition-colors"
                >
                    Close
                </button>
                 <button 
                    onClick={onClose} 
                    className="absolute top-4 right-4 p-2 text-gray-400 hover:bg-gray-100 dark:hover:bg-zinc-700 rounded-full transition-colors"
                    aria-label="Close"
                >
                    <CloseIcon className="w-6 h-6" />
                </button>
            </div>
        </div>
    );
};
