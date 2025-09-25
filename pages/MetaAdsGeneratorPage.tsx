import React, { useState } from 'react';
import { generateMetaAds, generateImage, generateFormExample } from '../services/geminiService';
import { AdVariation } from '../types';
import HowToUse from '../components/HowToUse';
import ImageBrandingOptions, { ImageUpload } from '../components/ImageBrandingOptions';
import { Type } from '@google/genai';


const MetaAdsGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        objective: 'Vender curso de marketing digital',
        link: 'https://oseusite.com/curso',
        audience: 'Empreendedores, 25-45 anos, interessados em marketing digital',
        budget: 'R$ 50/dia',
        tone: 'Profissional',
        cta: 'Saber Mais',
    });
    const [errors, setErrors] = useState<Partial<Record<keyof typeof formData, string>>>({});
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [adResults, setAdResults] = useState<AdVariation[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [referenceImage, setReferenceImage] = useState<ImageUpload | null>(null);
    const [logoImage, setLogoImage] = useState<ImageUpload | null>(null);
    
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
        const name = e.target.id.replace('ad-', '') as keyof typeof formData;
        const value = e.target.value;
        setFormData({ ...formData, [name]: value });
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: undefined }));
        }
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const name = e.target.id.replace('ad-', '') as keyof typeof formData;
        const value = e.target.value;
        const error = validateField(name, value);
        setErrors(prev => ({ ...prev, [name]: error || undefined }));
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
            const exampleData = await generateFormExample(prompt, schema);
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
            
            const variationsWithImages = await Promise.all(results.map(async (ad: AdVariation) => {
                try {
                    const imageUrl = await generateImage(ad.image_prompt, '1:1', referenceImage ?? undefined, logoImage ?? undefined);
                    return { ...ad, imageUrl };
                } catch (imgErr) {
                    console.error("Image generation failed for ad:", ad.headline, imgErr);
                    return { ...ad, imageUrl: 'https://picsum.photos/512' }; 
                }
            }));
            
            setAdResults(variationsWithImages);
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
                    <div className="space-y-1">
                        <label htmlFor="ad-objective" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                            <i className="fas fa-bullseye w-6 text-center text-lg mr-2 text-purple-500"></i>
                            Objetivo
                        </label>
                        <input type="text" id="ad-objective" className={`w-full form-input p-3 text-base ${errors.objective ? 'form-input--invalid' : ''}`} placeholder="Ex: Vender curso de marketing digital" value={formData.objective} onChange={handleChange} onBlur={handleBlur} />
                        {errors.objective && <p className="text-red-500 text-xs mt-1">{errors.objective}</p>}
                    </div>
                    <div className="space-y-1">
                        <label htmlFor="ad-link" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                            <i className="fas fa-link w-6 text-center text-lg mr-2 text-purple-500"></i>
                            Link de Destino
                        </label>
                        <input type="url" id="ad-link" className={`w-full form-input p-3 text-base ${errors.link ? 'form-input--invalid' : ''}`} placeholder="https://oseusite.com/curso" value={formData.link} onChange={handleChange} onBlur={handleBlur} />
                        {errors.link && <p className="text-red-500 text-xs mt-1">{errors.link}</p>}
                    </div>
                    <div className="space-y-1">
                        <label htmlFor="ad-audience" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                            <i className="fas fa-users w-6 text-center text-lg mr-2 text-purple-500"></i>
                            Público-Alvo
                        </label>
                        <textarea id="ad-audience" rows={3} className={`w-full form-textarea p-3 text-base ${errors.audience ? 'form-textarea--invalid' : ''}`} placeholder="Ex: Empreendedores, 25-45 anos..." value={formData.audience} onChange={handleChange} onBlur={handleBlur}></textarea>
                        {errors.audience && <p className="text-red-500 text-xs mt-1">{errors.audience}</p>}
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-1">
                            <label htmlFor="ad-tone" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                                <i className="fas fa-microphone-alt w-6 text-center text-lg mr-2 text-purple-500"></i>
                                Tom de Voz
                            </label>
                            <select id="ad-tone" className="w-full form-select p-3 text-base" value={formData.tone} onChange={handleChange} onBlur={handleBlur}>
                                <option>Profissional</option><option>Amigável</option><option>Urgente</option><option>Inspirador</option><option>Divertido</option>
                            </select>
                        </div>
                        <div className="space-y-1">
                            <label htmlFor="ad-budget" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                                <i className="fas fa-dollar-sign w-6 text-center text-lg mr-2 text-purple-500"></i>
                                Orçamento Diário
                            </label>
                            <input type="text" id="ad-budget" className={`w-full form-input p-3 text-base ${errors.budget ? 'form-input--invalid' : ''}`} placeholder="Ex: R$ 50/dia" value={formData.budget} onChange={handleChange} onBlur={handleBlur} />
                            {errors.budget && <p className="text-red-500 text-xs mt-1">{errors.budget}</p>}
                        </div>
                    </div>
                     <div className="space-y-1">
                        <label htmlFor="ad-cta" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                            <i className="fas fa-mouse-pointer w-6 text-center text-lg mr-2 text-purple-500"></i>
                            Call to Action (CTA)
                        </label>
                        <select id="ad-cta" className="w-full form-select p-3 text-base" value={formData.cta} onChange={handleChange} onBlur={handleBlur}>
                            <option>Saber Mais</option><option>Comprar Agora</option><option>Registar</option><option>Contacte-nos</option>
                        </select>
                    </div>

                    <ImageBrandingOptions
                        onReferenceImageChange={setReferenceImage}
                        onLogoImageChange={setLogoImage}
                    />

                    <div className="flex flex-col sm:flex-row gap-4 !mt-8">
                         <button type="button" onClick={handleFillExample} className="w-full btn-secondary flex-1" disabled={exampleLoading || isLoading}>
                            {exampleLoading ? <span className="loading-dots">A Ajudar</span> : <><i className="fas fa-lightbulb mr-2"></i>Preencher Exemplo</>}
                        </button>
                        <button type="submit" className="w-full btn-primary flex-1" disabled={isLoading}>
                            {isLoading ? <span className="loading-dots">A Gerar</span> : <><i className="fas fa-magic-wand-sparkles mr-2"></i>Gerar Criativos</>}
                        </button>
                    </div>
                </form>
                <div id="ad-results-container" className="space-y-6">
                    {isLoading && (
                        <div className="text-center text-gray-500 dark:text-gray-400 pt-16">
                            <div className="loading-dots text-2xl">A gerar criativos</div>
                            <p className="mt-4">A IA está a criar as suas campanhas...</p>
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