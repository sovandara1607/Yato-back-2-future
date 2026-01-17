
import React, { useState, useRef, useEffect } from 'react';
import { Loader } from './Loader';
import { CloseIcon } from './icons/CloseIcon';
import { translations } from '../lib/i18n';

interface CameraCaptureProps {
    onCapture: (base64: string) => void;
    onClose: () => void;
    t: typeof translations.en;
}

const CaptureIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.91 15.91a4.5 4.5 0 01-6.32-6.32" />
    </svg>
);

const SwitchCameraIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg {...props} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0011.667 0m0 0-3.182-3.182m0-11.667a8.25 8.25 0 00-11.667 0M6.17 6.17l3.182 3.182" />
    </svg>
);

export const CameraCapture: React.FC<CameraCaptureProps> = ({ onCapture, onClose, t }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const streamRef = useRef<MediaStream | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');

    const stopStream = () => {
        if (streamRef.current) {
            streamRef.current.getTracks().forEach(track => track.stop());
            streamRef.current = null;
        }
    };

    useEffect(() => {
        const startStream = async () => {
            stopStream();
            setIsLoading(true);
            setError(null);
            try {
                const stream = await navigator.mediaDevices.getUserMedia({
                    video: { 
                        facingMode: facingMode,
                        width: { ideal: 1280 },
                        height: { ideal: 720 },
                    }
                });
                streamRef.current = stream;
                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }
            } catch (err) {
                console.error("Camera access error:", err);
                setError(t.cameraError);
                setIsLoading(false);
            }
        };

        startStream();

        return () => {
            stopStream();
        };
    }, [facingMode, t.cameraError]);

    const handleCanPlay = () => {
        setIsLoading(false);
    };

    const handleCapture = () => {
        if (videoRef.current && canvasRef.current) {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;

            const context = canvas.getContext('2d');
            if (context) {
                // Flip the image horizontally if it's the user-facing camera
                if (facingMode === 'user') {
                    context.translate(canvas.width, 0);
                    context.scale(-1, 1);
                }
                context.drawImage(video, 0, 0, canvas.width, canvas.height);
                const base64 = canvas.toDataURL('image/jpeg', 0.9).split(',')[1];
                onCapture(base64);
            }
        }
    };

    const handleSwitchCamera = () => {
        setFacingMode(prev => prev === 'user' ? 'environment' : 'user');
    };

    return (
        <div 
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex flex-col items-center justify-center p-4 animate-fade-in"
            aria-modal="true"
            role="dialog"
            aria-label={t.cameraCaptureTitle}
        >
            <div className="relative w-full max-w-2xl aspect-video bg-black rounded-xl overflow-hidden shadow-2xl border-2 border-cyan-500/30">
                <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    onCanPlay={handleCanPlay}
                    className="w-full h-full object-cover"
                    style={{ transform: facingMode === 'user' ? 'scaleX(-1)' : 'scaleX(1)' }}
                />
                <canvas ref={canvasRef} className="hidden" />

                {isLoading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                        <Loader />
                    </div>
                )}
                {error && (
                     <div className="absolute inset-0 flex items-center justify-center bg-black/80 text-center p-4">
                        <p className="text-red-500">{error}</p>
                    </div>
                )}
            </div>

            <div className="mt-6 flex items-center justify-center gap-8 w-full max-w-2xl">
                <button
                    onClick={handleSwitchCamera}
                    disabled={isLoading || !!error}
                    className="p-4 bg-white/10 text-white rounded-full transition-colors hover:bg-white/20 disabled:opacity-50"
                    aria-label={t.cameraSwitchButton}
                >
                    <SwitchCameraIcon className="w-6 h-6" />
                </button>

                <button
                    onClick={handleCapture}
                    disabled={isLoading || !!error}
                    className="p-3 bg-white rounded-full transition-transform hover:scale-105 disabled:opacity-50"
                    aria-label={t.cameraCaptureButton}
                >
                    <div className="w-16 h-16 rounded-full bg-pink-500 border-4 border-white ring-2 ring-pink-500/50"></div>
                </button>

                 <button
                    onClick={onClose}
                    className="p-4 bg-white/10 text-white rounded-full transition-colors hover:bg-white/20"
                    aria-label="Close"
                >
                    <CloseIcon className="w-6 h-6" />
                </button>
            </div>
        </div>
    );
};
