import React, { useState } from 'react';
import { enhanceUserPrompt } from '../services/geminiService';
import { SparklesIcon } from './icons/SparklesIcon';
import { Loader } from './Loader';

interface PromptEnhancerProps {
    prompt: string;
    onEnhanced: (enhancedPrompt: string) => void;
    label: string;
}

export const PromptEnhancer: React.FC<PromptEnhancerProps> = ({ prompt, onEnhanced, label }) => {
    const [isEnhancing, setIsEnhancing] = useState(false);

    const handleEnhance = async () => {
        if (!prompt || prompt.length < 5) return;
        setIsEnhancing(true);
        try {
            const enhanced = await enhanceUserPrompt(prompt);
            onEnhanced(enhanced);
        } catch (error) {
            console.error("Enhance failed", error);
        } finally {
            setIsEnhancing(false);
        }
    };

    return (
        <button
            type="button"
            onClick={handleEnhance}
            disabled={isEnhancing || prompt.length < 5}
            className={`flex items-center gap-2 px-4 py-2 rounded-full font-mono text-xs font-bold transition-all duration-300 relative overflow-hidden group
                ${isEnhancing 
                    ? 'bg-pink-600/50 text-white cursor-wait' 
                    : 'bg-indigo-900/50 text-cyan-300 border border-cyan-400/30 hover:border-pink-500 hover:text-white hover:bg-pink-500/20'
                }
                disabled:opacity-40 disabled:cursor-not-allowed`}
        >
            {isEnhancing && <div className="ai-scan-line"></div>}
            {isEnhancing ? <Loader /> : <SparklesIcon className="w-3 h-3 group-hover:animate-pulse" />}
            <span>{isEnhancing ? 'ENHANCING...' : label}</span>
        </button>
    );
};