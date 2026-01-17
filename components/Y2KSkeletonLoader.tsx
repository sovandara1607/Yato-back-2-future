import React from 'react';

interface Y2KSkeletonLoaderProps {
    className?: string;
    message?: string | null;
}

export const Y2KSkeletonLoader: React.FC<Y2KSkeletonLoaderProps> = ({ className = '', message = 'LOADING...' }) => {
    return (
        <div className={`relative w-full h-full bg-indigo-950/80 overflow-hidden flex flex-col items-center justify-center text-center p-6 ${className}`}>
            {/* Pulsing Grid Background */}
            <div className="absolute inset-0 opacity-20" 
                 style={{ 
                     backgroundImage: 'linear-gradient(rgba(0,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,255,0.2) 1px, transparent 1px)',
                     backgroundSize: '20px 20px' 
                 }} 
            />
            
            <div className="ai-scan-line"></div>

            {message && (
                <div className="relative z-10 w-full max-w-[80%] space-y-4">
                    <p className="font-mono text-[10px] sm:text-xs text-cyan-300 animate-pulse tracking-[0.2em] uppercase">
                        {message}
                    </p>
                    <div className="w-full h-1 bg-black/50 overflow-hidden rounded-full">
                        <div className="h-full bg-gradient-to-r from-cyan-400 to-pink-500 w-full animate-gradient-shift" style={{ backgroundSize: '200% 100%' }}></div>
                    </div>
                    <div className="flex justify-center gap-1 opacity-50">
                        {[...Array(5)].map((_, i) => (
                            <div key={i} className="w-1 h-1 bg-cyan-400 animate-pulse" style={{ animationDelay: `${i * 0.2}s` }} />
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
};