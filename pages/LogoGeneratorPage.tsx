import React, { useState, useEffect } from 'react';
import { generateLogoImage, generateFormExample, generateTextSuggestion, urlToImageUpload, findReferenceImageUrl } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import { ImageUpload } from '../types';
import ImageBrandingOptions from '../components/ImageBrandingOptions';
import FormField from '../components/FormField';
import FormButtonGroup from '../components/FormButtonGroup';

const LogoGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        companyName: 'InovaTech',
        industry: 'Tecnologia e Software',
        style: 'Minimalista e moderno',
        primaryColor: '#8b5cf6',
        icon: 'Um cérebro estilizado com circuitos',
    });
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [referenceImage, setReferenceImage] = useState<ImageUpload | null>(null);
    const [aiLoadingFields, setAiLoadingFields] = useState<Partial<Record<keyof typeof formData, boolean>>>({});
    const [referenceImageUrl, setReferenceImageUrl] = useState('');
    const [isReferenceImageUrlLoading, setIsReferenceImageUrlLoading] = useState(false);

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


    const handleAIAssist = async (fieldName: keyof typeof formData, fieldLabel: string) => {
        setAiLoadingFields(prev => ({ ...prev, [fieldName]: true }));
        try {
            const contextPrompt = `para uma logomarca para a empresa "${formData.companyName}" do ramo de "${formData.industry}"`;
            const suggestionPrompt = `Gere um exemplo criativo e conciso para o campo de formulário "${fieldLabel}". O contexto é: ${contextPrompt}. A resposta deve ser apenas o texto para o campo, sem aspas.`;
            const suggestion = await generateTextSuggestion(suggestionPrompt, referenceImage ?? undefined);
            setFormData(prev => ({ ...prev, [fieldName]: suggestion.trim().replace(/^"|"$/g, '') }));
        } catch (err) {
            // FIX: Explicitly cast fieldName to string
            console.error(`AI assist failed for ${String(fieldName)}:`, err);
            setError(`Falha ao gerar sugestão para ${fieldLabel}.`);
        } finally {
            setAiLoadingFields(prev => ({ ...prev, [fieldName]: false }));
        }
    };
    
    const handleAIReferenceUrl = async () => {
        const prompt = formData.industry || formData.style || 'logotipo de empresa';
        setIsReferenceImageUrlLoading(true);
        try {
            const url = await findReferenceImageUrl(`inspiração de estilo para um logotipo sobre ${prompt}`);
            setReferenceImageUrl(url);
        } catch (err: any) {
            setError(err.message || "Não foi possível encontrar uma imagem de referência.");
        } finally {
            setIsReferenceImageUrlLoading(false);
        }
    };

    const handleFillExample = async () => {
        setExampleLoading(true);
        const prompt = "Gere um exemplo criativo para uma logomarca de uma cafeteria chamada 'Aroma & Grão'.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                companyName: { type: Type.STRING },
                industry: { type: Type.STRING },
                style: { type: Type.STRING },
                primaryColor: { type: Type.STRING, description: "Uma cor primária em formato hexadecimal (ex: #FF5733)." },
                icon: { type: Type.STRING },
            },
            required: ["companyName", "industry", "style", "primaryColor", "icon"]
        };
        try {
            const exampleData = await generateFormExample(prompt, schema, referenceImage ?? undefined, formData.companyName);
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
        setIsLoading(true);
        setError(null);
        setImageUrl(null);
        try {
            const url = await generateLogoImage(formData, referenceImage ?? undefined);
            setImageUrl(url);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar a logomarca.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleAction = async (action: 'save' | 'share') => {
        if (!imageUrl) return;
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const fileName = "logomarca_gerada_publixy.jpg";
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = fileName; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: 'image/jpeg' });
                await navigator.share({ title: 'Logomarca Gerada com Publixy', files: [file] });
            } else { alert('A partilha não é suportada neste navegador.'); }
        } catch (error) { console.error(`Erro ao ${action} a imagem:`, error); }
    };

    const tutorialSteps = [
        { icon: 'fa-building', title: 'Descreva sua Empresa', description: 'Forneça o nome, ramo, estilo e cores da sua marca.' },
        { icon: 'fa-lightbulb', title: 'Defina um Ícone', description: 'Sugira um ícone ou conceito que represente seu negócio.' },
        { icon: 'fa-gem', title: 'Crie sua Logomarca', description: 'Clique para gerar e baixe sua nova logomarca profissional.' }
    ];

    return (
        <section className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Logomarca</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Crie uma identidade visual única para a sua empresa com IA.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Criar uma Logomarca" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-blue-500 space-y-6">
                    <FormField
                        name="companyName"
                        label="Nome da Empresa"
                        icon="fa-building"
                        iconColor="text-blue-500"
                        value={formData.companyName}
                        onChange={handleChange}
                        onAIAssist={() => handleAIAssist('companyName', 'Nome da Empresa')}
                        isAILoading={aiLoadingFields.companyName}
                    />
                    <FormField
                        name="referenceImageUrl"
                        label="URL da Imagem de Referência (Opcional)"
                        icon="fa-image"
                        iconColor="text-blue-500"
                        value={referenceImageUrl}
                        onChange={(e) => setReferenceImageUrl(e.target.value)}
                        placeholder="https://.../imagem-de-estilo.jpg"
                        onAIAssist={handleAIReferenceUrl}
                        isAILoading={isReferenceImageUrlLoading}
                    />
                    <FormField
                        name="industry"
                        label="Ramo de Atividade"
                        icon="fa-briefcase"
                        iconColor="text-blue-500"
                        value={formData.industry}
                        onChange={handleChange}
                        onAIAssist={() => handleAIAssist('industry', 'Ramo de Atividade')}
                        isAILoading={aiLoadingFields.industry}
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <FormField
                            name="style"
                            label="Estilo"
                            icon="fa-palette"
                            iconColor="text-blue-500"
                            value={formData.style}
                            onChange={handleChange}
                            onAIAssist={() => handleAIAssist('style', 'Estilo')}
                            isAILoading={aiLoadingFields.style}
                        />
                        <div className="space-y-1">
                            <label htmlFor="primaryColor" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                                <i className="fas fa-swatchbook w-6 text-center text-lg mr-2 text-blue-500"></i>
                                Cor Principal
                            </label>
                            <input
                                type="color"
                                id="primaryColor"
                                name="primaryColor"
                                value={formData.primaryColor}
                                onChange={handleChange}
                                className="w-full h-12 p-1 rounded-lg border border-[var(--form-border)] bg-[var(--form-bg)] cursor-pointer"
                            />
                        </div>
                    </div>
                     <FormField
                        name="icon"
                        label="Ideia de Ícone"
                        icon="fa-lightbulb"
                        iconColor="text-blue-500"
                        value={formData.icon}
                        onChange={handleChange}
                        onAIAssist={() => handleAIAssist('icon', 'Ideia de Ícone')}
                        isAILoading={aiLoadingFields.icon}
                    />

                    <ImageBrandingOptions
                        onReferenceImageChange={() => {}}
                        onLogoImageChange={() => {}}
                        hideLogo={true}
                        hideReferenceImage={true}
                    />

                    <FormButtonGroup
                        onFillExample={handleFillExample}
                        isExampleLoading={exampleLoading}
                        isSubmitting={isLoading}
                        submitText="Gerar Logomarca"
                        submitIcon="fa-gem"
                    />
                </form>
                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0">
                    {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A criar logomarca</div></div>}
                    {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                    {imageUrl ? (
                        <>
                            <img src={imageUrl} alt="Logomarca gerada" className="max-w-full max-h-[400px] rounded-lg" />
                            <div className="flex items-center space-x-2 mt-4">
                                <button onClick={() => handleAction('save')} className="btn-secondary text-sm">Salvar</button>
                                <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm">Partilhar</button>
                            </div>
                        </>
                    ) : ( !isLoading && !error &&
                        <div className="text-center text-gray-500 dark:text-gray-400">
                           <i className="fas fa-gem fa-3x mb-4"></i>
                           <p>A sua logomarca aparecerá aqui.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default LogoGeneratorPage;