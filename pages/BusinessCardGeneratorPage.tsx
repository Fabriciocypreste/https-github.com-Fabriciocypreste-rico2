import React, { useState, useEffect } from 'react';
import { generateImage, generateFormExample, generateTextSuggestion, urlToImageUpload, findLogoUrl, findReferenceImageUrl } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import { ImageUpload } from '../types';
import ImageBrandingOptions from '../components/ImageBrandingOptions';
import BackButton from '../components/BackButton';
import FormField from '../components/FormField';
import FormButtonGroup from '../components/FormButtonGroup';

const BusinessCardGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        name: 'Ana Costa',
        title: 'Consultora de Marketing Digital',
        company: 'Publixy AI',
        contactInfo: 'ana.costa@publixy.com | (11) 98765-4321',
        style: 'Minimalista e limpo, com um toque de cor roxa',
    });
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [referenceImage, setReferenceImage] = useState<ImageUpload | null>(null);
    const [logoImage, setLogoImage] = useState<ImageUpload | null>(null);
    const [aiLoadingFields, setAiLoadingFields] = useState<Partial<Record<keyof typeof formData, boolean>>>({});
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
        if (!formData.company) {
            setError("Por favor, preencha o nome da empresa primeiro.");
            return;
        }
        setIsLogoUrlLoading(true);
        try {
            const url = await findLogoUrl(formData.company);
            setLogoUrl(url);
        } catch (err: any) {
            setError(err.message || "Não foi possível encontrar um logótipo para esta marca.");
        } finally {
            setIsLogoUrlLoading(false);
        }
    };

    const handleAIReferenceUrl = async () => {
        const prompt = formData.style || 'cartão de visita profissional';
        setIsReferenceImageUrlLoading(true);
        try {
            const url = await findReferenceImageUrl(`Para um cartão de visita com o estilo ${prompt}`);
            setReferenceImageUrl(url);
        } catch (err: any) {
            setError(err.message || "Não foi possível encontrar uma imagem de referência.");
        } finally {
            setIsReferenceImageUrlLoading(false);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    
    const handleAIAssist = async (fieldName: keyof typeof formData, fieldLabel: string) => {
        setAiLoadingFields(prev => ({ ...prev, [fieldName]: true }));
        try {
            const contextPrompt = `para um cartão de visita para ${formData.name}, ${formData.title}`;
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
        const prompt = "Gere um exemplo criativo para um cartão de visita de um fotógrafo de natureza.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                name: { type: Type.STRING },
                title: { type: Type.STRING },
                company: { type: Type.STRING },
                contactInfo: { type: Type.STRING },
                style: { type: Type.STRING },
            },
            required: ["name", "title", "company", "contactInfo", "style"]
        };
        try {
            const exampleData = await generateFormExample(prompt, schema, referenceImage ?? undefined, formData.company, logoImage ?? undefined);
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
            const prompt = `Crie o design de um cartão de visita (formato paisagem). Nome: "${formData.name}". Cargo: ${formData.title}. Empresa: ${formData.company}. Contactos: ${formData.contactInfo}. O design deve ser profissional, elegante e refletir o estilo ${formData.style}.`;
            const url = await generateImage(prompt, '16:9', referenceImage ? [referenceImage] : undefined, logoImage ?? undefined, null);
            setImageUrl(url);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar o cartão de visita.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAction = async (action: 'save' | 'share') => {
        if (!imageUrl) return;
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const fileName = "cartao_visita_publixy.jpg";
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = fileName; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: 'image/jpeg' });
                await navigator.share({ title: 'Cartão de Visita Gerado com Publixy', files: [file] });
            } else { alert('A partilha não é suportada neste navegador.'); }
        } catch (error) { console.error(`Erro ao ${action} a imagem:`, error); }
    };

    const tutorialSteps = [
        { icon: 'fa-id-card', title: 'Insira suas Informações', description: 'Preencha seu nome, cargo, empresa e informações de contacto.' },
        { icon: 'fa-palette', title: 'Defina o Estilo', description: 'Descreva o estilo visual que você deseja para o seu cartão.' },
        { icon: 'fa-download', title: 'Gere e Imprima', description: 'Clique para gerar e baixe a imagem do seu novo cartão de visita.' }
    ];

    return (
        <div>
            <BackButton />
            <section className="space-y-12">
                <div className="text-center">
                    <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Cartão de Visita</h2>
                    <p className="mt-4 text-[var(--text-secondary)]">Crie um cartão de visita profissional em segundos.</p>
                </div>

                <HowToUse steps={tutorialSteps} title="Como Criar um Cartão de Visita" />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                    <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-gray-500 space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                             <FormField
                                name="name"
                                label="Nome"
                                icon="fa-user"
                                iconColor="text-gray-500"
                                value={formData.name}
                                onChange={handleChange}
                                onAIAssist={() => handleAIAssist('name', 'Nome')}
                                isAILoading={aiLoadingFields.name}
                            />
                            <FormField
                                name="title"
                                label="Cargo"
                                icon="fa-briefcase"
                                iconColor="text-gray-500"
                                value={formData.title}
                                onChange={handleChange}
                                onAIAssist={() => handleAIAssist('title', 'Cargo')}
                                isAILoading={aiLoadingFields.title}
                            />
                        </div>
                        <FormField
                            name="company"
                            label="Empresa"
                            icon="fa-building"
                            iconColor="text-gray-500"
                            value={formData.company}
                            onChange={handleChange}
                            onAIAssist={() => handleAIAssist('company', 'Empresa')}
                            isAILoading={aiLoadingFields.company}
                        />
                        <FormField
                            name="contactInfo"
                            label="Informações de Contacto"
                            icon="fa-phone"
                            iconColor="text-gray-500"
                            value={formData.contactInfo}
                            onChange={handleChange}
                            onAIAssist={() => handleAIAssist('contactInfo', 'Informações de Contacto')}
                            isAILoading={aiLoadingFields.contactInfo}
                        />
                         <FormField
                            name="style"
                            label="Estilo Visual"
                            icon="fa-palette"
                            iconColor="text-gray-500"
                            value={formData.style}
                            onChange={handleChange}
                            onAIAssist={() => handleAIAssist('style', 'Estilo Visual')}
                            isAILoading={aiLoadingFields.style}
                        />
                        
                        <ImageBrandingOptions
                            onReferenceImageChange={setReferenceImage}
                            onLogoImageChange={setLogoImage}
                            brandNameForLogo={formData.company}
                            styleForReference={formData.style}
                        />

                        <FormButtonGroup
                            onFillExample={handleFillExample}
                            isExampleLoading={exampleLoading}
                            isSubmitting={isLoading}
                            submitText="Gerar Cartão"
                            submitIcon="fa-magic-wand-sparkles"
                        />
                    </form>
                    <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[300px] lg:min-h-0">
                        {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A criar design</div></div>}
                        {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                        {imageUrl ? (
                            <>
                                <img src={imageUrl} alt="Cartão de visita gerado" className="max-w-full rounded-lg" />
                                <div className="flex items-center space-x-2 mt-4">
                                    <button onClick={() => handleAction('save')} className="btn-secondary text-sm">Salvar</button>
                                    <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm">Partilhar</button>
                                </div>
                            </>
                        ) : ( !isLoading && !error &&
                            <div className="text-center text-gray-500 dark:text-gray-400">
                               <i className="fas fa-id-card fa-3x mb-4"></i>
                               <p>O seu cartão de visita aparecerá aqui.</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default BusinessCardGeneratorPage;