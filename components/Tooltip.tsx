import React, { useState } from 'react';
import { InfoIcon } from './icons/InfoIcon';

interface TooltipProps {
  text: string;
  children: React.ReactNode;
}

export const Tooltip: React.FC<TooltipProps> = ({ text, children }) => {
  const [isVisible, setIsVisible] = useState(false);

  return (
    <div className="relative flex items-center" onMouseEnter={() => setIsVisible(true)} onMouseLeave={() => setIsVisible(false)}>
      {children}
      {isVisible && (
        <div 
          className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 bg-indigo-950/90 text-cyan-200 text-xs font-mono rounded-lg shadow-lg border-2 border-pink-500/50 z-10 backdrop-blur-sm animate-fade-in"
          role="tooltip"
        >
          {text}
        </div>
      )}
    </div>
  );
};
