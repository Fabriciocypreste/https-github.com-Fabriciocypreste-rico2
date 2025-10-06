import React, { useState } from 'react';
import { generateMetaAds, generateImage, generateFormExample, generateTextSuggestion } from '../services/geminiService';
import { AdVariation, ImageUpload } from '../types';
import HowToUse from '../components/HowToUse';
import ImageBrandingOptions from '../components/ImageBrandingOptions';
import { Type } from '@google/genai';
import FormField from '../components/FormField';
import FormButtonGroup from '../components/FormButtonGroup';


const MetaAdsGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        objective: 'Vender curso de marketing digital',
        link: 'https://oseusite.com/curso',
        audience: 'Empreendedores, 25-45 anos, interessados em marketing digital',
        budget: 'R$ 50/dia',
        tone: 'Profissional',
        cta: 'Saber Mais',
    });
    const [visualType, setVisualType] = useState('Apenas o produto');
    const [errors, setErrors] = useState<Partial<Record<keyof typeof formData, string>>>({});
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [adResults, setAdResults] = useState<AdVariation[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [referenceImage, setReferenceImage] = useState<ImageUpload | null>(null);
    const [logoImage, setLogoImage] = useState<ImageUpload | null>(null);
    const [aiLoadingFields, setAiLoadingFields] = useState<Partial<Record<keyof typeof formData, boolean>>>({});
    
    const validateField = (name: keyof typeof formData, value: string): string => {
        if (!value.trim()) {
            return 'Este campo é obrigatório.';
        }
        if (name === 'link' && !/^(https?|ftp):\/\/[^\s/$.?#].[^\s]*$/i.test(value)) {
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
            const contextPrompt = `para uma campanha de Meta Ads com o objetivo de "${formData.objective}"`;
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
        const prompt = "Gere um exemplo criativo para uma campanha de Meta Ads para uma nova marca de café artesanal.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                objective: { type: Type.STRING },
                link: { type: Type.STRING },
                audience: { type: Type.STRING },
                budget: { type: Type.STRING },
                tone: { type: Type.STRING },
                cta: { type: Type.STRING },
            },
        };
        try {
            const exampleData = await generateFormExample(prompt, schema, referenceImage ?? undefined, undefined, logoImage ?? undefined);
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
            const results = await generateMetaAds({
                objective: formData.objective,
                link: formData.link,
                audience: formData.audience,
                budget: formData.budget,
                toneOfVoice: formData.tone,
                cta: formData.cta,
            }, referenceImage ?? undefined);
            
            setAdResults(results); // The service now handles image generation internally
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro desconhecido.');
        } finally {
            setIsLoading(false);
        }
    };

    const tutorialSteps = [
        { icon: 'fa-pencil-alt', title: 'Preencha os Detalhes', description: 'Forneça informações sobre sua campanha, como objetivo, público e tom de voz.' },
        { icon: 'fa-magic-wand-sparkles', title: 'Gere Variações', description: "Clique em 'Gerar Criativos' para que a IA crie múltiplas opções de anúncios." },
        { icon: 'fa-download', title: 'Use os Anúncios', description: 'Copie, salve ou compartilhe os textos e imagens gerados.' }
    ];

    return (
        <section id="meta-ads-generator-page" className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Anúncios para Meta</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Crie criativos para Facebook & Instagram em segundos com IA.</p>
            </div>
            
            <HowToUse steps={tutorialSteps} title="Como Gerar Anúncios" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form id="meta-ad-form" className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-purple-500 space-y-6" onSubmit={handleSubmit} noValidate>
                    <FormField
                        name="objective"
                        label="Objetivo"
                        icon="fa-bullseye"
                        iconColor="text-purple-500"
                        value={formData.objective}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={errors.objective}
                        placeholder="Ex: Vender curso de marketing digital"
                        onAIAssist={() => handleAIAssist('objective', 'Objetivo da Campanha')}
                        isAILoading={aiLoadingFields.objective}
                    />
                     <FormField
                        name="link"
                        label="Link de Destino"
                        icon="fa-link"
                        iconColor="text-purple-500"
                        type="url"
                        value={formData.link}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={errors.link}
                        placeholder="https://oseusite.com/curso"
                        onAIAssist={() => handleAIAssist('link', 'Link de Destino')}
                        isAILoading={aiLoadingFields.link}
                    />
                    <FormField
                        name="audience"
                        label="Público-Alvo"
                        icon="fa-users"
                        iconColor="text-purple-500"
                        type="textarea"
                        rows={3}
                        value={formData.audience}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={errors.audience}
                        placeholder="Ex: Empreendedores, 25-45 anos..."
                        onAIAssist={() => handleAIAssist('audience', 'Público-Alvo')}
                        isAILoading={aiLoadingFields.audience}
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <FormField
                            name="tone"
                            label="Tom de Voz"
                            icon="fa-microphone-alt"
                            iconColor="text-purple-500"
                            type="select"
                            value={formData.tone}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            options={['Profissional', 'Amigável', 'Urgente', 'Inspirador', 'Divertido']}
                        />
                         <FormField
                            name="budget"
                            label="Orçamento Diário"
                            icon="fa-dollar-sign"
                            iconColor="text-purple-500"
                            value={formData.budget}
                            onChange={handleChange}
                            onBlur={handleBlur}
                            error={errors.budget}
                            placeholder="Ex: R$ 50/dia"
                            onAIAssist={() => handleAIAssist('budget', 'Orçamento Diário')}
                            isAILoading={aiLoadingFields.budget}
                        />
                    </div>
                     <FormField
                        name="cta"
                        label="Call to Action (CTA)"
                        icon="fa-mouse-pointer"
                        iconColor="text-purple-500"
                        type="select"
                        value={formData.cta}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        options={['Saber Mais', 'Comprar Agora', 'Registar', 'Contacte-nos']}
                    />
                     <FormField
                        name="visualType"
                        label="Tipo de Visual"
                        icon="fa-user"
                        iconColor="text-purple-500"
                        type="select"
                        value={visualType}
                        onChange={(e) => setVisualType(e.target.value)}
                        options={['Apenas o produto', 'Mulher', 'Mulher Plus Size', 'Homem', 'Homem Plus Size', 'Criança']}
                    />

                    <ImageBrandingOptions
                        onReferenceImageChange={setReferenceImage}
                        onLogoImageChange={setLogoImage}
                    />
                    
                    <FormButtonGroup
                        onFillExample={handleFillExample}
                        isExampleLoading={exampleLoading}
                        isSubmitting={isLoading}
                        submitText="Gerar Criativos"
                        submitIcon="fa-magic-wand-sparkles"
                    />

                </form>
                <div id="ad-results-container" className="space-y-6">
                    {isLoading && (
                        <div className="flex flex-col items-center justify-center text-center text-[var(--text-secondary)] min-h-[500px] lg:min-h-full animate-fadeIn">
                            <div className="spinner mb-4"></div>
                            <p className="text-lg font-semibold text-[var(--text-headings)]">A gerar criativos...</p>
                            <p className="mt-2 text-sm">A IA está a criar as suas campanhas, isto pode demorar um momento.</p>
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
                            <i className="fas fa-bullhorn fa-3x mb-4"></i>
                            <p>Os seus criativos de anúncio aparecerão aqui.</p>
                        </div>
                    )}
                    {adResults.map((ad, index) => (
                        <div key={index} className="animate-fadeInUp" style={{ animationDelay: `${index * 150}ms`}}>
                            <div className="bg-white/75 dark:bg-slate-900/50 backdrop-blur-md border border-gray-200/80 dark:border-slate-800 p-6 rounded-lg shadow-lg shadow-purple-500/5">
                                <h4 className="text-lg font-bold text-purple-600 dark:text-purple-400 mb-2">Variação {index + 1}</h4>
                                {ad.imageUrl && <img src={ad.imageUrl} alt={ad.headline} className="w-full rounded-md mb-4 aspect-square object-cover" />}
                                <div className="space-y-4">
                                    <div><label className="block text-xs font-semibold text-gray-500 dark:text-gray-500 mb-1">HEADLINE</label><div className="form-input p-2 text-sm">{ad.headline}</div></div>
                                    <div><label className="block text-xs font-semibold text-gray-500 dark:text-gray-500 mb-1">TEXTO PRINCIPAL</label><div className="form-textarea p-2 text-sm whitespace-pre-wrap">{ad.primary_text}</div></div>
                                    <div><label className="block text-xs font-semibold text-gray-500 dark:text-gray-500 mb-1"><i className="fas fa-image mr-2"></i>PROMPT PARA IMAGEM</label><div className="form-input p-2 text-sm text-cyan-600 dark:text-cyan-400 italic">{ad.image_prompt}</div></div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default MetaAdsGeneratorPage;
