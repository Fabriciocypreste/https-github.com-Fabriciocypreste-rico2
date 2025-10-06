import React, { useState } from 'react';
import { generateImage, generateFormExample, generateTextSuggestion, generateFlyerVariations } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import { ImageUpload } from '../types';
import ImageBrandingOptions from '../components/ImageBrandingOptions';
import FormField from '../components/FormField';
import FormButtonGroup from '../components/FormButtonGroup';
import VariationSuggestions from '../components/VariationSuggestions';

const PartyFlyerGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        eventName: 'Neon Night',
        theme: 'Festa eletrônica com luzes neon',
        date: 'Sábado, 28 de Dezembro',
        location: 'Club Vision',
        attractions: 'DJ Future, Live VJ Set',
        style: 'Vibrante e futurista, com tipografia digital e elementos de glitch art',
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

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleAIAssist = async (fieldName: keyof typeof formData, fieldLabel: string) => {
        setAiLoadingFields(prev => ({ ...prev, [fieldName]: true }));
        try {
            const contextPrompt = `para um flyer para a festa "${formData.eventName}" com o tema "${formData.theme}"`;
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
        const prompt = "Gere um exemplo criativo para um flyer de festa de aniversário com tema de super-heróis.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                eventName: { type: Type.STRING },
                theme: { type: Type.STRING },
                date: { type: Type.STRING },
                location: { type: Type.STRING },
                attractions: { type: Type.STRING },
                style: { type: Type.STRING },
            },
            required: ["eventName", "theme", "date", "location", "attractions", "style"]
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

    const handleGenerateVariations = async () => {
        setVariationsLoading(true);
        setVariations([]);
        setError(null);
        try {
            const results = await generateFlyerVariations(formData);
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
            eventName: variation.eventName || prev.eventName,
            attractions: variation.attractions || prev.attractions,
            style: variation.style || prev.style
        }));
        setVariations([]); // Hide suggestions after selection
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        setImageUrl(null);
        try {
            const prompt = `Crie um design de flyer para uma festa (formato 9:16, vertical). Nome da Festa: "${formData.eventName}". Tema: ${formData.theme}. Data: ${formData.date}. Local: ${formData.location}. Atrações: ${formData.attractions}. O design deve ser ${formData.style}.`;
            const url = await generateImage(prompt, '9:16', referenceImage ? [referenceImage] : undefined, logoImage ?? undefined, null);
            setImageUrl(url);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar o flyer.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAction = async (action: 'save' | 'share') => {
        if (!imageUrl) return;
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const fileName = "flyer_festa_publixy.jpg";
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = fileName; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: 'image/jpeg' });
                await navigator.share({ title: 'Flyer Gerado com Publixy', files: [file] });
            } else { alert('A partilha não é suportada neste navegador.'); }
        } catch (error) { console.error(`Erro ao ${action} a imagem:`, error); }
    };

    const tutorialSteps = [
        { icon: 'fa-pencil-alt', title: 'Detalhes da Festa', description: 'Preencha as informações do seu evento, como nome, data e atrações.' },
        { icon: 'fa-magic-wand-sparkles', title: 'Gerar com IA', description: 'A nossa IA irá criar um design de flyer vibrante e profissional para si.' },
        { icon: 'fa-download', title: 'Divulgar', description: 'Baixe o flyer e partilhe nas redes sociais para promover o seu evento.' }
    ];

    return (
        <section className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Flyer para Festas</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Crie flyers chamativos para os seus eventos em segundos.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Criar um Flyer" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-pink-500 space-y-6">
                    <FormField name="eventName" label="Nome da Festa" icon="fa-glass-cheers" iconColor="text-pink-500" value={formData.eventName} onChange={handleChange} onAIAssist={() => handleAIAssist('eventName', 'Nome da Festa')} isAILoading={aiLoadingFields.eventName} />
                    <FormField name="theme" label="Tema / Estilo" icon="fa-palette" iconColor="text-pink-500" value={formData.theme} onChange={handleChange} onAIAssist={() => handleAIAssist('theme', 'Tema / Estilo')} isAILoading={aiLoadingFields.theme} />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <FormField name="date" label="Data" icon="fa-calendar-alt" iconColor="text-pink-500" value={formData.date} onChange={handleChange} onAIAssist={() => handleAIAssist('date', 'Data')} isAILoading={aiLoadingFields.date} />
                        <FormField name="location" label="Local" icon="fa-map-marker-alt" iconColor="text-pink-500" value={formData.location} onChange={handleChange} onAIAssist={() => handleAIAssist('location', 'Local')} isAILoading={aiLoadingFields.location} />
                    </div>
                    <FormField name="attractions" label="Atrações Principais" icon="fa-star" iconColor="text-pink-500" value={formData.attractions} onChange={handleChange} onAIAssist={() => handleAIAssist('attractions', 'Atrações Principais')} isAILoading={aiLoadingFields.attractions} />
                    <FormField name="style" label="Estilo Visual" icon="fa-palette" iconColor="text-pink-500" value={formData.style} onChange={handleChange} onAIAssist={() => handleAIAssist('style', 'Estilo Visual')} isAILoading={aiLoadingFields.style} />

                    <ImageBrandingOptions
                        onReferenceImageChange={setReferenceImage}
                        onLogoImageChange={setLogoImage}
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
                            { key: 'eventName', label: 'Nome do Evento' },
                            { key: 'attractions', label: 'Atrações' },
                            { key: 'style', label: 'Estilo' },
                        ]}
                    />

                    <FormButtonGroup onFillExample={handleFillExample} isExampleLoading={exampleLoading} isSubmitting={isLoading} submitText="Gerar Flyer" submitIcon="fa-magic-wand-sparkles" />
                </form>
                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0">
                    {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A criar design</div></div>}
                    {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                    {imageUrl ? (
                        <>
                            <img src={imageUrl} alt="Flyer gerado" className="max-w-full max-h-[500px] rounded-lg shadow-md" />
                            <div className="flex items-center space-x-2 mt-4">
                                <button onClick={() => handleAction('save')} className="btn-secondary text-sm">Salvar</button>
                                <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm">Partilhar</button>
                            </div>
                        </>
                    ) : ( !isLoading && !error &&
                        <div className="text-center text-gray-500 dark:text-gray-400">
                           <i className="fas fa-glass-cheers fa-3x mb-4"></i>
                           <p>O seu flyer aparecerá aqui.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default PartyFlyerGeneratorPage;
