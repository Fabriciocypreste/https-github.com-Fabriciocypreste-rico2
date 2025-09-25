import React, { useState, useEffect, useRef } from 'react';
// FIX: Changed import to a relative path.
import { Banner } from '../types';
import { generateImage, generateVideo, checkVideoStatus } from '../services/geminiService';

interface BannerCustomizationModalProps {
    isOpen: boolean;
    onClose: () => void;
    slides: Banner[];
    onUpdateSlides: (slides: Banner[]) => void;
}

const BannerCustomizationModal: React.FC<BannerCustomizationModalProps> = ({ isOpen, onClose, slides, onUpdateSlides }) => {
    const [type, setType] = useState<'image' | 'video'>('image');
    const [visualPrompt, setVisualPrompt] = useState('');
    const [title, setTitle] = useState('');
    const [text, setText] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [loadingMessage, setLoadingMessage] = useState('');
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [operation, setOperation] = useState<any>(null);
    const pollingIntervalRef = useRef<number | null>(null);
    
    useEffect(() => {
        if (!isOpen) {
            // Reset state when modal closes
            setVisualPrompt('');
            setTitle('');
            setText('');
            setPreviewUrl(null);
            setError(null);
            setIsLoading(false);
            if (pollingIntervalRef.current) clearInterval(pollingIntervalRef.current);
            pollingIntervalRef.current = null;
        }
    }, [isOpen]);
    
    useEffect(() => {
        const poll = async () => {
            if (!operation || operation.done) return;
            try {
                const updatedOperation = await checkVideoStatus(operation);
                setOperation(updatedOperation);
                if (updatedOperation.done) {
                    setLoadingMessage('Vídeo gerado!');
                    if (pollingIntervalRef.current) clearInterval(pollingIntervalRef.current);
                    pollingIntervalRef.current = null;
                    const downloadLink = updatedOperation.response?.generatedVideos?.[0]?.video?.uri;
                    if (downloadLink && process.env.API_KEY) {
                        setPreviewUrl(`${downloadLink}&key=${process.env.API_KEY}`);
                    } else {
                        setError("Falha ao obter URL do vídeo ou chave API não encontrada.");
                    }
                    setIsLoading(false);
                }
            } catch (err) {
                 console.error(err);
                 setError('Ocorreu um erro ao verificar o estado da geração do vídeo.');
                 if (pollingIntervalRef.current) clearInterval(pollingIntervalRef.current);
                 pollingIntervalRef.current = null;
                 setIsLoading(false);
            }
        };
        
        if (operation && !operation.done && !pollingIntervalRef.current) {
            setLoadingMessage('A gerar vídeo... Pode demorar alguns minutos.');
            pollingIntervalRef.current = window.setInterval(poll, 10000);
        }

        return () => {
            if (pollingIntervalRef.current) {
                clearInterval(pollingIntervalRef.current);
            }
        };

    }, [operation]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        setPreviewUrl(null);

        try {
            if (type === 'image') {
                setLoadingMessage('A gerar imagem...');
                const imageUrl = await generateImage(visualPrompt, '16:9');
                setPreviewUrl(imageUrl);
                setIsLoading(false);
            } else {
                setLoadingMessage('A iniciar geração do vídeo...');
                const videoOperation = await generateVideo(visualPrompt);
                setOperation(videoOperation);
            }
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro.');
            setIsLoading(false);
        }
    };
    
    const handleAddToBanner = () => {
        if (!previewUrl) return;

        const newBanner: Banner = {
            id: `banner-${Date.now()}`,
            type,
            src: previewUrl,
            title,
            text,
        };
        onUpdateSlides([...slides, newBanner]);
        onClose();
    };

    if (!isOpen) {
        return null;
    }

    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 transition-opacity duration-300">
            <div className="bg-white dark:bg-slate-900 rounded-lg shadow-2xl max-w-4xl w-full flex flex-col max-h-[90vh] border border-slate-700">
                <div className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-slate-700 flex-shrink-0">
                    <h2 className="text-xl font-bold text-gray-900 dark:text-white">Personalizar Banner</h2>
                    <button onClick={onClose} className="text-gray-500 hover:text-gray-800 dark:hover:text-white text-3xl leading-none">&times;</button>
                </div>

                <div className="flex-grow overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Tipo de Mídia</label>
                            <div className="flex gap-2">
                                <button type="button" onClick={() => setType('image')} className={`flex-1 btn ${type === 'image' ? 'btn-primary' : 'btn-secondary'}`}>Imagem</button>
                                <button type="button" onClick={() => setType('video')} className={`flex-1 btn ${type === 'video' ? 'btn-primary' : 'btn-secondary'}`}>Vídeo</button>
                            </div>
                        </div>
                        <div>
                            <label htmlFor="visualPrompt" className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Prompt Visual</label>
                            <textarea id="visualPrompt" value={visualPrompt} onChange={e => setVisualPrompt(e.target.value)} rows={4} className="w-full form-textarea" placeholder={type === 'image' ? 'Ex: um robô a andar de skate' : 'Ex: um time-lapse de uma cidade futurista'} required />
                        </div>
                        <div>
                            <label htmlFor="title" className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Título do Banner</label>
                            <input type="text" id="title" value={title} onChange={e => setTitle(e.target.value)} className="w-full form-input" required />
                        </div>
                        <div>
                            <label htmlFor="text" className="block text-sm font-medium text-[var(--text-secondary)] mb-1">Texto de Apoio</label>
                            <textarea id="text" value={text} onChange={e => setText(e.target.value)} rows={2} className="w-full form-textarea" required />
                        </div>
                        <button type="submit" className="w-full btn-primary" disabled={isLoading}>
                            {isLoading ? <span className="loading-dots">{loadingMessage || 'A gerar'}</span> : 'Gerar Mídia'}
                        </button>
                    </form>

                    <div className="bg-gray-100 dark:bg-black/20 rounded-lg flex flex-col items-center justify-center p-4 min-h-[300px]">
                        {isLoading && <div className="text-center"><div className="loading-dots text-2xl">{loadingMessage}</div></div>}
                        {error && <div className="text-center text-red-500"><i className="fas fa-exclamation-triangle mr-2"></i>{error}</div>}
                        {!isLoading && !error && previewUrl && type === 'image' && (
                            <img src={previewUrl} alt="Pré-visualização" className="max-h-full max-w-full rounded-md" />
                        )}
                        {!isLoading && !error && previewUrl && type === 'video' && (
                            <video src={previewUrl} controls autoPlay loop className="max-h-full max-w-full rounded-md" />
                        )}
                        {!isLoading && !error && !previewUrl && (
                             <div className="text-center text-gray-500 dark:text-gray-400">
                                <i className="fas fa-image fa-3x mb-4"></i>
                                <p>A pré-visualização aparecerá aqui.</p>
                            </div>
                        )}
                    </div>
                </div>
                
                <div className="p-4 border-t border-gray-200 dark:border-slate-700 text-right flex-shrink-0">
                    <button onClick={handleAddToBanner} disabled={!previewUrl || isLoading} className="btn-primary">
                        <i className="fas fa-plus mr-2"></i>
                        Adicionar ao Banner
                    </button>
                </div>
            </div>
        </div>
    );
};

export default BannerCustomizationModal;