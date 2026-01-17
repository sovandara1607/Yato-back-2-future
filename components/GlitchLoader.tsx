import React from 'react';

interface GlitchLoaderProps {
    message: string | null;
}

export const GlitchLoader: React.FC<GlitchLoaderProps> = ({ message }) => {
    if (!message) {
        return <div className="w-full h-full bg-black/50 y2k-mosaic-container" />;
    }
    return (
        <div className="glitch-loader-wrapper">
            <div className="glitch-loader" data-text={message}>
                {message}
            </div>
        </div>
    );
};
