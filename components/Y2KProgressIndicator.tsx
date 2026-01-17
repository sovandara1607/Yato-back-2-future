import React from 'react';

const AnimatedCheckmarkIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg 
        {...props} 
        xmlns="http://www.w3.org/2000/svg" 
        viewBox="0 0 24 24" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="3" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        className={`animate-checkmark ${props.className || ''}`}
    >
        <path d="M5 13l4 4L19 7" />
    </svg>
);

export const Y2KProgressIndicator: React.FC<{
    labels: string[];
    completedCount: number;
    totalCount: number;
    isGenerating: boolean;
}> = ({ labels, completedCount, totalCount, isGenerating }) => {
    const progressPercentage = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;

    return (
        <div className="font-pixel text-xs text-cyan-300 bg-indigo-900 pixel-border p-4 mb-8 animate-fade-in w-full max-w-2xl mx-auto">
            <div className="flex justify-between items-center mb-3">
                <p className="animate-y2k-glow" style={{color: '#ff00ff'}}>LOADING ERAS</p>
                <p>{Math.round(progressPercentage)}%</p>
            </div>
            
            <div className="w-full bg-black/50 h-5 p-0.5" style={{ imageRendering: 'pixelated', border: '2px solid #ff00ff' }}>
                <div 
                    className="bg-cyan-400 h-full y2k-progress-bar-inner" 
                    style={{ 
                        width: `${progressPercentage}%`,
                        boxShadow: '0 0 5px #0ff',
                        transition: 'width 0.5s ease-in-out'
                    }}
                ></div>
            </div>
            
            <div className="mt-4 text-left grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1">
                {labels.map((label, index) => {
                    let statusClass = 'text-gray-500'; // Pending
                    let prefixContent: React.ReactNode = '□';

                    if (index < completedCount) {
                        statusClass = 'text-green-400'; // Complete
                        prefixContent = <AnimatedCheckmarkIcon className="w-4 h-4 inline-block" />;
                    } else if (index === completedCount && isGenerating) {
                        statusClass = 'text-yellow-300 animate-pulse'; // Processing
                        prefixContent = '►';
                    }

                    return (
                        <p key={index} className={`${statusClass} flex items-center`}>
                           <span className="w-5 inline-flex justify-center items-center mr-2">{prefixContent}</span>
                           <span>{label}</span>
                        </p>
                    );
                })}
            </div>
        </div>
    );
};
