import React, { useState, useEffect } from 'react';
import { generateImage, generateFormExample, generateTextSuggestion, generateBannerVariations, urlToImageUpload, findLogoUrl, findReferenceImageUrl } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import ImageBrandingOptions from '../components/ImageBrandingOptions';
import { ImageUpload } from '../types';
import FormField from '../components/FormField';
import FormButtonGroup from '../components/FormButtonGroup';
import VariationSuggestions from '../components/VariationSuggestions';

const PromotionalBannerGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        headline: 'GRANDE LIQUIDAÇÃO',
        offer: 'Até 50% de Desconto em Toda a Loja!',
        brandName: 'Moda Urbana',
        style: 'Vibrante e chamativo, com cores fortes e fontes em negrito',
    });
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [referenceImage, setReferenceImage] = useState<ImageUpload | null>(null);
    const [logoImage, setLogoImage] = useState<ImageUpload | null>(null);
    const [aiLoadingFields, setAiLoadingFields] = useState<Partial<Record<keyof typeof formData, boolean>>>({});
    const [variations, setVariations] = useState<any[]>([]);
    const [variationsLoading, setVariationsLoading] = useState(false);
    const [logoUrl, setLogoUrl] = useState('');
    const [isLogoUrlLoading, setIsLogoUrlLoading] = useState(false);
    const [referenceImageUrl, setReferenceImageUrl] = useState('');
    const [isReferenceImageUrlLoading, setIsReferenceImageUrlLoading] = useState(false);

    useEffect(() => {
        const convertUrl = async () => {
            if (logoUrl && /^https?:\/\//.test(logoUrl)) {
                const imageUpload = await urlToImageUpload(logoUrl);
                setLogoImage(imageUpload);
            } else {
                setLogoImage(null);
            }
        };
        convertUrl();
    }, [logoUrl]);

    useEffect(() => {
        const convertUrl = async () => {
            if (referenceImageUrl && /^https?:\/\//.test(referenceImageUrl)) {
                const imageUpload = await urlToImageUpload(referenceImageUrl);
                setReferenceImage(imageUpload);
            } else {
                setReferenceImage(null);
            }
        };
        convertUrl();
    }, [referenceImageUrl]);

    const handleAILogoUrl = async () => {
        if (!formData.brandName) {
            setError("Por favor, preencha o nome da marca primeiro.");
            return;
        }
        setIsLogoUrlLoading(true);
        try {
            const url = await findLogoUrl(formData.brandName);
            setLogoUrl(url);
        } catch (err: any) {
            setError(err.message || "Não foi possível encontrar um logótipo para esta marca.");
        } finally {
            setIsLogoUrlLoading(false);
        }
    };

    const handleAIReferenceUrl = async () => {
        const prompt = formData.headline || formData.offer || 'faixa promocional';
        setIsReferenceImageUrlLoading(true);
        try {
            const url = await findReferenceImageUrl(`Para uma faixa promocional sobre ${prompt}`);
            setReferenceImageUrl(url);
        } catch (err: any) {
            setError(err.message || "Não foi possível encontrar uma imagem de referência.");
        } finally {
            setIsReferenceImageUrlLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleAIAssist = async (fieldName: keyof typeof formData, fieldLabel: string) => {
        setAiLoadingFields(prev => ({ ...prev, [fieldName]: true }));
        try {
            const contextPrompt = `para uma faixa promocional para "${formData.brandName}" sobre "${formData.headline}"`;
            const suggestionPrompt = `Gere um exemplo criativo e conciso para o campo de formulário "${fieldLabel}". O contexto é: ${contextPrompt}. A resposta deve ser apenas o texto para o campo, sem aspas.`;
            const suggestion = await generateTextSuggestion(suggestionPrompt);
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
        const prompt = "Gere um exemplo criativo para uma faixa promocional de uma livraria anunciando uma 'Semana do Livro'.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                headline: { type: Type.STRING },
                offer: { type: Type.STRING },
                brandName: { type: Type.STRING },
                style: { type: Type.STRING },
            },
        };
        try {
            const exampleData = await generateFormExample(prompt, schema, referenceImage ?? undefined);
            setFormData(exampleData);
        } catch (err) {
            console.error(err);
            setError("Não foi possível gerar um exemplo.");
        } finally {
            setExampleLoading(false);
        }
    };

    const handleGenerateVariations = async () => {
        setVariationsLoading(true);
        setVariations([]);
        setError(null);
        try {
            const results = await generateBannerVariations(formData);
            setVariations(results);
        } catch (err: any) {
            setError(err.message || 'Falha ao gerar variações.');
        } finally {
            setVariationsLoading(false);
        }
    };

    const handleSelectVariation = (variation: any) => {
        setFormData(prev => ({
            ...prev,
            headline: variation.headline || prev.headline,
            offer: variation.offer || prev.offer,
            style: variation.style || prev.style
        }));
        setVariations([]);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        setImageUrl(null);
        try {
            const prompt = `Crie um design de faixa promocional (formato 16:9). Título principal: "${formData.headline}". Oferta/subtítulo: "${formData.offer}". Marca: "${formData.brandName}". O estilo do design deve ser ${formData.style}.`;
            const url = await generateImage(prompt, '16:9', referenceImage ? [referenceImage] : undefined, logoImage ?? undefined);
            setImageUrl(url);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar a faixa.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAction = async (action: 'save' | 'share') => {
        if (!imageUrl) return;
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const fileName = "faixa_promocional_publixy.jpg";
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = fileName; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: 'image/jpeg' });
                await navigator.share({ title: 'Faixa Gerada com Publixy', files: [file] });
            } else { alert('A partilha não é suportada neste navegador.'); }
        } catch (error) { console.error(`Erro ao ${action} a imagem:`, error); }
    };

    const tutorialSteps = [
        { icon: 'fa-pencil-alt', title: 'Defina a Mensagem', description: 'Insira o título principal, a oferta e o nome da marca para o seu banner.' },
        { icon: 'fa-palette', title: 'Descreva o Estilo', description: 'Detalhe o estilo visual, cores e atmosfera que você deseja.' },
        { icon: 'fa-download', title: 'Gere e Baixe', description: 'Clique para gerar e baixe o design do seu novo banner promocional.' }
    ];

    return (
        <section className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Faixas Promocionais</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Crie faixas e banners de grande formato para as suas campanhas.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Criar uma Faixa Promocional" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-yellow-500 space-y-6">
                    <FormField name="headline" label="Título Principal" icon="fa-font" iconColor="text-yellow-500" value={formData.headline} onChange={handleChange} onAIAssist={() => handleAIAssist('headline', 'Título Principal')} isAILoading={aiLoadingFields.headline} />
                    <FormField name="offer" label="Oferta / Subtítulo" icon="fa-tag" iconColor="text-yellow-500" value={formData.offer} onChange={handleChange} onAIAssist={() => handleAIAssist('offer', 'Oferta / Subtítulo')} isAILoading={aiLoadingFields.offer} />
                    <FormField name="brandName" label="Nome da Marca (Opcional)" icon="fa-building" iconColor="text-yellow-500" value={formData.brandName} onChange={handleChange} onAIAssist={() => handleAIAssist('brandName', 'Nome da Marca')} isAILoading={aiLoadingFields.brandName} />
                    <FormField name="style" label="Estilo Visual" icon="fa-palette" iconColor="text-yellow-500" value={formData.style} onChange={handleChange} onAIAssist={() => handleAIAssist('style', 'Estilo Visual')} isAILoading={aiLoadingFields.style} />

                    <ImageBrandingOptions
                        onReferenceImageChange={setReferenceImage}
                        onLogoImageChange={setLogoImage}
                        brandNameForLogo={formData.brandName}
                        styleForReference={formData.style}
                    />

                    <div className="!mt-8 border-t border-gray-200 dark:border-slate-700 pt-6">
                        <button
                            type="button"
                            onClick={handleGenerateVariations}
                            className="w-full btn-secondary text-purple-600 dark:text-purple-400 border-purple-500 hover:bg-purple-50 dark:hover:bg-purple-900/40"
                            disabled={variationsLoading || isLoading}
                        >
                            {variationsLoading ? <span className="loading-dots">A Sugerir</span> : <><i className="fas fa-magic-wand-sparkles mr-2"></i>Sugerir Variações de Texto e Estilo</>}
                        </button>
                    </div>
                    
                    <VariationSuggestions
                        variations={variations}
                        isLoading={variationsLoading}
                        onSelect={handleSelectVariation}
                        fields={[
                            { key: 'headline', label: 'Título' },
                            { key: 'offer', label: 'Oferta' },
                            { key: 'style', label: 'Estilo' },
                        ]}
                    />

                    <FormButtonGroup onFillExample={handleFillExample} isExampleLoading={exampleLoading} isSubmitting={isLoading} submitText="Gerar Faixa" submitIcon="fa-magic-wand-sparkles" />
                </form>
                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0">
                    {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A criar design</div></div>}
                    {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                    {imageUrl ? (
                        <>
                            <img src={imageUrl} alt="Banner promocional gerado" className="max-w-full max-h-[500px] rounded-lg shadow-md" />
                            <div className="flex items-center space-x-2 mt-4">
                                <button onClick={() => handleAction('save')} className="btn-secondary text-sm">Salvar</button>
                                <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm">Partilhar</button>
                            </div>
                        </>
                    ) : ( !isLoading && !error &&
                        <div className="text-center text-gray-500 dark:text-gray-400">
                           <i className="fas fa-ad fa-3x mb-4"></i>
                           <p>A sua faixa promocional aparecerá aqui.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default PromotionalBannerGeneratorPage;
