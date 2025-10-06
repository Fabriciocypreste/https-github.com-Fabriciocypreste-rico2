import React, { useState, useEffect } from 'react';
import { generateImage, generateFormExample, generateTextSuggestion, optimizeSocialPostSEO, urlToImageUpload } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { ImageUpload, SeoAnalysisResult, BrandKit } from '../types';
import ImageBrandingOptions from '../components/ImageBrandingOptions';
import { Type } from '@google/genai';
import FormField from '../components/FormField';
import FormButtonGroup from '../components/FormButtonGroup';
import CustomSelect from '../components/CustomSelect';

const SeoAnalysisCard: React.FC<{ analysis: SeoAnalysisResult }> = ({ analysis }) => {
    const handleCopy = (text: string) => {
        navigator.clipboard.writeText(text);
    };

    return (
        <div className="mt-8 p-6 bg-white/5 dark:bg-slate-800/50 rounded-lg border border-purple-500/20 animate-fadeIn">
            <h4 className="text-lg font-bold text-purple-600 dark:text-purple-400 mb-4 text-center">🤖 Análise de SEO da IA</h4>
            <div className="space-y-4">
                <div>
                    <p className="text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase">Análise da Legenda</p>
                    <p className="text-sm text-[var(--text-secondary)] italic">"{analysis.caption_analysis}"</p>
                </div>
                <div>
                    <p className="text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase">Sugestões de Palavras-chave</p>
                    <div className="flex flex-wrap gap-2 mt-1">
                        {analysis.keyword_suggestions.map((keyword, i) => (
                            <span key={i} className="text-xs bg-purple-100 dark:bg-purple-900/50 text-purple-800 dark:text-purple-300 px-2 py-1 rounded-full">{keyword}</span>
                        ))}
                    </div>
                </div>
                <div>
                    <div className="flex justify-between items-center">
                        <p className="text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase">Hashtags Otimizadas</p>
                        <button onClick={() => handleCopy(analysis.optimized_hashtags)} className="text-gray-400 hover:text-gray-800 dark:hover:text-white" title="Copiar hashtags"><i className="fas fa-copy"></i></button>
                    </div>
                    <p className="text-sm text-cyan-700 dark:text-cyan-400 mt-1">{analysis.optimized_hashtags}</p>
                </div>
                 <div>
                    <p className="text-xs font-semibold text-gray-500 dark:text-gray-500 uppercase">Melhores Práticas</p>
                    <ul className="list-disc list-inside space-y-1 mt-1 text-sm text-[var(--text-secondary)]">
                        {analysis.best_practices.map((tip, i) => (
                            <li key={i}>{tip}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};


const SocialPostGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        productName: 'Polo Green',
        brandName: 'Ralph Lauren',
        audience: 'Homens sofisticados e confiantes',
        values: 'Sofisticação, poder e glamour',
        visualElements: 'Frasco do perfume, logotipo da marca',
        impactText1: 'Sofisticação em cada detalhe',
        impactText2: 'O poder da elegância',
        impactText3: '',
        impactText4: '',
        colorPalette: 'Verde escuro, dourado e preto',
        atmosphere: 'Luxo e exclusividade',
        aestheticDirection: 'Moderno e refinado',
        format: 'Feed (Quadrado)',
        visualType: 'Apenas o produto',
    });
    
    type AspectRatio = '1:1' | '9:16' | '16:9' | '4:3' | '3:4';
    const [aspectRatio, setAspectRatio] = useState<AspectRatio>('1:1');
    const [dimensions, setDimensions] = useState('1080x1080 px');

    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [referenceImage, setReferenceImage] = useState<ImageUpload | null>(null);
    const [logoImage, setLogoImage] = useState<ImageUpload | null>(null);
    const [aiLoadingFields, setAiLoadingFields] = useState<Partial<Record<keyof typeof formData, boolean>>>({});
    const [seoAnalysis, setSeoAnalysis] = useState<SeoAnalysisResult | null>(null);
    const [isSeoLoading, setIsSeoLoading] = useState(false);
    const [seoError, setSeoError] = useState<string | null>(null);
    
    const [brandKit, setBrandKit] = useState<BrandKit | null>(null);
    const [useBrandKit, setUseBrandKit] = useState(false);
    
    const [whatsApp, setWhatsApp] = useState('');


    useEffect(() => {
        try {
            const savedKit = localStorage.getItem('publixy-brand-kit');
            if (savedKit) {
                setBrandKit(JSON.parse(savedKit));
            }
        } catch (e) {
            console.error("Failed to load brand kit from local storage", e);
        }
    }, []);
    
    useEffect(() => {
        switch (formData.format) {
            case 'Story (Vertical)':
                setAspectRatio('9:16');
                setDimensions('1080x1920 px');
                break;
            case 'Feed (Quadrado)':
            default:
                setAspectRatio('1:1');
                setDimensions('1080x1080 px');
                break;
        }
    }, [formData.format]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleAIAssist = async (fieldName: keyof typeof formData, fieldLabel: string) => {
        setAiLoadingFields(prev => ({ ...prev, [fieldName]: true }));
        try {
            const contextPrompt = `para uma arte para rede social sobre "${formData.productName}"`;
            const suggestionPrompt = `Gere um exemplo criativo e conciso para o campo de formulário "${fieldLabel}". O contexto é: ${contextPrompt}. A resposta deve ser apenas o texto para o campo, sem aspas.`;
            const suggestion = await generateTextSuggestion(suggestionPrompt, referenceImage ?? undefined, logoImage ?? undefined);
            setFormData(prev => ({ ...prev, [fieldName]: suggestion.trim().replace(/^"|"$/g, '') }));
        } catch (err: any) {
            console.error(`AI assist failed for ${String(fieldName)}:`, err);
            setError(`Falha ao gerar sugestão para ${fieldLabel}.`);
        } finally {
            setAiLoadingFields(prev => ({ ...prev, [fieldName]: false }));
        }
    };

    const handleFillExample = async () => {
        setExampleLoading(true);
        const prompt = "Gere um exemplo de briefing para um post de rede social sobre o lançamento de um novo hambúrguer artesanal.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                productName: { type: Type.STRING },
                brandName: { type: Type.STRING },
                audience: { type: Type.STRING },
                values: { type: Type.STRING },
                visualElements: { type: Type.STRING },
                impactText1: { type: Type.STRING },
                impactText2: { type: Type.STRING },
                impactText3: { type: Type.STRING, description: "Um terceiro texto de impacto, opcional. Se não for relevante, deixe em branco." },
                impactText4: { type: Type.STRING, description: "Um quarto texto de impacto, opcional. Se não for relevante, deixe em branco." },
                colorPalette: { type: Type.STRING },
                atmosphere: { type: Type.STRING },
                aestheticDirection: { type: Type.STRING },
            },
        };
        try {
            const exampleData = await generateFormExample(prompt, schema, referenceImage ?? undefined, formData.brandName, logoImage ?? undefined);
            setFormData(prev => ({...prev, ...exampleData}));
        } catch (err) {
            console.error(err);
            setError("Não foi possível gerar um exemplo.");
        } finally {
            setExampleLoading(false);
        }
    };

    const handleOptimizeSeo = async () => {
        setIsSeoLoading(true);
        setSeoAnalysis(null);
        setSeoError(null);
        try {
            const postContent = [
                `Anúncio para ${formData.productName} da ${formData.brandName}.`,
                formData.impactText1,
                formData.impactText2,
                formData.impactText3,
                formData.impactText4
            ].filter(Boolean).join(' ');
            const analysis = await optimizeSocialPostSEO(postContent);
            setSeoAnalysis(analysis);
        } catch (err: any) {
            setSeoError(err.message || 'Falha ao otimizar o SEO.');
        } finally {
            setIsSeoLoading(false);
        }
    };
    
    const base64ToImageUpload = (dataUrl: string): ImageUpload | null => {
        const match = dataUrl.match(/^data:(.*);base64,(.*)$/);
        if (!match || match.length !== 3) return null;
        return { mimeType: match[1], base64: match[2] };
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        setImageUrl(null);
        setSeoAnalysis(null);
        setSeoError(null);

        let finalPrompt = `Crie uma arte para rede social com as seguintes especificações:
        - Formato: ${formData.format}
        - Produto: ${formData.productName}
        - Marca: ${formData.brandName}
        - Público-Alvo: ${formData.audience}
        - Valores/Emoções a transmitir: ${formData.values}
        - Elementos Visuais Principais: ${formData.visualElements}
        - Texto de Impacto 1: "${formData.impactText1}"
        - Texto de Impacto 2: "${formData.impactText2}"`;
        
        if (formData.impactText3.trim()) {
            finalPrompt += `\n        - Texto de Impacto 3: "${formData.impactText3}"`;
        }
        if (formData.impactText4.trim()) {
            finalPrompt += `\n        - Texto de Impacto 4: "${formData.impactText4}"`;
        }
        
        finalPrompt += `
        - Paleta de Cores: ${formData.colorPalette}
        - Atmosfera Desejada: ${formData.atmosphere}
        - Direção Estética: ${formData.aestheticDirection}
        - Tipo de Visual: ${formData.visualType}
        
        Regras importantes:
        1. Integre os textos de forma harmoniosa e legível no design. Importante: Os textos não devem sobrepor o produto principal; posicione-os em áreas de respiro da imagem.
        2. Para os textos, utilize tipografia que evoque luxo e modernidade. Fontes como 'Playfair Display', 'Cormorant Garamond' ou 'Butler' para títulos e fontes limpas como 'Montserrat', 'Lato' ou 'Poppins' para subtítulos são boas opções.
        3. O design deve ser profissional, de alta qualidade e parecer um anúncio real.`;
        
        if (whatsApp.trim()) {
            finalPrompt += `\n\n4. Inclua de forma elegante e visível o ícone do WhatsApp junto com o número: ${whatsApp.trim()}.`;
        }

        let logoForGeneration: ImageUpload | null = logoImage;
        let referenceForGeneration: ImageUpload | null = referenceImage;

        if (useBrandKit && brandKit) {
            if (brandKit.colors && brandKit.colors.length > 0) {
                finalPrompt += `\n\nAplique a seguinte paleta de cores da marca: ${brandKit.colors.join(', ')}.`;
            }
            if (brandKit.logo && !logoImage) { 
                logoForGeneration = base64ToImageUpload(brandKit.logo);
            }
            if (brandKit.brand_images && brandKit.brand_images.length > 0 && !referenceImage) {
                referenceForGeneration = base64ToImageUpload(brandKit.brand_images[0]);
            }
        }
        
        if (!logoForGeneration && formData.brandName) {
            finalPrompt += `\n\n5. Como nenhum logótipo foi fornecido, crie um logotipo de texto (wordmark) simples e elegante para a marca '${formData.brandName}' e incorpore-o de forma harmoniosa no design.`
        }

        try {
            const url = await generateImage(finalPrompt, aspectRatio, referenceForGeneration ? [referenceForGeneration] : undefined, logoForGeneration ?? undefined, null);
            setImageUrl(url);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar a arte.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAction = async (action: 'save' | 'share') => {
        if (!imageUrl) return;
        
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const fileName = "arte_social_publixy.jpg";
            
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
                const file = new File([blob], fileName, { type: 'image/jpeg' });
                await navigator.share({
                    title: 'Arte Gerada com Publixy',
                    files: [file],
                });
            } else {
                alert('A partilha não é suportada neste navegador.');
            }
        } catch (error) {
            console.error(`Erro ao ${action} a imagem:`, error);
        }
    };
    
    const tutorialSteps = [
        { icon: 'fa-pencil-alt', title: 'Preencha o Briefing', description: 'Forneça todos os detalhes da sua campanha, do produto ao público-alvo e estilo visual.' },
        { icon: 'fa-image', title: 'Gere a Arte', description: 'A IA irá interpretar o seu briefing e criar uma arte única e profissional.' },
        { icon: 'fa-download', title: 'Use e Otimize', description: "Baixe a arte, analise o SEO e use nas suas redes sociais." }
    ];

    return (
        <section id="social-post-generator-page" className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Artes para Redes Sociais</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Crie artes com a sua marca, conteúdo e o poder da IA.</p>
            </div>
            
            <HowToUse steps={tutorialSteps} title="Como Criar Artes Sociais" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <div className="space-y-6">
                    <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-pink-500 space-y-6">
                        <div className="text-center mb-4 p-4 bg-slate-800/50 rounded-lg">
                            <h3 className="font-bold text-lg text-white">🧱 Estrutura do Briefing</h3>
                            <p className="text-sm text-slate-400 mt-1">Preencha cada campo de forma objetiva e curta — isso será usado para montar o prompt automaticamente.</p>
                        </div>

                        <FormField name="productName" label="Nome do Produto" icon="fa-box" iconColor="text-pink-500" value={formData.productName} onChange={handleChange} onAIAssist={() => handleAIAssist('productName', 'Nome do Produto')} isAILoading={aiLoadingFields.productName} />
                        <FormField name="brandName" label="Marca" icon="fa-building" iconColor="text-pink-500" value={formData.brandName} onChange={handleChange} onAIAssist={() => handleAIAssist('brandName', 'Marca')} isAILoading={aiLoadingFields.brandName} />
                        <FormField
                            name="whatsApp"
                            label="WhatsApp (Opcional)"
                            icon="fab fa-whatsapp"
                            iconColor="text-green-500"
                            value={whatsApp}
                            onChange={(e) => setWhatsApp(e.target.value)}
                            placeholder="Ex: (11) 98765-4321"
                        />
                        
                        <FormField name="audience" label="Público-Alvo" icon="fa-users" iconColor="text-pink-500" value={formData.audience} onChange={handleChange} onAIAssist={() => handleAIAssist('audience', 'Público-Alvo')} isAILoading={aiLoadingFields.audience} />
                        <FormField name="values" label="Valores/Emoções Principais" icon="fa-heart" iconColor="text-pink-500" value={formData.values} onChange={handleChange} onAIAssist={() => handleAIAssist('values', 'Valores/Emoções')} isAILoading={aiLoadingFields.values} />
                        <FormField name="visualElements" label="Elementos de Destaque" icon="fa-eye" iconColor="text-pink-500" value={formData.visualElements} onChange={handleChange} onAIAssist={() => handleAIAssist('visualElements', 'Elementos de Destaque')} isAILoading={aiLoadingFields.visualElements} />
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                           <FormField name="impactText1" label="Texto de Impacto 1" icon="fa-comment-dots" iconColor="text-pink-500" value={formData.impactText1} onChange={handleChange} onAIAssist={() => handleAIAssist('impactText1', 'Texto de Impacto 1')} isAILoading={aiLoadingFields.impactText1} />
                           <FormField name="impactText2" label="Texto de Impacto 2" icon="fa-comment-dots" iconColor="text-pink-500" value={formData.impactText2} onChange={handleChange} onAIAssist={() => handleAIAssist('impactText2', 'Texto de Impacto 2')} isAILoading={aiLoadingFields.impactText2} />
                           <FormField name="impactText3" label="Texto de Impacto 3 (Opcional)" icon="fa-comment-dots" iconColor="text-pink-500" value={formData.impactText3} onChange={handleChange} onAIAssist={() => handleAIAssist('impactText3', 'Texto de Impacto 3')} isAILoading={aiLoadingFields.impactText3} />
                           <FormField name="impactText4" label="Texto de Impacto 4 (Opcional)" icon="fa-comment-dots" iconColor="text-pink-500" value={formData.impactText4} onChange={handleChange} onAIAssist={() => handleAIAssist('impactText4', 'Texto de Impacto 4')} isAILoading={aiLoadingFields.impactText4} />
                        </div>

                        <FormField name="colorPalette" label="Paleta de Cores" icon="fa-swatchbook" iconColor="text-pink-500" value={formData.colorPalette} onChange={handleChange} onAIAssist={() => handleAIAssist('colorPalette', 'Paleta de Cores')} isAILoading={aiLoadingFields.colorPalette} />
                        <FormField name="atmosphere" label="Sensação/Atmosfera Desejada" icon="fa-cloud-sun" iconColor="text-pink-500" value={formData.atmosphere} onChange={handleChange} onAIAssist={() => handleAIAssist('atmosphere', 'Atmosfera')} isAILoading={aiLoadingFields.atmosphere} />
                        <FormField name="aestheticDirection" label="Direção Estética" icon="fa-palette" iconColor="text-pink-500" value={formData.aestheticDirection} onChange={handleChange} onAIAssist={() => handleAIAssist('aestheticDirection', 'Direção Estética')} isAILoading={aiLoadingFields.aestheticDirection} />
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                                <label className="flex items-center text-sm font-semibold text-[var(--text-secondary)] group mb-1">
                                    <i className={`fas fa-crop-alt w-6 text-center text-lg mr-2 text-pink-500`}></i>
                                    Formato
                                </label>
                                <CustomSelect options={['Feed (Quadrado)', 'Story (Vertical)']} value={formData.format} onChange={(value) => setFormData(p => ({...p, format: value}))} />
                            </div>
                            <div>
                                <label className="flex items-center text-sm font-semibold text-[var(--text-secondary)] group mb-1">
                                    <i className={`fas fa-ruler-combined w-6 text-center text-lg mr-2 text-pink-500`}></i>
                                    Dimensões (px)
                                </label>
                                <input
                                    type="text"
                                    className="w-full form-input p-3 text-base bg-gray-100 dark:bg-slate-800"
                                    value={dimensions}
                                    readOnly
                                    disabled
                                />
                            </div>
                        </div>

                        <div>
                            <label className="flex items-center text-sm font-semibold text-[var(--text-secondary)] group mb-1">
                                <i className={`fas fa-user w-6 text-center text-lg mr-2 text-pink-500`}></i>
                                Tipo de Visual
                            </label>
                            <CustomSelect 
                                options={['Apenas o produto', 'Mulher', 'Mulher Plus Size', 'Homem', 'Homem Plus Size', 'Criança']} 
                                value={formData.visualType} 
                                onChange={(value) => setFormData(p => ({...p, visualType: value}))} />
                        </div>

                        <div className="pt-4 border-t border-gray-200 dark:border-slate-700">
                             <h3 className="font-bold text-lg text-white mb-2">🎨 Kit de Marca</h3>
                             {brandKit ? (
                                <div className="flex items-center justify-between bg-gray-100 dark:bg-black/30 p-3 rounded-md">
                                     <span className="text-sm font-medium text-[var(--text-primary)]">Aplicar a minha identidade visual</span>
                                     <label htmlFor="use-brand-kit" className="relative inline-flex items-center cursor-pointer">
                                         <input type="checkbox" id="use-brand-kit" className="sr-only peer" checked={useBrandKit} onChange={(e) => setUseBrandKit(e.target.checked)} />
                                         <div className="w-9 h-5 bg-gray-200 peer-focus:outline-none rounded-full peer dark:bg-slate-700 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-purple-600"></div>
                                     </label>
                                </div>
                             ) : (
                                <p className="text-xs text-[var(--text-secondary)] p-3 bg-yellow-100 dark:bg-yellow-900/50 rounded-md">Configure o seu Kit de Marca na página da sua conta para usar esta funcionalidade.</p>
                             )}
                        </div>

                        <ImageBrandingOptions
                            onReferenceImageChange={setReferenceImage}
                            onLogoImageChange={setLogoImage}
                            brandNameForLogo={formData.brandName}
                            styleForReference={formData.aestheticDirection}
                        />

                        <FormButtonGroup
                            onFillExample={handleFillExample}
                            isExampleLoading={exampleLoading}
                            isSubmitting={isLoading}
                            submitText="Gerar Arte"
                            submitIcon="fa-palette"
                        />
                    </form>
                     {imageUrl && (
                        <div className="mt-8 text-center animate-fadeIn">
                             <button
                                onClick={handleOptimizeSeo}
                                className="w-full btn-main fx-slide bg-gradient-to-r from-teal-500 to-cyan-500"
                                disabled={isSeoLoading}
                            >
                                {isSeoLoading ? <span className="loading-dots">A Otimizar</span> : <><span><i className="fas fa-chart-line mr-2"></i>Otimizar SEO</span></>}
                            </button>
                        </div>
                    )}
                    {isSeoLoading && <div className="text-center p-4"><span className="loading-dots">A analisar SEO...</span></div>}
                    {seoError && <div className="text-center p-4 text-red-500">{seoError}</div>}
                    {seoAnalysis && <SeoAnalysisCard analysis={seoAnalysis} />}
                </div>
                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0">
                    {isLoading && (
                        <div className="flex flex-col items-center justify-center text-center text-[var(--text-secondary)] h-full animate-fadeIn">
                            <div className="spinner mb-4"></div>
                            <p className="text-lg font-semibold text-[var(--text-headings)]">A gerar arte...</p>
                            <p className="mt-2 text-sm">A IA está a desenhar a sua arte.</p>
                        </div>
                    )}
                    {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                    {imageUrl ? (
                        <>
                            <img src={imageUrl} alt="Arte gerada" className="max-w-full max-h-[500px] rounded-lg shadow-lg" />
                            <div className="flex items-center space-x-2 mt-4">
                                <button onClick={() => handleAction('save')} className="btn-secondary text-sm"><i className="fas fa-save mr-2"></i>Salvar</button>
                                <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm"><i className="fas fa-share-alt mr-2"></i>Partilhar</button>
                            </div>
                        </>
                    ) : ( !isLoading && !error &&
                        <div className="text-center text-gray-500 dark:text-gray-400">
                            <i className="fas fa-image fa-3x mb-4"></i>
                            <p>A sua arte aparecerá aqui.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default SocialPostGeneratorPage;