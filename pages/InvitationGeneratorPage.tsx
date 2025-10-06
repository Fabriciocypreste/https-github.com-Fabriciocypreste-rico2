import React, { useState } from 'react';
import { generateImage, generateFormExample, generateTextSuggestion, generateInvitationVariations } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { ImageUpload } from '../types';
import ImageBrandingOptions from '../components/ImageBrandingOptions';
import { Type } from '@google/genai';
import FormField from '../components/FormField';
import FormButtonGroup from '../components/FormButtonGroup';
import VariationSuggestions from '../components/VariationSuggestions';

const InvitationGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        eventType: 'Workshop de Marketing',
        eventName: 'Marketing do Futuro',
        host: 'Publixy',
        date: '25 de Dezembro',
        time: '19:00',
        location: 'Online, via Zoom',
        style: 'Moderno e tecnológico, com cores azul e roxo',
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
            const contextPrompt = `para um convite para um(a) ${formData.eventType} chamado "${formData.eventName}"`;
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
        const prompt = "Gere dados de exemplo para um convite de uma festa de aniversário infantil com tema de dinossauros.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                eventType: { type: Type.STRING },
                eventName: { type: Type.STRING },
                host: { type: Type.STRING },
                date: { type: Type.STRING },
                time: { type: Type.STRING },
                location: { type: Type.STRING },
                style: { type: Type.STRING },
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

    const handleGenerateVariations = async () => {
        setVariationsLoading(true);
        setVariations([]);
        setError(null);
        try {
            const results = await generateInvitationVariations(formData);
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
            host: variation.host || prev.host,
            style: variation.style || prev.style
        }));
        setVariations([]);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        setImageUrl(null);
        try {
            const finalPrompt = `Crie um convite para um evento (formato 4:3). Tipo de evento: "${formData.eventType}". Estilo do convite: ${formData.style}. O convite é para: ${formData.eventName}. Apresentado por: ${formData.host}. Data: ${formData.date}. Hora: ${formData.time}. Local: ${formData.location}. O texto deve ser claro e integrado ao design.`;
            const url = await generateImage(finalPrompt, '4:3', referenceImage ? [referenceImage] : undefined, logoImage ?? undefined, null);
            setImageUrl(url);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar o convite.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAction = async (action: 'save' | 'share') => {
        if (!imageUrl) return;
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const fileName = "convite_gerado_publixy.jpg";
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = fileName; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: 'image/jpeg' });
                await navigator.share({ title: 'Convite Gerado com Publixy', files: [file] });
            } else { alert('A partilha não é suportada neste navegador.'); }
        } catch (error) { console.error(`Erro ao ${action} a imagem:`, error); }
    };

    const tutorialSteps = [
        { icon: 'fa-calendar-alt', title: 'Preencha os Detalhes', description: 'Forneça as informações do evento: nome, data, local, etc.' },
        { icon: 'fa-palette', title: 'Descreva o Estilo', description: "Defina o tema visual do convite (ex: 'elegante e formal')." },
        { icon: 'fa-download', title: 'Gere e Salve', description: "Clique em 'Gerar Convite' e baixe a imagem para enviar aos seus convidados." }
    ];

    return (
        <section id="invitation-generator-page" className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Convites com IA</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Crie convites personalizados para qualquer evento em segundos.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Criar um Convite" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-rose-400 space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                         <FormField name="eventType" label="Tipo de Evento" icon="fa-glass-cheers" iconColor="text-rose-400" value={formData.eventType} onChange={handleChange} onAIAssist={() => handleAIAssist('eventType', 'Tipo de Evento')} isAILoading={aiLoadingFields.eventType} />
                        <FormField name="eventName" label="Nome do Evento" icon="fa-star" iconColor="text-rose-400" value={formData.eventName} onChange={handleChange} onAIAssist={() => handleAIAssist('eventName', 'Nome do Evento')} isAILoading={aiLoadingFields.eventName} />
                    </div>
                    <FormField name="host" label="Anfitrião" icon="fa-user-tie" iconColor="text-rose-400" value={formData.host} onChange={handleChange} onAIAssist={() => handleAIAssist('host', 'Anfitrião')} isAILoading={aiLoadingFields.host} />
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <FormField name="date" label="Data" icon="fa-calendar-alt" iconColor="text-rose-400" value={formData.date} onChange={handleChange} onAIAssist={() => handleAIAssist('date', 'Data')} isAILoading={aiLoadingFields.date} />
                         <FormField name="time" label="Hora" icon="fa-clock" iconColor="text-rose-400" value={formData.time} onChange={handleChange} onAIAssist={() => handleAIAssist('time', 'Hora')} isAILoading={aiLoadingFields.time} />
                    </div>
                    <FormField name="location" label="Local" icon="fa-map-marker-alt" iconColor="text-rose-400" value={formData.location} onChange={handleChange} onAIAssist={() => handleAIAssist('location', 'Local')} isAILoading={aiLoadingFields.location} />
                    <FormField name="style" label="Estilo Visual" icon="fa-palette" iconColor="text-rose-400" value={formData.style} onChange={handleChange} placeholder="Ex: Elegante e formal, com dourado" onAIAssist={() => handleAIAssist('style', 'Estilo Visual')} isAILoading={aiLoadingFields.style} />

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
                            { key: 'host', label: 'Anfitrião' },
                            { key: 'style', label: 'Estilo' },
                        ]}
                    />
                    
                    <FormButtonGroup onFillExample={handleFillExample} isExampleLoading={exampleLoading} isSubmitting={isLoading} submitText="Gerar Convite" submitIcon="fa-envelope-open-text" />
                </form>
                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0">
                    {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A criar design</div></div>}
                    {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                    {imageUrl ? (
                        <>
                            <img src={imageUrl} alt="Convite gerado" className="max-w-full max-h-[500px] rounded-lg shadow-md" />
                            <div className="flex items-center space-x-2 mt-4">
                                <button onClick={() => handleAction('save')} className="btn-secondary text-sm"><i className="fas fa-save mr-2"></i>Salvar</button>
                                <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm"><i className="fas fa-share-alt mr-2"></i>Partilhar</button>
                            </div>
                        </>
                    ) : ( !isLoading && !error &&
                        <div className="text-center text-gray-500 dark:text-gray-400">
                           <i className="fas fa-ticket-alt fa-3x mb-4"></i>
                           <p>O seu convite aparecerá aqui.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default InvitationGeneratorPage;
