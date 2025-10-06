import React, { useState } from 'react';
import { generateGoogleAds, generateFormExample, generateTextSuggestion } from '../services/geminiService';
import { GoogleAdVariation, ImageUpload } from '../types';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import ImageBrandingOptions from '../components/ImageBrandingOptions';
import FormField from '../components/FormField';
import FormButtonGroup from '../components/FormButtonGroup';

const GoogleAdsGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        businessName: 'Publixy AI',
        description: 'Plataforma de marketing com IA para gerar anúncios, vídeos e landing pages.',
        keywords: 'marketing digital, IA para marketing, gerador de anúncios',
        url: 'https://publixy.com',
        toneOfVoice: 'Profissional',
    });
    const [errors, setErrors] = useState<Partial<Record<keyof typeof formData, string>>>({});
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [adResults, setAdResults] = useState<GoogleAdVariation[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [referenceImage, setReferenceImage] = useState<ImageUpload | null>(null);
    const [logoImage, setLogoImage] = useState<ImageUpload | null>(null);
    const [aiLoadingFields, setAiLoadingFields] = useState<Partial<Record<keyof typeof formData, boolean>>>({});

    const validateField = (name: keyof typeof formData, value: string): string => {
        if (!value.trim()) {
            return 'Este campo é obrigatório.';
        }
        if (name === 'url' && !/^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/i.test(value)) {
            return 'Por favor, insira um URL válido (ex: https://site.com).';
        }
        return '';
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name as keyof typeof formData]: value });
        if (errors[name as keyof typeof formData]) {
            setErrors(prev => ({ ...prev, [name]: undefined }));
        }
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        const error = validateField(name as keyof typeof formData, value);
        setErrors(prev => ({ ...prev, [name]: error || undefined }));
    };

    const handleAIAssist = async (fieldName: keyof typeof formData, fieldLabel: string) => {
        setAiLoadingFields(prev => ({ ...prev, [fieldName]: true }));
        try {
            const contextPrompt = `para uma campanha de Google Ads para "${formData.businessName}"`;
            const suggestionPrompt = `Gere um exemplo criativo e conciso para o campo de formulário "${fieldLabel}". O contexto é: ${contextPrompt}. A resposta deve ser apenas o texto para o campo, sem aspas.`;
            const suggestion = await generateTextSuggestion(suggestionPrompt, referenceImage ?? undefined, logoImage ?? undefined);
            setFormData(prev => ({ ...prev, [fieldName]: suggestion.trim().replace(/^"|"$/g, '') }));
            if (errors[fieldName]) {
                setErrors(prev => ({ ...prev, [fieldName]: undefined }));
            }
        } catch (err) {
            console.error(`AI assist failed for ${String(fieldName)}:`, err);
            setError(`Falha ao gerar sugestão para ${fieldLabel}.`);
        } finally {
            setAiLoadingFields(prev => ({ ...prev, [fieldName]: false }));
        }
    };

    const handleFillExample = async () => {
        setExampleLoading(true);
        setErrors({});
        const prompt = "Gere um exemplo criativo para uma campanha de Google Ads de uma floricultura local.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                businessName: { type: Type.STRING },
                description: { type: Type.STRING },
                keywords: { type: Type.STRING },
                url: { type: Type.STRING },
                toneOfVoice: { type: Type.STRING },
            },
        };
        try {
            const exampleData = await generateFormExample(prompt, schema, referenceImage ?? undefined, formData.businessName, logoImage ?? undefined);
            setFormData(exampleData);
        } catch (err) {
            console.error(err);
            setError("Não foi possível gerar um exemplo.");
        } finally {
            setExampleLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        const newErrors: Partial<Record<keyof typeof formData, string>> = {};
        const formIsValid = (Object.keys(formData) as Array<keyof typeof formData>).every(key => {
            const error = validateField(key, formData[key]);
            if (error) {
                newErrors[key] = error;
            }
            return !error;
        });

        if (!formIsValid) {
            setErrors(newErrors);
            return;
        }

        setIsLoading(true);
        setError(null);
        setAdResults([]);

        try {
            const results = await generateGoogleAds(formData, referenceImage ?? undefined);
            setAdResults(results);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro desconhecido.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleCopy = (textToCopy: string) => {
        navigator.clipboard.writeText(textToCopy);
    };
    
    const tutorialSteps = [
        { icon: 'fa-pencil-alt', title: 'Preencha os Detalhes', description: 'Forneça informações sobre seu negócio, palavras-chave e URL.' },
        { icon: 'fa-magic-wand-sparkles', title: 'Gere Variações', description: "Clique em 'Gerar Anúncios' para a IA criar títulos e descrições otimizados." },
        { icon: 'fa-copy', title: 'Copie para o Google Ads', description: 'Copie os textos gerados e cole diretamente na sua campanha do Google.' }
    ];

    return (
        <section id="google-ads-generator-page" className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Anúncios para Google</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Crie campanhas de pesquisa de alta performance em segundos.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Gerar Anúncios Google" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form id="google-ad-form" onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-red-500 space-y-6" noValidate>
                    <FormField
                        name="businessName"
                        label="Nome do Negócio"
                        icon="fa-briefcase"
                        iconColor="text-red-500"
                        value={formData.businessName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={errors.businessName}
                        onAIAssist={() => handleAIAssist('businessName', 'Nome do Negócio')}
                        isAILoading={aiLoadingFields.businessName}
                    />
                     <FormField
                        name="description"
                        label="Descrição do Negócio/Produto"
                        icon="fa-align-left"
                        iconColor="text-red-500"
                        type="textarea"
                        rows={3}
                        value={formData.description}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={errors.description}
                        onAIAssist={() => handleAIAssist('description', 'Descrição do Negócio')}
                        isAILoading={aiLoadingFields.description}
                    />
                    <FormField
                        name="keywords"
                        label="Palavras-chave Principais"
                        icon="fa-key"
                        iconColor="text-red-500"
                        value={formData.keywords}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={errors.keywords}
                        placeholder="Separadas por vírgula"
                        onAIAssist={() => handleAIAssist('keywords', 'Palavras-chave Principais')}
                        isAILoading={aiLoadingFields.keywords}
                    />
                    <FormField
                        name="url"
                        label="URL Final"
                        icon="fa-link"
                        iconColor="text-red-500"
                        type="url"
                        value={formData.url}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={errors.url}
                        placeholder="https://oseusite.com"
                        onAIAssist={() => handleAIAssist('url', 'URL Final')}
                        isAILoading={aiLoadingFields.url}
                    />
                    <FormField
                        name="toneOfVoice"
                        label="Tom de Voz"
                        icon="fa-microphone-alt"
                        iconColor="text-red-500"
                        type="select"
                        value={formData.toneOfVoice}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        options={['Profissional', 'Amigável', 'Urgente', 'Inspirador', 'Divertido']}
                    />
                    
                    <ImageBrandingOptions
                        onReferenceImageChange={setReferenceImage}
                        onLogoImageChange={setLogoImage}
                        hideLogo={true}
                    />
                    
                    <FormButtonGroup
                        onFillExample={handleFillExample}
                        isExampleLoading={exampleLoading}
                        isSubmitting={isLoading}
                        submitText="Gerar Anúncios"
                        submitIcon="fa-magic-wand-sparkles"
                    />
                </form>
                <div id="ad-results-container" className="space-y-6">
                    {isLoading && (
                        <div className="flex flex-col items-center justify-center text-center text-[var(--text-secondary)] min-h-[500px] lg:min-h-full animate-fadeIn">
                            <div className="spinner mb-4"></div>
                            <p className="text-lg font-semibold text-[var(--text-headings)]">A gerar anúncios...</p>
                            <p className="mt-2 text-sm">A IA está a criar as suas campanhas.</p>
                        </div>
                    )}
                    {error && (
                        <div className="text-center text-red-500 pt-16">
                            <i className="fas fa-exclamation-triangle fa-3x mb-4"></i>
                            <p>Ocorreu um erro: {error}</p>
                        </div>
                    )}
                    {!isLoading && !error && adResults.length === 0 && (
                         <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0 text-center text-gray-500 dark:text-gray-400">
                            <i className="fab fa-google fa-3x mb-4"></i>
                            <p>Os seus anúncios para Google aparecerão aqui.</p>
                        </div>
                    )}
                    {adResults.map((ad, index) => (
                        <div key={index} className="animate-fadeInUp" style={{ animationDelay: `${index * 150}ms` }}>
                            <div className="bg-white/75 dark:bg-slate-900/50 p-6 rounded-lg border border-gray-200/80 dark:border-slate-800 shadow-sm">
                                <h4 className="text-lg font-bold text-purple-700 dark:text-purple-400 mb-2">Variação {index + 1}</h4>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-500 dark:text-gray-500 mb-1">TÍTULOS</label>
                                        <ul className="space-y-1">
                                            {ad.headlines.map((h, i) => <li key={i} className="form-input bg-gray-50 dark:bg-black/20 p-2 text-sm flex justify-between items-center"><span>{h}</span><button onClick={() => handleCopy(h)} className="text-gray-400 hover:text-gray-800 dark:hover:text-white ml-2" title="Copiar"><i className="fas fa-copy"></i></button></li>)}
                                        </ul>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-500 dark:text-gray-500 mb-1">DESCRIÇÕES</label>
                                        <ul className="space-y-1">
                                            {ad.descriptions.map((d, i) => <li key={i} className="form-input bg-gray-50 dark:bg-black/20 p-2 text-sm flex justify-between items-center"><span>{d}</span><button onClick={() => handleCopy(d)} className="text-gray-400 hover:text-gray-800 dark:hover:text-white ml-2" title="Copiar"><i className="fas fa-copy"></i></button></li>)}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default GoogleAdsGeneratorPage;
