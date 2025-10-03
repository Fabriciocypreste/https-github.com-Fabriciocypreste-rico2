import React, { useState, useEffect, useRef } from 'react';
import { generateVideo, checkVideoStatus, generateFormExample } from '../../services/geminiService';
import HowToUse from '../../components/HowToUse';
import { Type } from '@google/genai';

const VideoToVideoGeneratorPage: React.FC = () => {
    const [prompt, setPrompt] = useState('Transforme a cena num cenário de ficção científica com naves espaciais no céu.');
    const [isLoading, setIsLoading] = useState(false);
    const [videoUrl, setVideoUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [operation, setOperation] = useState<any>(null);
    const [loadingMessage, setLoadingMessage] = useState('');
    const [referenceVideo, setReferenceVideo] = useState<{ file: File, url: string } | null>(null);
    const [referenceImage, setReferenceImage] = useState<{ base64: string, mimeType: string } | null>(null);
    const [exampleLoading, setExampleLoading] = useState(false);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const pollingIntervalRef = useRef<number | null>(null);

    // Polling logic for video status
    useEffect(() => {
        const poll = async () => {
            if (!operation || operation.done) return;
            try {
                const updatedOperation = await checkVideoStatus(operation);
                setOperation(updatedOperation);
                if (updatedOperation.done) {
                    setLoadingMessage('Vídeo gerado com sucesso!');
                    if (pollingIntervalRef.current) clearInterval(pollingIntervalRef.current);
                    const downloadLink = updatedOperation.response?.generatedVideos?.[0]?.video?.uri;
                    if (downloadLink && process.env.API_KEY) {
                        setVideoUrl(`${downloadLink}&key=${process.env.API_KEY}`);
                    } else {
                        setError("Falha ao obter URL do vídeo ou chave API não encontrada.");
                    }
                    setIsLoading(false);
                } else {
                    setLoadingMessage('A geração do vídeo está em andamento. Pode demorar alguns minutos...');
                }
            } catch (err) {
                setError('Ocorreu um erro ao verificar o estado da geração do vídeo.');
                if (pollingIntervalRef.current) clearInterval(pollingIntervalRef.current);
                setIsLoading(false);
            }
        };

        if (operation && !operation.done && !pollingIntervalRef.current) {
            setLoadingMessage('Operação iniciada. A verificar o estado...');
            pollingIntervalRef.current = window.setInterval(poll, 10000);
        }

        return () => {
            if (pollingIntervalRef.current) clearInterval(pollingIntervalRef.current);
        };
    }, [operation]);
    
    // Function to extract a frame from the video
    const extractFrame = (videoFile: File): Promise<{ base64: string, mimeType: string }> => {
        return new Promise((resolve, reject) => {
            const video = document.createElement('video');
            video.src = URL.createObjectURL(videoFile);
            video.onloadeddata = () => {
                const canvas = document.createElement('canvas');
                canvas.width = video.videoWidth;
                canvas.height = video.videoHeight;
                const ctx = canvas.getContext('2d');
                if (!ctx) return reject('Não foi possível obter o contexto do canvas.');
                ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
                const dataUrl = canvas.toDataURL('image/jpeg');
                URL.revokeObjectURL(video.src);
                resolve({
                    base64: dataUrl.split(',')[1],
                    mimeType: 'image/jpeg'
                });
            };
            video.onerror = () => reject('Falha ao carregar o vídeo.');
        });
    };

    const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file && file.type.startsWith('video/')) {
            const videoUrl = URL.createObjectURL(file);
            setReferenceVideo({ file, url: videoUrl });
            // Extract a frame to use as the image reference
            try {
                const frame = await extractFrame(file);
                setReferenceImage(frame);
                 setError(null);
            } catch (error) {
                console.error("Error extracting frame:", error);
                setError("Não foi possível processar o ficheiro de vídeo.");
            }
        } else {
            setError("Por favor, selecione um ficheiro de vídeo válido.");
        }
    };

    const handleFillExample = async () => {
        setExampleLoading(true);
        const prompt = "Gere uma ideia criativa e curta para um prompt de transformação de vídeo. Por exemplo, transformar uma cena diurna em noturna ou adicionar um efeito de desenho animado.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                prompt: { type: Type.STRING, description: "Um prompt criativo e curto." },
            },
        };
        try {
            const exampleData = await generateFormExample(prompt, schema);
            setPrompt(exampleData.prompt);
        } catch (err) {
            console.error(err);
            setError("Não foi possível gerar um exemplo.");
        } finally {
            setExampleLoading(false);
        }
    };
    
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!referenceImage) {
            setError("Por favor, carregue um vídeo de referência primeiro.");
            return;
        }
        setIsLoading(true);
        setError(null);
        setVideoUrl(null);
        setOperation(null);
        if (pollingIntervalRef.current) clearInterval(pollingIntervalRef.current);
        setLoadingMessage('A enviar pedido para a IA...');

        try {
            const initialOperation = await generateVideo(prompt, referenceImage);
            setOperation(initialOperation);
        } catch (err: any) {
            setError(err.message || "Ocorreu um erro ao iniciar a geração do vídeo.");
            setIsLoading(false);
        }
    };

    const tutorialSteps = [
        { icon: 'fa-upload', title: 'Envie o Vídeo', description: 'Carregue o vídeo original que você deseja transformar.' },
        { icon: 'fa-magic-wand-sparkles', title: 'Descreva a Mudança', description: 'Escreva como você quer que a IA altere a cena do vídeo.' },
        { icon: 'fa-download', title: 'Gere e Baixe', description: 'Aguarde o processamento e, em seguida, baixe seu novo vídeo transformado.' }
    ];

    return (
        <section id="video-to-video-page" className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Vídeo para Vídeo</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Envie um vídeo, descreva a alteração e deixe a IA criar uma nova cena.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Transformar Vídeos" />

            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-[var(--bg-secondary)] p-8 rounded-lg shadow-md border border-[var(--border-primary)]">
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-[var(--text-primary)] mb-2">1. Carregue o Vídeo de Referência</label>
                            <div 
                                className="flex justify-center items-center w-full h-48 border-2 border-dashed border-[var(--border-secondary)] rounded-lg cursor-pointer hover:bg-[var(--bg-tertiary)]"
                                onClick={() => fileInputRef.current?.click()}
                            >
                                {referenceVideo ? (
                                    <video src={referenceVideo.url} className="max-h-full max-w-full" muted loop />
                                ) : (
                                    <div className="text-center">
                                        <i className="fas fa-video text-3xl text-[var(--text-secondary)]"></i>
                                        <p className="text-xs text-[var(--text-secondary)] mt-2">Clique para carregar o vídeo</p>
                                    </div>
                                )}
                            </div>
                            <input type="file" ref={fileInputRef} accept="video/*" onChange={handleFileChange} className="hidden" />
                        </div>
                        <div>
                            <label htmlFor="prompt" className="block text-sm font-medium text-[var(--text-primary)] mb-1">2. Descreva a Transformação</label>
                            <textarea id="prompt" value={prompt} onChange={(e) => setPrompt(e.target.value)} rows={4} className="w-full form-textarea p-2" required />
                        </div>
                        <div className="flex flex-col sm:flex-row gap-4 !mt-6">
                            <button type="button" onClick={handleFillExample} className="w-full btn-secondary flex-1" disabled={exampleLoading || isLoading}>
                                {exampleLoading ? <span className="loading-dots">A Ajudar</span> : <><i className="fas fa-lightbulb mr-2"></i>Preencher Exemplo</>}
                            </button>
                            <button type="submit" className="w-full btn-primary flex-1" disabled={isLoading || !referenceVideo}>
                                {isLoading ? <span className="loading-dots">{loadingMessage || 'A Gerar'}</span> : 'Transformar Vídeo'}
                            </button>
                        </div>
                    </form>
                </div>
                <div className="flex items-center justify-center bg-[var(--bg-tertiary)] rounded-lg border border-[var(--border-primary)] p-4 min-h-[400px]">
                    {isLoading && (
                        <div className="text-center text-[var(--text-secondary)]">
                            <i className="fas fa-spinner fa-spin fa-3x mb-4"></i>
                            <p className="loading-dots">{loadingMessage}</p>
                        </div>
                    )}
                    {error && <p className="text-red-500 text-center">{error}</p>}
                    {videoUrl && (
                        <div className="w-full text-center">
                            <video src={videoUrl} controls autoPlay loop className="w-full rounded-lg" />
                            <div className="mt-4">
                                <a href={videoUrl} download="publixy-video-transformado.mp4" className="inline-block btn-secondary">
                                    <i className="fas fa-download mr-2"></i>Descarregar
                                </a>
                            </div>
                        </div>
                    )}
                    {!isLoading && !error && !videoUrl && (
                        <div className="text-center text-[var(--text-secondary)]">
                             <i className="fas fa-magic fa-3x mb-4"></i>
                            <p>O seu vídeo transformado aparecerá aqui.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default VideoToVideoGeneratorPage;
