import React, { useState } from 'react';
import { generateGoogleAds, generateFormExample } from '../services/geminiService';
import { GoogleAdVariation } from '../types';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import ImageBrandingOptions, { ImageUpload } from '../components/ImageBrandingOptions';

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
        const { id: name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        if (errors[name as keyof typeof formData]) {
            setErrors(prev => ({ ...prev, [name]: undefined }));
        }
    };

    const handleBlur = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { id: name, value } = e.target;
        const error = validateField(name as keyof typeof formData, value);
        setErrors(prev => ({ ...prev, [name]: error || undefined }));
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
                    <div className="space-y-1">
                        <label htmlFor="businessName" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-briefcase w-6 text-center text-lg mr-2 text-red-500"></i>Nome do Negócio</label>
                        <input type="text" id="businessName" className={`w-full form-input p-3 text-base ${errors.businessName ? 'form-input--invalid' : ''}`} value={formData.businessName} onChange={handleChange} onBlur={handleBlur} />
                        {errors.businessName && <p className="text-red-500 text-xs mt-1">{errors.businessName}</p>}
                    </div>
                    <div className="space-y-1">
                        <label htmlFor="description" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-align-left w-6 text-center text-lg mr-2 text-red-500"></i>Descrição do Negócio/Produto</label>
                        <textarea id="description" rows={3} className={`w-full form-textarea p-3 text-base ${errors.description ? 'form-textarea--invalid' : ''}`} value={formData.description} onChange={handleChange} onBlur={handleBlur}></textarea>
                        {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
                    </div>
                    <div className="space-y-1">
                        <label htmlFor="keywords" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-key w-6 text-center text-lg mr-2 text-red-500"></i>Palavras-chave Principais</label>
                        <input type="text" id="keywords" className={`w-full form-input p-3 text-base ${errors.keywords ? 'form-input--invalid' : ''}`} placeholder="Separadas por vírgula" value={formData.keywords} onChange={handleChange} onBlur={handleBlur} />
                        {errors.keywords && <p className="text-red-500 text-xs mt-1">{errors.keywords}</p>}
                    </div>
                    <div className="space-y-1">
                        <label htmlFor="url" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-link w-6 text-center text-lg mr-2 text-red-500"></i>URL Final</label>
                        <input type="url" id="url" className={`w-full form-input p-3 text-base ${errors.url ? 'form-input--invalid' : ''}`} placeholder="https://oseusite.com" value={formData.url} onChange={handleChange} onBlur={handleBlur} />
                        {errors.url && <p className="text-red-500 text-xs mt-1">{errors.url}</p>}
                    </div>
                    <div className="space-y-1">
                        <label htmlFor="toneOfVoice" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-microphone-alt w-6 text-center text-lg mr-2 text-red-500"></i>Tom de Voz</label>
                        <select id="toneOfVoice" className="w-full form-select p-3 text-base" value={formData.toneOfVoice} onChange={handleChange} onBlur={handleBlur}>
                            <option>Profissional</option><option>Amigável</option><option>Urgente</option><option>Inspirador</option><option>Divertido</option>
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
                            {isLoading ? <span className="loading-dots">A Gerar</span> : <><i className="fas fa-magic-wand-sparkles mr-2"></i>Gerar Anúncios</>}
                        </button>
                    </div>
                </form>
                <div id="ad-results-container" className="space-y-6">
                    {isLoading && (
                        <div className="text-center text-gray-500 dark:text-gray-400 pt-16">
                            <div className="loading-dots text-2xl">A gerar anúncios</div>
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