import React, { useState } from 'react';
import { generateImage, generateFormExample, generateTextSuggestion } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import ImageBrandingOptions, { ImageUpload } from '../components/ImageBrandingOptions';
import { Type } from '@google/genai';
import FormField from '../components/FormField';
import FormButtonGroup from '../components/FormButtonGroup';

const CoverPhotoGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        platform: 'YouTube',
        theme: 'Canal sobre tecnologia e inovação',
        mainText: 'Tecnologia Descomplicada',
        style: 'Moderno e futurista, com cores néon',
    });
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [referenceImage, setReferenceImage] = useState<ImageUpload | null>(null);
    const [logoImage, setLogoImage] = useState<ImageUpload | null>(null);
    const [aiLoadingFields, setAiLoadingFields] = useState<Partial<Record<keyof typeof formData, boolean>>>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleAIAssist = async (fieldName: keyof typeof formData, fieldLabel: string) => {
        setAiLoadingFields(prev => ({ ...prev, [fieldName]: true }));
        try {
            const contextPrompt = `para uma capa de ${formData.platform} com o tema "${formData.theme}"`;
            const suggestionPrompt = `Gere um exemplo criativo e conciso para o campo de formulário "${fieldLabel}". O contexto é: ${contextPrompt}. A resposta deve ser apenas o texto para o campo, sem aspas.`;
            const suggestion = await generateTextSuggestion(suggestionPrompt);
            setFormData(prev => ({ ...prev, [fieldName]: suggestion.trim().replace(/^"|"$/g, '') }));
        } catch (err) {
            console.error(`AI assist failed for ${String(fieldName)}:`, err);
            setError(`Falha ao gerar sugestão para ${fieldLabel}.`);
        } finally {
            setAiLoadingFields(prev => ({ ...prev, [fieldName]: false }));
        }
    };

    const handleFillExample = async () => {
        setExampleLoading(true);
        const prompt = "Gere um exemplo criativo para uma capa de Facebook de uma padaria artesanal.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                theme: { type: Type.STRING },
                mainText: { type: Type.STRING },
                style: { type: Type.STRING },
            },
        };
        try {
            const exampleData = await generateFormExample(prompt, schema);
            setFormData(prev => ({...prev, ...exampleData, platform: 'Facebook'}));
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
            const prompt = `Crie uma imagem de capa para ${formData.platform} (formato 16:9). O tema é "${formData.theme}". Inclua o texto principal "${formData.mainText}" de forma proeminente e legível. O estilo deve ser ${formData.style}.`;
            const url = await generateImage(prompt, '16:9', referenceImage ?? undefined, logoImage ?? undefined, null);
            setImageUrl(url);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar a capa.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAction = async (action: 'save' | 'share') => {
        if (!imageUrl) return;
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const fileName = "capa_gerada_publixy.jpg";
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = fileName; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: 'image/jpeg' });
                await navigator.share({ title: 'Capa Gerada com Publixy', files: [file] });
            } else { alert('A partilha não é suportada neste navegador.'); }
        } catch (error) { console.error(`Erro ao ${action} a imagem:`, error); }
    };

    const tutorialSteps = [
        { icon: 'fa-check-square', title: 'Selecione a Plataforma', description: 'Escolha se a capa é para o Facebook ou YouTube.' },
        { icon: 'fa-pencil-alt', title: 'Descreva sua Capa', description: 'Defina o tema, o texto principal e o estilo visual desejado.' },
        { icon: 'fa-download', title: 'Gere e Baixe', description: 'Clique para gerar e depois baixe a imagem da sua nova capa pronta para usar.' }
    ];

    return (
        <section id="cover-photo-generator-page" className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Capas (Facebook/YouTube)</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Desenvolva capas profissionais para as suas redes sociais.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Criar sua Capa" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-indigo-500 space-y-6">
                    <FormField
                        name="platform"
                        label="Plataforma"
                        icon="fa-check-square"
                        iconColor="text-indigo-500"
                        type="select"
                        value={formData.platform}
                        onChange={handleChange}
                        options={['YouTube', 'Facebook']}
                    />
                    <FormField
                        name="theme"
                        label="Tema / Assunto"
                        icon="fa-lightbulb"
                        iconColor="text-indigo-500"
                        value={formData.theme}
                        onChange={handleChange}
                        onAIAssist={() => handleAIAssist('theme', 'Tema / Assunto')}
                        isAILoading={aiLoadingFields.theme}
                    />
                    <FormField
                        name="mainText"
                        label="Texto Principal"
                        icon="fa-heading"
                        iconColor="text-indigo-500"
                        value={formData.mainText}
                        onChange={handleChange}
                        onAIAssist={() => handleAIAssist('mainText', 'Texto Principal')}
                        isAILoading={aiLoadingFields.mainText}
                    />
                    <FormField
                        name="style"
                        label="Estilo Visual"
                        icon="fa-palette"
                        iconColor="text-indigo-500"
                        value={formData.style}
                        onChange={handleChange}
                        onAIAssist={() => handleAIAssist('style', 'Estilo Visual')}
                        isAILoading={aiLoadingFields.style}
                    />

                    <ImageBrandingOptions
                        onReferenceImageChange={setReferenceImage}
                        onLogoImageChange={setLogoImage}
                    />

                    <FormButtonGroup
                        onFillExample={handleFillExample}
                        isExampleLoading={exampleLoading}
                        isSubmitting={isLoading}
                        submitText="Gerar Capa"
                        submitIcon="fa-magic-wand-sparkles"
                    />
                </form>
                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[300px] lg:min-h-0">
                    {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A criar a sua capa</div></div>}
                    {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                    {imageUrl ? (
                        <>
                            <img src={imageUrl} alt="Capa gerada" className="max-w-full rounded-lg" />
                            <div className="flex items-center space-x-2 mt-4">
                                <button onClick={() => handleAction('save')} className="btn-secondary text-sm">Salvar</button>
                                <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm">Partilhar</button>
                            </div>
                        </>
                    ) : ( !isLoading && !error &&
                        <div className="text-center text-gray-500 dark:text-gray-400">
                           <i className="fas fa-image fa-3x mb-4"></i>
                           <p>A sua capa aparecerá aqui.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default CoverPhotoGeneratorPage;