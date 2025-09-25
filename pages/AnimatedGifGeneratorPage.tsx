import React, { useState, useEffect, useRef } from 'react';
import { generateVideo, checkVideoStatus, generateFormExample } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import BackButton from '../components/BackButton';

const AnimatedGifGeneratorPage: React.FC = () => {
    const [prompt, setPrompt] = useState('Um gato fofo a dançar num campo de flores, estilo pixel art.');
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [videoUrl, setVideoUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [operation, setOperation] = useState<any>(null);
    const [loadingMessage, setLoadingMessage] = useState('');
    const pollingIntervalRef = useRef<number | null>(null);

    useEffect(() => {
        const poll = async () => {
            if (!operation || operation.done) return;
            try {
                const updatedOperation = await checkVideoStatus(operation);
                setOperation(updatedOperation);

                if (updatedOperation.done) {
                    setLoadingMessage('GIF gerado com sucesso!');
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
                     setLoadingMessage('A animação está em andamento. Pode demorar alguns minutos...');
                }
            } catch (err) {
                console.error(err);
                setError('Ocorreu um erro ao verificar o estado da geração do GIF.');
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

    const handleFillExample = async () => {
        setExampleLoading(true);
        const prompt = "Gere uma ideia criativa e curta para um GIF animado de 'um robô a acenar olá'.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                prompt: { type: Type.STRING, description: "Uma ideia de uma frase para um GIF animado." },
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
        setIsLoading(true);
        setError(null);
        setVideoUrl(null);
        setOperation(null);
        if (pollingIntervalRef.current) clearInterval(pollingIntervalRef.current);
        setLoadingMessage('A enviar pedido para a IA...');

        const finalPrompt = `Crie uma animação curta, sem som e em loop perfeito (estilo GIF) de: ${prompt}`;
        
        if (!finalPrompt.trim()) {
            setError("Por favor, preencha o campo de prompt.");
            setIsLoading(false);
            return;
        }

        try {
            const initialOperation = await generateVideo(finalPrompt);
            setOperation(initialOperation);
        } catch (err: any) {
            setError(err.message || "Ocorreu um erro ao iniciar a geração do GIF.");
            setIsLoading(false);
        }
    };

    const tutorialSteps = [
        { icon: 'fa-pencil-alt', title: 'Descreva a Animação', description: 'Escreva uma breve descrição da cena que você quer animar.' },
        { icon: 'fa-play-circle', title: 'Gere o GIF', description: 'Clique para gerar e aguarde alguns minutos enquanto a IA cria a animação.' },
        { icon: 'fa-download', title: 'Baixe o Resultado', description: 'Assista à prévia e baixe o seu vídeo curto (MP4) pronto para usar como GIF.' }
    ];

    return (
        <div>
            <BackButton />
            <section id="gif-generator-page" className="space-y-12">
                <div className="text-center">
                    <h2 className="text-4xl font-bold text-[var(--text-headings)]">Criador de GIFs Animados</h2>
                    <p className="mt-4 text-[var(--text-secondary)]">Transforme texto em animações curtas e divertidas (em formato de vídeo MP4).</p>
                </div>
                
                <HowToUse steps={tutorialSteps} title="Como Gerar GIFs" />

                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                    <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-teal-500 space-y-6">
                        <div className="space-y-2">
                            <label htmlFor="prompt" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-pencil-alt w-6 text-center text-lg mr-2 text-teal-500"></i>Descreva sua ideia para o GIF</label>
                            <textarea id="prompt" value={prompt} onChange={(e) => setPrompt(e.target.value)} rows={4} className="w-full form-textarea p-3 text-base" required />
                        </div>

                         <div className="flex flex-col sm:flex-row gap-4 !mt-8">
                            <button type="button" onClick={handleFillExample} className="w-full btn-secondary flex-1" disabled={exampleLoading || isLoading}>
                                {exampleLoading ? <span className="loading-dots">A Ajudar</span> : <><i className="fas fa-lightbulb mr-2"></i>Preencher Exemplo</>}
                            </button>
                            <button type="submit" className="w-full btn-primary flex-1" disabled={isLoading}>
                                {isLoading ? <span className="loading-dots">A Gerar</span> : 'Gerar GIF'}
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
                                <video src={videoUrl} controls autoPlay loop muted playsInline className="w-full rounded-lg">
                                    O seu navegador não suporta a tag de vídeo.
                                </video>
                                <div className="flex justify-center items-center space-x-2 mt-4">
                                    <a href={videoUrl} download="publixy-gif.mp4" className="inline-block btn-secondary">
                                        <i className="fas fa-download mr-2"></i>Descarregar MP4
                                    </a>
                                </div>
                            </div>
                        )}
                        {!isLoading && !error && !videoUrl && 
                            <div className="text-center text-gray-500 dark:text-gray-400">
                               <i className="fas fa-play-circle fa-3x mb-4"></i>
                               <p>A sua animação aparecerá aqui.</p>
                            </div>
                        }
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AnimatedGifGeneratorPage;
