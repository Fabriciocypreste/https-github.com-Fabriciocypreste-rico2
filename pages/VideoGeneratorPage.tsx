import React, { useState, useEffect, useRef } from 'react';
import { generateVideo, checkVideoStatus, generateFormExample } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import ImageBrandingOptions, { ImageUpload } from '../components/ImageBrandingOptions';

const VideoGeneratorPage: React.FC = () => {
    const [promptParts, setPromptParts] = useState({
        subject: 'Um robô amigável',
        action: 'a dançar debaixo de chuva de néon',
        environment: 'Numa cidade cyberpunk',
        style: 'Cinematográfico',
    });
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [videoUrl, setVideoUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [operation, setOperation] = useState<any>(null);
    const [loadingMessage, setLoadingMessage] = useState('');
    const [referenceImage, setReferenceImage] = useState<ImageUpload | null>(null);
    const pollingIntervalRef = useRef<number | null>(null);

    useEffect(() => {
        const poll = async () => {
            if (!operation || operation.done) return;
            try {
                const updatedOperation = await checkVideoStatus(operation);
                setOperation(updatedOperation);

                if (updatedOperation.done) {
                    setLoadingMessage('Vídeo gerado com sucesso!');
                    if (pollingIntervalRef.current) clearInterval(pollingIntervalRef.current);
                    pollingIntervalRef.current = null;
                    const downloadLink = updatedOperation.response?.generatedVideos?.[0]?.video?.uri;
                    if (downloadLink && process.env.API_KEY) {
                        setVideoUrl(`${downloadLink}&key=${process.env.API_KEY}`);
                    } else {
                        setError("A operação foi concluída, mas não foi encontrado nenhum vídeo ou a chave API não está disponível.");
                    }
                    setIsLoading(false);
                } else {
                     setLoadingMessage('A geração do vídeo está em andamento. Pode demorar alguns minutos...');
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
            setLoadingMessage('Operação iniciada. A verificar o estado...');
            pollingIntervalRef.current = window.setInterval(poll, 10000);
        }

        return () => {
            if (pollingIntervalRef.current) {
                clearInterval(pollingIntervalRef.current);
            }
        };
    }, [operation]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setPromptParts({ ...promptParts, [e.target.name]: e.target.value });
    };

    const handleFillExample = async () => {
        setExampleLoading(true);
        const prompt = "Gere um exemplo criativo para uma cena de vídeo de 'um carro desportivo a alta velocidade numa estrada costeira ao pôr do sol'.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                subject: { type: Type.STRING },
                action: { type: Type.STRING },
                environment: { type: Type.STRING },
            },
        };
        try {
            const exampleData = await generateFormExample(prompt, schema);
            setPromptParts(prev => ({...prev, ...exampleData}));
        } catch (err) {
            console.error(err);
            setError("Não foi possível gerar um exemplo.");
        } finally {
            setExampleLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        setVideoUrl(null);
        setOperation(null);
        if (pollingIntervalRef.current) clearInterval(pollingIntervalRef.current);
        setLoadingMessage('A enviar pedido para a IA...');

        const finalPrompt = [
            promptParts.style,
            promptParts.subject,
            promptParts.action,
            'em', promptParts.environment
        ].filter(Boolean).join(' ');
        
        if (!finalPrompt.trim()) {
            setError("Por favor, preencha os campos.");
            setIsLoading(false);
            return;
        }

        try {
            const initialOperation = await generateVideo(finalPrompt, referenceImage ?? undefined);
            setOperation(initialOperation);
        } catch (err: any) {
            setError(err.message || "Ocorreu um erro ao iniciar a geração do vídeo.");
            setIsLoading(false);
        }
    };
    
    const handleShare = async () => {
        if (!videoUrl || !navigator.share) {
            alert('Não é possível partilhar: vídeo não encontrado ou navegador não suportado.');
            return;
        }
        try {
            const response = await fetch(videoUrl);
            const blob = await response.blob();
            const file = new File([blob], "video_gerado_publixy.mp4", { type: "video/mp4" });
            await navigator.share({
                title: 'Vídeo Gerado com Publixy',
                files: [file],
            });
        } catch (error) {
            console.error('Erro ao partilhar vídeo:', error);
        }
    };

    const tutorialSteps = [
        { icon: 'fa-pencil-alt', title: 'Descreva a Cena', description: 'Preencha os campos para detalhar o sujeito, ação e estilo do vídeo.' },
        { icon: 'fa-film', title: 'Gere o Vídeo', description: 'Clique em "Gerar Vídeo" e aguarde alguns minutos enquanto a IA cria a cena.' },
        { icon: 'fa-download', title: 'Baixe o Resultado', description: 'Assista à prévia e, em seguida, baixe o seu vídeo em formato MP4.' }
    ];

    return (
        <section id="video-generator-page" className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Vídeo com IA</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Crie uma cena de vídeo a partir da sua imaginação.</p>
            </div>
            
            <HowToUse steps={tutorialSteps} title="Como Gerar Vídeos" />

             <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-violet-500 space-y-6">
                    <div className="space-y-2">
                        <label htmlFor="subject" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-user-circle w-6 text-center text-lg mr-2 text-violet-500"></i>Sujeito Principal</label>
                        <input type="text" id="subject" name="subject" value={promptParts.subject} onChange={handleChange} className="w-full form-input p-3 text-base" placeholder="Ex: Um robô amigável" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label htmlFor="action" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-running w-6 text-center text-lg mr-2 text-violet-500"></i>Ação / Movimento</label>
                            <input type="text" id="action" name="action" value={promptParts.action} onChange={handleChange} className="w-full form-input p-3 text-base" placeholder="Ex: a dançar debaixo de chuva de néon" />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="environment" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-image w-6 text-center text-lg mr-2 text-violet-500"></i>Ambiente / Fundo</label>
                            <input type="text" id="environment" name="environment" value={promptParts.environment} onChange={handleChange} className="w-full form-input p-3 text-base" placeholder="Ex: Numa cidade cyberpunk" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="style" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-palette w-6 text-center text-lg mr-2 text-violet-500"></i>Estilo Artístico</label>
                        <select id="style" name="style" value={promptParts.style} onChange={handleChange} className="w-full form-select p-3 text-base">
                            <option>Cinematográfico</option><option>Animação 3D</option><option>Anime</option><option>Fantasia</option><option>Vaporwave</option>
                        </select>
                    </div>

                    <ImageBrandingOptions
                        onReferenceImageChange={setReferenceImage}
                        onLogoImageChange={() => {}}
                        hideLogo={true}
                    />

                     <div className="flex flex-col sm:flex-row gap-4 !mt-8">
                        <button type="button" onClick={handleFillExample} className="w-full btn-secondary flex-1" disabled={exampleLoading || isLoading}>
                            {exampleLoading ? <span className="loading-dots">A Ajudar</span> : <><i className="fas fa-lightbulb mr-2"></i>Preencher Exemplo</>}
                        </button>
                        <button type="submit" className="w-full btn-primary flex-1" disabled={isLoading}>
                            {isLoading ? <span className="loading-dots">A Gerar</span> : 'Gerar Vídeo'}
                        </button>
                    </div>
                </form>
                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0">
                    {isLoading && (
                        <div className="text-center text-gray-500 dark:text-gray-400">
                            <i className="fas fa-spinner fa-spin fa-3x mb-4"></i>
                            <p className="loading-dots">{loadingMessage}</p>
                        </div>
                    )}
                    {error && <p className="text-red-500 text-center">{error}</p>}
                    {videoUrl && (
                        <div className="w-full text-center">
                            <video src={videoUrl} controls autoPlay loop className="w-full rounded-lg">
                                O seu navegador não suporta a tag de vídeo.
                            </video>
                            <div className="flex justify-center items-center space-x-2 mt-4">
                                <a href={videoUrl} download="publixy-video.mp4" className="inline-block btn-secondary">
                                    <i className="fas fa-download mr-2"></i>Descarregar
                                </a>
                                <button onClick={handleShare} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md flex items-center">
                                    <i className="fas fa-share-alt mr-2"></i>Partilhar
                                </button>
                            </div>
                        </div>
                    )}
                    {!isLoading && !error && !videoUrl && 
                        <div className="text-center text-gray-500 dark:text-gray-400">
                           <i className="fas fa-film fa-3x mb-4"></i>
                           <p>A sua cena de vídeo aparecerá aqui.</p>
                        </div>
                    }
                </div>
            </div>
        </section>
    );
};

export default VideoGeneratorPage;