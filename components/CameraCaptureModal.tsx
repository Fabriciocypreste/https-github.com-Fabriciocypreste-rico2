import React, { useRef, useEffect, useState, useCallback } from 'react';

interface CameraCaptureModalProps {
    onClose: () => void;
    onCapture: (dataUrl: string) => void;
}

const CameraCaptureModal: React.FC<CameraCaptureModalProps> = ({ onClose, onCapture }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [stream, setStream] = useState<MediaStream | null>(null);
    const [error, setError] = useState<string | null>(null);

    const startCamera = useCallback(async () => {
        try {
            const mediaStream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
            setStream(mediaStream);
            if (videoRef.current) {
                videoRef.current.srcObject = mediaStream;
            }
        } catch (err) {
            console.error("Error accessing camera:", err);
            setError("Não foi possível aceder à câmera. Verifique as permissões no seu navegador.");
        }
    }, []);

    const stopCamera = useCallback(() => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            setStream(null);
        }
    }, [stream]);

    useEffect(() => {
        startCamera();
        return () => {
            stopCamera();
        };
    }, [startCamera, stopCamera]);

    const handleCapture = () => {
        if (videoRef.current && canvasRef.current) {
            const video = videoRef.current;
            const canvas = canvasRef.current;
            canvas.width = video.videoWidth;
            canvas.height = video.videoHeight;
            const context = canvas.getContext('2d');
            if (context) {
                context.drawImage(video, 0, 0, video.videoWidth, video.videoHeight);
                const dataUrl = canvas.toDataURL('image/jpeg');
                onCapture(dataUrl);
                onClose();
            }
        }
    };

    return (
        <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 rounded-lg shadow-2xl w-full max-w-2xl p-6 border border-slate-700">
                <h3 className="text-xl font-bold text-[var(--text-headings)] mb-4">Capturar Imagem</h3>
                {error ? (
                    <div className="text-red-500 text-center py-10">{error}</div>
                ) : (
                    <div className="relative">
                        <video ref={videoRef} autoPlay playsInline className="w-full h-auto rounded-md bg-black"></video>
                        <canvas ref={canvasRef} className="hidden"></canvas>
                    </div>
                )}
                <div className="flex justify-between items-center mt-6">
                    <button onClick={onClose} className="btn-secondary">Cancelar</button>
                    <button onClick={handleCapture} disabled={!stream || !!error} className="btn-primary">
                        <i className="fas fa-camera mr-2"></i>Capturar Foto
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CameraCaptureModal;
