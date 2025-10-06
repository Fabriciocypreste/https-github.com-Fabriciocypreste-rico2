import React, { useState, useEffect, useRef } from 'react';
import { generateVideo, checkVideoStatus, generateFormExample, generateTextSuggestion } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import { ImageUpload } from '../types';
import ImageBrandingOptions from '../components/ImageBrandingOptions';
import FormField from '../components/FormField';
import FormButtonGroup from '../components/FormButtonGroup';
import AIAssistButton from '../components/AIAssistButton';

const reassuringMessages = [
    'A renderizar os píxeis... pode demorar um pouco.',
    'A IA está a trabalhar arduamente na sua obra-prima em vídeo.',
    'A compilar fotogramas... a criatividade leva tempo!',
    'Quase pronto! A dar os toques finais na sua cena.',
    'A sua cena de vídeo está a ser gerada. Obrigado pela sua paciência.',
    'A magia está a acontecer. Aguarde mais um pouco.',
    'A IA está a consultar os seus diretores de cinema internos.',
];

const baseStyleOptions = ['Cinematográfico', 'Animação 3D', 'Anime', 'Fantasia', 'Vaporwave', 'Fotografia Realista', 'Stop Motion'];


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
    const [aiLoadingFields, setAiLoadingFields] = useState<Partial<Record<keyof typeof promptParts, boolean>>>({});
    const [styleOptions, setStyleOptions] = useState(baseStyleOptions);
    const [aiStyleLoading, setAiStyleLoading] = useState(false);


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
                     const randomIndex = Math.floor(Math.random() * reassuringMessages.length);
                     setLoadingMessage(reassuringMessages[randomIndex]);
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
        setPromptParts({ ...promptParts, [e.target.name as keyof typeof promptParts]: e.target.value });
    };

    const handleAIAssist = async (fieldName: keyof typeof promptParts, fieldLabel: string) => {
        setAiLoadingFields(prev => ({ ...prev, [fieldName]: true }));
        try {
            const contextPrompt = `para um vídeo sobre "${promptParts.subject}" no estilo "${promptParts.style}"`;
            const suggestionPrompt = `Gere um exemplo criativo e conciso para o campo de formulário "${fieldLabel}". O contexto é: ${contextPrompt}. A resposta deve ser apenas o texto para o campo, sem aspas.`;
            const suggestion = await generateTextSuggestion(suggestionPrompt);
            setPromptParts(prev => ({ ...prev, [fieldName]: suggestion.trim().replace(/^"|"$/g, '') }));
        } catch (err) {
            console.error(`AI assist failed for ${String(fieldName)}:`, err);
            setError(`Falha ao gerar sugestão para ${fieldLabel}.`);
        } finally {
            setAiLoadingFields(prev => ({ ...prev, [fieldName]: false }));
        }
    };
    
    const handleAIStyleAssist = async () => {
        setAiStyleLoading(true);
        setError(null);
        try {
            const contextPrompt = `Para um vídeo sobre "${promptParts.subject}", "${promptParts.action}" em "${promptParts.environment}"`;
            const suggestionPrompt = `Sugira 5 estilos artísticos criativos para um vídeo com o seguinte tema: ${contextPrompt}. Retorne apenas uma lista separada por vírgulas (ex: Cinematográfico, Animação 3D, Fantasia).`;
            const suggestionsString = await generateTextSuggestion(suggestionPrompt);
            const newStyles = suggestionsString.split(',').map(s => s.trim()).filter(s => s);
            if (newStyles.length > 0) {
                // Combine and remove duplicates
                const combined = [...baseStyleOptions, ...newStyles];
                const uniqueStyles = [...new Set(combined)];
                setStyleOptions(uniqueStyles);
                setPromptParts(prev => ({ ...prev, style: newStyles[0] }));
            }
        } catch (err) {
            console.error(`AI style assist failed:`, err);
            setError(`Falha ao gerar sugestões de estilo.`);
        } finally {
            setAiStyleLoading(false);
        }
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
                    <FormField
                        name="subject"
                        label="Sujeito Principal"
                        icon="fa-user-circle"
                        iconColor="text-violet-500"
                        value={promptParts.subject}
                        onChange={handleChange}
                        placeholder="Ex: Um robô amigável"
                        onAIAssist={() => handleAIAssist('subject', 'Sujeito Principal')}
                        isAILoading={aiLoadingFields.subject}
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <FormField
                            name="action"
                            label="Ação / Movimento"
                            icon="fa-running"
                            iconColor="text-violet-500"
                            value={promptParts.action}
                            onChange={handleChange}
                            placeholder="Ex: a dançar debaixo de chuva de néon"
                            onAIAssist={() => handleAIAssist('action', 'Ação / Movimento')}
                            isAILoading={aiLoadingFields.action}
                        />
                        <FormField
                            name="environment"
                            label="Ambiente / Fundo"
                            icon="fa-image"
                            iconColor="text-violet-500"
                            value={promptParts.environment}
                            onChange={handleChange}
                            placeholder="Ex: Numa cidade cyberpunk"
                            onAIAssist={() => handleAIAssist('environment', 'Ambiente / Fundo')}
                            isAILoading={aiLoadingFields.environment}
                        />
                    </div>
                    
                    <div className="space-y-1">
                        <label htmlFor="style" className="flex items-center text-sm font-semibold text-[var(--text-secondary)] group">
                            <i className={`fas fa-palette w-6 text-center text-lg mr-2 text-violet-500 icon-interactive`}></i>
                            Estilo Artístico
                        </label>
                        <div className="flex">
                            <select
                                id="style"
                                name="style"
                                className="w-full form-select p-3 text-base rounded-r-none"
                                value={promptParts.style}
                                onChange={handleChange}
                            >
                                {styleOptions.map(option => (
                                    <option key={option} value={option}>{option}</option>
                                ))}
                            </select>
                            <AIAssistButton onClick={handleAIStyleAssist} isLoading={aiStyleLoading} title="Sugerir estilos com IA" />
                        </div>
                    </div>


                    <ImageBrandingOptions
                        onReferenceImageChange={setReferenceImage}
                        onLogoImageChange={() => {}}
                        hideLogo={true}
                    />
                    
                    <FormButtonGroup
                        onFillExample={handleFillExample}
                        isExampleLoading={exampleLoading}
                        isSubmitting={isLoading}
                        submitText="Gerar Vídeo"
                        submitIcon="fa-film"
                    />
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
