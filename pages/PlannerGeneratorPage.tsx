import React, { useState } from 'react';
import { generateImage, generateFormExample, generateTextSuggestion } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import { ImageUpload } from '../types';
import ImageBrandingOptions from '../components/ImageBrandingOptions';
import FormField from '../components/FormField';
import FormButtonGroup from '../components/FormButtonGroup';

const PlannerGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        type: 'Agenda',
        year: new Date().getFullYear().toString(),
        theme: 'Minimalista com padrões geométricos',
        brandName: 'Publixy Planners',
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
            const contextPrompt = `para uma capa de ${formData.type} para o ano de ${formData.year}`;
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
        const prompt = "Gere um exemplo criativo para uma capa de agenda com tema floral e vintage.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                theme: { type: Type.STRING },
                brandName: { type: Type.STRING },
            },
        };
        try {
            const exampleData = await generateFormExample(prompt, schema, referenceImage ?? undefined);
            setFormData(prev => ({...prev, ...exampleData}));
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
            const prompt = `Crie um design de capa para ${formData.type} de ${formData.year}. O tema é "${formData.theme}". Inclua o nome da marca "${formData.brandName}". O design deve ser profissional e atraente.`;
            // FIX: The `generateImage` function expects an array for reference images. Wrap `referenceImage` in an array if it exists.
            const url = await generateImage(prompt, '3:4', referenceImage ? [referenceImage] : undefined, logoImage ?? undefined);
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
            const fileName = "capa_agenda_publixy.jpg";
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
        { icon: 'fa-calendar-day', title: 'Defina o Produto', description: 'Escolha se quer uma agenda ou calendário e defina o ano.' },
        { icon: 'fa-palette', title: 'Descreva o Estilo', description: 'Detalhe o tema e o estilo visual que você deseja para a capa.' },
        { icon: 'fa-download', title: 'Gere e Baixe', description: 'Clique para gerar e baixe o design da sua nova capa.' }
    ];

    return (
        <section className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Agendas e Calendários</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Crie capas personalizadas para agendas e calendários.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Criar sua Capa" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-sky-500 space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <FormField
                            name="type"
                            label="Tipo"
                            icon="fa-book-open"
                            iconColor="text-sky-500"
                            type="select"
                            value={formData.type}
                            onChange={handleChange}
                            options={['Agenda', 'Calendário']}
                        />
                        <FormField
                            name="year"
                            label="Ano"
                            icon="fa-calendar-alt"
                            iconColor="text-sky-500"
                            value={formData.year}
                            onChange={handleChange}
                        />
                    </div>
                    <FormField
                        name="theme"
                        label="Tema / Estilo Visual"
                        icon="fa-palette"
                        iconColor="text-sky-500"
                        value={formData.theme}
                        onChange={handleChange}
                        onAIAssist={() => handleAIAssist('theme', 'Tema / Estilo Visual')}
                        isAILoading={aiLoadingFields.theme}
                    />
                    <FormField
                        name="brandName"
                        label="Nome da Marca (Opcional)"
                        icon="fa-building"
                        iconColor="text-sky-500"
                        value={formData.brandName}
                        onChange={handleChange}
                        onAIAssist={() => handleAIAssist('brandName', 'Nome da Marca')}
                        isAILoading={aiLoadingFields.brandName}
                    />
                    <ImageBrandingOptions
                        onReferenceImageChange={setReferenceImage}
                        onLogoImageChange={setLogoImage}
                    />
                    <FormButtonGroup onFillExample={handleFillExample} isExampleLoading={exampleLoading} isSubmitting={isLoading} submitText="Gerar Capa" submitIcon="fa-magic-wand-sparkles" />
                </form>
                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0">
                    {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A criar design</div></div>}
                    {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                    {imageUrl ? (
                        <>
                            <img src={imageUrl} alt="Capa gerada" className="max-w-full max-h-[500px] rounded-lg shadow-md" />
                            <div className="flex items-center space-x-2 mt-4">
                                <button onClick={() => handleAction('save')} className="btn-secondary text-sm">Salvar</button>
                                <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm">Partilhar</button>
                            </div>
                        </>
                    ) : ( !isLoading && !error &&
                        <div className="text-center text-gray-500 dark:text-gray-400">
                           <i className="fas fa-calendar-day fa-3x mb-4"></i>
                           <p>A capa da sua agenda ou calendário aparecerá aqui.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default PlannerGeneratorPage;
