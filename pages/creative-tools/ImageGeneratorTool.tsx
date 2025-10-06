import React, { useState, useRef, useEffect } from 'react';
import { generateImage, generateFormExample } from '../../services/geminiService';
import HowToUse from '../../components/HowToUse';
import { Type } from '@google/genai';
import CameraCaptureModal from '../../components/CameraCaptureModal';

type AspectRatio = '1:1' | '16:9' | '9:16' | '4:3' | '3:4';
type GenerationMode = 'quick' | 'advanced';

const ImageGeneratorTool: React.FC = () => {
    const [generationMode, setGenerationMode] = useState<GenerationMode>('quick');
    const [quickPrompt, setQuickPrompt] = useState('Um gato astronauta a flutuar no espaço');
    const [whatsApp, setWhatsApp] = useState('');
    const [promptParts, setPromptParts] = useState({
        subject: 'Uma mulher bonita e profissional',
        action: 'Sorrindo para a câmera',
        environment: 'Num escritório moderno',
        style: 'Fotografia Realista',
        lighting: 'Luz suave de estúdio',
        details: 'Vestindo um fato azul, com um portátil'
    });
    const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [referenceImage, setReferenceImage] = useState<{ base64: string; mimeType: string } | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [brandKitLogo, setBrandKitLogo] = useState<{ base64: string; mimeType: string } | null>(null);
    const [useLogo, setUseLogo] = useState(false);
    const [isCameraOpen, setIsCameraOpen] = useState(false);
    const [isUploadingReference, setIsUploadingReference] = useState(false);

    useEffect(() => {
        try {
            const savedKit = localStorage.getItem('publixy-brand-kit');
            if (savedKit) {
                const kit = JSON.parse(savedKit);
                if (kit.logo) {
                    const match = kit.logo.match(/^data:(.*);base64,(.*)$/);
                    if (match && match.length === 3) {
                        setBrandKitLogo({ mimeType: match[1], base64: match[2] });
                    }
                }
            }
        } catch (error) {
            console.error("Failed to load brand kit logo:", error);
        }
    }, []);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setPromptParts({ ...promptParts, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setIsUploadingReference(true);
            setImagePreview(null);
            setReferenceImage(null);
            const reader = new FileReader();
            reader.onload = (event) => {
                const result = event.target?.result as string;
                setImagePreview(result);
                setReferenceImage({
                    base64: result.split(',')[1],
                    mimeType: file.type,
                });
                setIsUploadingReference(false);
            };
            reader.onerror = () => {
                setError("Falha ao ler o ficheiro.");
                setIsUploadingReference(false);
            };
            reader.readAsDataURL(file);
        }
    };
    
    const removeImage = () => {
        setImagePreview(null);
        setReferenceImage(null);
        setIsUploadingReference(false);
        if (fileInputRef.current) fileInputRef.current.value = "";
    };

    const handleFillExample = async () => {
        setGenerationMode('advanced'); // Switch to advanced mode to show the fields
        setExampleLoading(true);
        const prompt = "Gere um exemplo criativo para uma imagem de um 'gato astronauta a flutuar no espaço'.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                subject: { type: Type.STRING },
                action: { type: Type.STRING },
                environment: { type: Type.STRING },
                lighting: { type: Type.STRING },
                details: { type: Type.STRING },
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
        setImageUrl(null);

        let finalPrompt: string;
        let finalAspectRatio: AspectRatio = aspectRatio;

        if (generationMode === 'quick') {
            finalPrompt = `${quickPrompt}, fotografia realista, alta qualidade`;
            if (!quickPrompt.trim()) {
                setError("Por favor, descreva a imagem que deseja criar.");
                setIsLoading(false);
                return;
            }
        } else {
            finalPrompt = [
                promptParts.style,
                promptParts.subject,
                promptParts.action,
                'em', promptParts.environment,
                'com', promptParts.lighting,
                ',', promptParts.details
            ].filter(Boolean).join(' ');

            if (!finalPrompt.trim()) {
                setError("Por favor, preencha os campos para criar uma imagem.");
                setIsLoading(false);
                return;
            }
        }
        
        if (whatsApp.trim()) {
            finalPrompt += `. Inclua de forma elegante e visível o ícone do WhatsApp junto com o número: ${whatsApp.trim()}`;
        }

        try {
            const refImageArray = (generationMode === 'advanced' && referenceImage) ? [referenceImage] : undefined;
            const logoForGen = (generationMode === 'advanced' && useLogo && brandKitLogo) ? brandKitLogo : undefined;
            
            const url = await generateImage(
                finalPrompt, 
                finalAspectRatio, 
                refImageArray, 
                logoForGen
            );
            setImageUrl(url);
        } catch (err: any) {
            setError(err.message || "Ocorreu um erro ao gerar a imagem.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleAction = async (action: 'save' | 'share') => {
        if (!imageUrl) return;
        
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const fileName = "imagem_gerada_publixy.png"; 
            
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = fileName;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: blob.type });
                await navigator.share({
                    title: 'Imagem Gerada com Publixy',
                    files: [file],
                });
            } else if (action === 'share') {
                alert('A partilha não é suportada neste navegador.');
            }
        } catch (error) {
            console.error(`Erro ao ${action} a imagem:`, error);
        }
    };

    const handleCapture = (dataUrl: string) => {
        setIsUploadingReference(true);
        setImagePreview(dataUrl);
        const match = dataUrl.match(/^data:(.*);base64,(.*)$/);
        if (match && match.length === 3) {
            setReferenceImage({
                mimeType: match[1],
                base64: match[2],
            });
        }
        setIsCameraOpen(false);
        setTimeout(() => setIsUploadingReference(false), 50);
    };

    const tutorialSteps = [
        { icon: 'fa-pencil-alt', title: 'Descreva a Imagem', description: 'Use a Geração Rápida para uma descrição simples ou a Avançada para mais detalhes.' },
        { icon: 'fa-magic-wand-sparkles', title: 'Gere sua Imagem', description: "Clique em 'Gerar Imagem' e veja a IA criar sua visão em segundos." },
        { icon: 'fa-download', title: 'Salve e Partilhe', description: "Faça o download do resultado final ou partilhe diretamente nas suas redes." }
    ];

    const aspectRatioOptions = [
        { value: '1:1' as AspectRatio, label: 'Quadrado (1:1)' },
        { value: '16:9' as AspectRatio, label: 'Paisagem (16:9)' },
        { value: '9:16' as AspectRatio, label: 'Story (9:16)' },
        { value: '4:3' as AspectRatio, label: 'Paisagem Clássica (4:3)' },
        { value: '3:4' as AspectRatio, label: 'Retrato (3:4)' },
    ];

    return (
        <div className="space-y-12">
            {isCameraOpen && <CameraCaptureModal onClose={() => setIsCameraOpen(false)} onCapture={handleCapture} />}
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Imagens IA</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Crie imagens únicas e de alta qualidade a partir de texto.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Gerar Imagens"/>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form id="image-generator-form" onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-fuchsia-600">
                    <div className="flex justify-center mb-6 bg-slate-800 p-1 rounded-lg">
                        <button
                            type="button"
                            onClick={() => setGenerationMode('quick')}
                            className={`px-4 py-2 w-1/2 rounded-md text-sm font-semibold transition-colors ${
                                generationMode === 'quick' ? 'bg-purple-600 text-white shadow' : 'text-slate-300 hover:bg-slate-700'
                            }`}
                        >
                            <i className="fas fa-rocket mr-2"></i>Geração Rápida
                        </button>
                        <button
                            type="button"
                            onClick={() => setGenerationMode('advanced')}
                            className={`px-4 py-2 w-1/2 rounded-md text-sm font-semibold transition-colors ${
                                generationMode === 'advanced' ? 'bg-purple-600 text-white shadow' : 'text-slate-300 hover:bg-slate-700'
                            }`}
                        >
                            <i className="fas fa-sliders-h mr-2"></i>Geração Avançada
                        </button>
                    </div>

                    {generationMode === 'quick' ? (
                        <div className="space-y-6 animate-fadeIn">
                            <div className="space-y-2">
                                <label htmlFor="quickPrompt" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                                   <i className="fas fa-pencil-alt w-6 text-center text-lg mr-2 text-fuchsia-600"></i>
                                   Descreva a sua imagem
                                </label>
                                <textarea
                                    id="quickPrompt"
                                    name="quickPrompt"
                                    value={quickPrompt}
                                    onChange={(e) => setQuickPrompt(e.target.value)}
                                    className="w-full form-textarea p-3 text-base"
                                    rows={4}
                                    placeholder="Ex: Um gato astronauta a flutuar no espaço"
                                />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="whatsApp" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                                    <i className="fab fa-whatsapp w-6 text-center text-lg mr-2 text-green-500"></i>
                                    WhatsApp (Opcional)
                                </label>
                                <input
                                    type="text"
                                    id="whatsApp"
                                    name="whatsApp"
                                    value={whatsApp}
                                    onChange={(e) => setWhatsApp(e.target.value)}
                                    className="w-full form-input p-3 text-base"
                                    placeholder="Ex: (11) 98765-4321"
                                />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="aspectRatioQuick" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                                   <i className="fas fa-crop-alt w-6 text-center text-lg mr-2 text-fuchsia-600"></i>
                                   Proporção
                                </label>
                                <select id="aspectRatioQuick" value={aspectRatio} onChange={(e) => setAspectRatio(e.target.value as AspectRatio)} className="w-full form-select p-3 text-base">
                                    {aspectRatioOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                                </select>
                            </div>
                            <p className="text-xs text-center text-[var(--text-secondary)]">A geração rápida usa o estilo de fotografia realista por defeito.</p>
                        </div>
                    ) : (
                        <div className="space-y-6 animate-fadeIn">
                            <div className="space-y-2">
                                <label htmlFor="subject" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                                   <i className="fas fa-user-circle w-6 text-center text-lg mr-2 text-fuchsia-600"></i>
                                   Sujeito Principal
                                </label>
                                <input type="text" id="subject" name="subject" value={promptParts.subject} onChange={handleChange} className="w-full form-input p-3 text-base" placeholder="Ex: Uma mulher bonita e profissional" />
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="action" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                                       <i className="fas fa-running w-6 text-center text-lg mr-2 text-fuchsia-600"></i>
                                       Ação / Pose
                                    </label>
                                    <input type="text" id="action" name="action" value={promptParts.action} onChange={handleChange} className="w-full form-input p-3 text-base" placeholder="Ex: Sorrindo para a câmera" />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="environment" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                                       <i className="fas fa-image w-6 text-center text-lg mr-2 text-fuchsia-600"></i>
                                       Ambiente / Fundo
                                    </label>
                                    <input type="text" id="environment" name="environment" value={promptParts.environment} onChange={handleChange} className="w-full form-input p-3 text-base" placeholder="Ex: Num escritório moderno" />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="style" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                                       <i className="fas fa-palette w-6 text-center text-lg mr-2 text-fuchsia-600"></i>
                                       Estilo Artístico
                                    </label>
                                    <select name="style" id="style" value={promptParts.style} onChange={handleChange} className="w-full form-select p-3 text-base">
                                        <option>Fotografia Realista</option>
                                        <option>Arte Digital</option>
                                        <option>Pixel Art</option>
                                        <option>Cartoon 3D</option>
                                        <option>Cinematográfico</option>
                                        <option>Pintura a Óleo</option>
                                        <option>Fantasia</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="lighting" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                                       <i className="fas fa-lightbulb w-6 text-center text-lg mr-2 text-fuchsia-600"></i>
                                       Iluminação
                                    </label>
                                    <input type="text" id="lighting" name="lighting" value={promptParts.lighting} onChange={handleChange} className="w-full form-input p-3 text-base" placeholder="Ex: Luz suave de estúdio" />
                                </div>
                            </div>
                             <div className="space-y-2">
                                <label htmlFor="details" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                                   <i className="fas fa-info-circle w-6 text-center text-lg mr-2 text-fuchsia-600"></i>
                                   Detalhes Adicionais
                                </label>
                                <input type="text" id="details" name="details" value={promptParts.details} onChange={handleChange} className="w-full form-input p-3 text-base" placeholder="Ex: Vestindo um fato azul, com um portátil" />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="whatsApp" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                                    <i className="fab fa-whatsapp w-6 text-center text-lg mr-2 text-green-500"></i>
                                    WhatsApp (Opcional)
                                </label>
                                <input
                                    type="text"
                                    id="whatsApp"
                                    name="whatsApp"
                                    value={whatsApp}
                                    onChange={(e) => setWhatsApp(e.target.value)}
                                    className="w-full form-input p-3 text-base"
                                    placeholder="Ex: (11) 98765-4321"
                                />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="aspectRatio" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                                   <i className="fas fa-crop-alt w-6 text-center text-lg mr-2 text-fuchsia-600"></i>
                                   Proporção
                                </label>
                                <select id="aspectRatio" value={aspectRatio} onChange={(e) => setAspectRatio(e.target.value as AspectRatio)} className="w-full form-select p-3 text-base">
                                    {aspectRatioOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
                                </select>
                            </div>

                            <div className="p-4 bg-gray-50 dark:bg-black/20 rounded-lg border border-dashed border-gray-300 dark:border-slate-700">
                                <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Imagem de Referência (Opcional)</label>
                                {isUploadingReference ? (
                                    <div className="flex justify-center items-center w-full h-24">
                                        <div className="spinner !w-8 !h-8" role="status" aria-label="Processando imagem"></div>
                                        <span className="ml-4 text-sm text-[var(--text-secondary)]">A processar imagem...</span>
                                    </div>
                                ) : !imagePreview ? (
                                    <div className="flex flex-col sm:flex-row gap-2">
                                        <button type="button" className="flex-1 justify-center items-center w-full h-24 border-2 border-dashed border-gray-300 dark:border-slate-700 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-black/30 flex flex-col gap-2" onClick={() => fileInputRef.current?.click()}>
                                            <i className="fas fa-cloud-upload-alt text-2xl text-gray-400 dark:text-gray-500"></i>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">Carregar ficheiro</p>
                                        </button>
                                        <button type="button" className="flex-1 justify-center items-center w-full h-24 border-2 border-dashed border-gray-300 dark:border-slate-700 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-black/30 flex flex-col gap-2" onClick={() => setIsCameraOpen(true)}>
                                            <i className="fas fa-camera text-2xl text-gray-400 dark:text-gray-500"></i>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">Usar câmera</p>
                                        </button>
                                    </div>
                                ) : (
                                    <div className="relative group">
                                        <img src={imagePreview} alt="Pré-visualização da Referência" className="w-full max-h-48 object-contain rounded-lg" />
                                        <button type="button" onClick={removeImage} className="absolute top-2 right-2 bg-black/50 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity" title="Remover imagem">&times;</button>
                                    </div>
                                )}
                                <input type="file" ref={fileInputRef} accept="image/*" onChange={handleFileChange} className="hidden" />
                            </div>

                            {brandKitLogo && (
                                 <div className="flex items-center justify-between bg-gray-100 dark:bg-black/30 p-2 rounded-md">
                                     <span className="text-xs font-medium text-[var(--text-primary)]">Aplicar logótipo do Kit de Marca</span>
                                     <label htmlFor="use-logo" className="relative inline-flex items-center cursor-pointer">
                                         <input type="checkbox" id="use-logo" className="sr-only peer" checked={useLogo} onChange={(e) => setUseLogo(e.target.checked)} />
                                         <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-purple-600"></div>
                                     </label>
                                 </div>
                            )}
                        </div>
                    )}
                    
                    <div className="flex flex-col sm:flex-row gap-4 !mt-8">
                        <button type="button" onClick={handleFillExample} className="w-full btn-secondary flex-1" disabled={exampleLoading || isLoading}>
                            {exampleLoading ? <span className="loading-dots">A Ajudar</span> : <><i className="fas fa-lightbulb mr-2"></i>Preencher Exemplo</>}
                        </button>
                        <button type="submit" className="w-full btn-primary flex-1" disabled={isLoading}>
                            {isLoading ? <span className="loading-dots">A Gerar</span> : <><i className="fas fa-magic-wand-sparkles mr-2"></i>Gerar Imagem</>}
                        </button>
                    </div>
                </form>

                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0">
                    {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A gerar imagem</div></div>}
                    {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                    {imageUrl ? (
                        <div className="text-center">
                            <img src={imageUrl} alt="Imagem gerada" className="max-w-full max-h-[500px] rounded-lg shadow-lg" />
                            <div className="flex items-center justify-center space-x-2 mt-4">
                                <button type="button" onClick={() => handleAction('save')} className="btn-secondary text-sm"><i className="fas fa-save mr-2"></i>Salvar</button>
                                <button type="button" onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm"><i className="fas fa-share-alt mr-2"></i>Partilhar</button>
                            </div>
                        </div>
                    ) : ( !isLoading && !error &&
                        <div className="text-center text-gray-500 dark:text-gray-400">
                            <i className="fas fa-image fa-3x mb-4"></i>
                            <p>A sua imagem gerada aparecerá aqui.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};
export default ImageGeneratorTool;
