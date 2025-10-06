import React, { useState } from 'react';
import { generateImage, generateFormExample, generateTextSuggestion } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import ImageBrandingOptions from '../components/ImageBrandingOptions';
import { ImageUpload } from '../types';
import BackButton from '../components/BackButton';
import FormField from '../components/FormField';
import FormButtonGroup from '../components/FormButtonGroup';

const BackdropGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        type: 'Backdrop para evento',
        theme: 'Conferência de tecnologia',
        mainElements: 'Logótipo da empresa em repetição (padrão step and repeat)',
        colors: 'Azul escuro, branco e ciano',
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
            const contextPrompt = `para um ${formData.type} com o tema "${formData.theme}"`;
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
        const prompt = "Gere um exemplo criativo para um totem de boas-vindas para um hotel de luxo.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                type: { type: Type.STRING },
                theme: { type: Type.STRING },
                mainElements: { type: Type.STRING },
                colors: { type: Type.STRING },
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

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        setImageUrl(null);
        try {
            const prompt = `Crie um design de ${formData.type} para ${formData.theme}. Os elementos principais são: "${formData.mainElements}". As cores predominantes são ${formData.colors}. O design deve ser profissional e de alta resolução, adequado para impressão em grande formato.`;
            const url = await generateImage(prompt, '16:9', referenceImage ? [referenceImage] : undefined, logoImage ?? undefined);
            setImageUrl(url);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar o design.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAction = async (action: 'save' | 'share') => {
        if (!imageUrl) return;
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const fileName = "backdrop_publixy.jpg";
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = fileName; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: 'image/jpeg' });
                await navigator.share({ title: 'Backdrop Gerado com Publixy', files: [file] });
            } else { alert('A partilha não é suportada neste navegador.'); }
        } catch (error) { console.error(`Erro ao ${action} a imagem:`, error); }
    };

    const tutorialSteps = [
        { icon: 'fa-pencil-alt', title: 'Defina o Produto', description: 'Escolha entre backdrop ou totem e descreva o tema do evento.' },
        { icon: 'fa-palette', title: 'Descreva o Estilo', description: 'Detalhe os elementos visuais e as cores que devem compor o design.' },
        { icon: 'fa-download', title: 'Gere e Baixe', description: 'Clique para gerar e baixe o design pronto para impressão.' }
    ];

    return (
        <div>
            <BackButton />
            <section className="space-y-12">
                <div className="text-center">
                    <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Backdrops e Totens</h2>
                    <p className="mt-4 text-[var(--text-secondary)]">Crie designs de grande impacto para seus eventos e espaços.</p>
                </div>

                <HowToUse steps={tutorialSteps} title="Como Criar seu Design" />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                    <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-indigo-500 space-y-6">
                        <FormField 
                            name="type" 
                            label="Tipo de Produto" 
                            icon="fa-person-booth"
                            iconColor="text-indigo-500" 
                            type="select"
                            value={formData.type} 
                            onChange={handleChange}
                            options={['Backdrop para evento', 'Totem de boas-vindas', 'Painel de parede']}
                        />
                        <FormField 
                            name="theme" 
                            label="Tema / Evento" 
                            icon="fa-calendar-star"
                            iconColor="text-indigo-500" 
                            value={formData.theme} 
                            onChange={handleChange}
                            onAIAssist={() => handleAIAssist('theme', 'Tema / Evento')}
                            isAILoading={aiLoadingFields.theme}
                        />
                        <FormField 
                            name="mainElements" 
                            label="Elementos Principais" 
                            icon="fa-star"
                            iconColor="text-indigo-500" 
                            type="textarea"
                            rows={3}
                            value={formData.mainElements} 
                            onChange={handleChange} 
                            onAIAssist={() => handleAIAssist('mainElements', 'Elementos Principais')}
                            isAILoading={aiLoadingFields.mainElements}
                        />
                        <FormField 
                            name="colors" 
                            label="Cores Predominantes" 
                            icon="fa-swatchbook"
                            iconColor="text-indigo-500" 
                            value={formData.colors} 
                            onChange={handleChange} 
                            onAIAssist={() => handleAIAssist('colors', 'Cores Predominantes')}
                            isAILoading={aiLoadingFields.colors}
                        />
                        
                        <ImageBrandingOptions
                            onReferenceImageChange={setReferenceImage}
                            onLogoImageChange={setLogoImage}
                        />

                        <FormButtonGroup 
                            onFillExample={handleFillExample} 
                            isExampleLoading={exampleLoading} 
                            isSubmitting={isLoading} 
                            submitText="Gerar Design" 
                            submitIcon="fa-magic-wand-sparkles" 
                        />
                    </form>
                    <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0">
                        {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A criar design...</div></div>}
                        {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                        {imageUrl ? (
                            <>
                                <img src={imageUrl} alt="Design de backdrop gerado" className="max-w-full max-h-[500px] rounded-lg shadow-md" />
                                <div className="flex items-center space-x-2 mt-4">
                                    <button onClick={() => handleAction('save')} className="btn-secondary text-sm">Salvar</button>
                                    <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm">Partilhar</button>
                                </div>
                            </>
                        ) : ( !isLoading && !error &&
                            <div className="text-center text-gray-500 dark:text-gray-400">
                               <i className="fas fa-person-booth fa-3x mb-4"></i>
                               <p>O seu design de backdrop ou totem aparecerá aqui.</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default BackdropGeneratorPage;
