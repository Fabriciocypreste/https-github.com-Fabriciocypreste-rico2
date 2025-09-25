import React, { useState } from 'react';
import { generateImage, generateFormExample } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import ImageBrandingOptions, { ImageUpload } from '../components/ImageBrandingOptions';
import { Type } from '@google/genai';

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

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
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

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        setImageUrl(null);
        try {
            const finalPrompt = `Crie um convite para um evento (formato 4:3). Tipo de evento: "${formData.eventType}". Estilo do convite: ${formData.style}. O convite é para: ${formData.eventName}. Apresentado por: ${formData.host}. Data: ${formData.date}. Hora: ${formData.time}. Local: ${formData.location}. O texto deve ser claro e integrado ao design.`;
            const url = await generateImage(finalPrompt, '4:3', referenceImage ?? undefined, logoImage ?? undefined);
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
                         <div className="space-y-2">
                            <label htmlFor="eventType" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-glass-cheers w-6 text-center text-lg mr-2 text-rose-400"></i>Tipo de Evento</label>
                            <input type="text" id="eventType" name="eventType" value={formData.eventType} onChange={handleChange} className="w-full form-input p-3 text-base" required />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="eventName" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-star w-6 text-center text-lg mr-2 text-rose-400"></i>Nome do Evento</label>
                            <input type="text" id="eventName" name="eventName" value={formData.eventName} onChange={handleChange} className="w-full form-input p-3 text-base" required />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="host" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-user-tie w-6 text-center text-lg mr-2 text-rose-400"></i>Anfitrião</label>
                        <input type="text" id="host" name="host" value={formData.host} onChange={handleChange} className="w-full form-input p-3 text-base" required />
                    </div>
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label htmlFor="date" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-calendar-alt w-6 text-center text-lg mr-2 text-rose-400"></i>Data</label>
                            <input type="text" id="date" name="date" value={formData.date} onChange={handleChange} className="w-full form-input p-3 text-base" required />
                        </div>
                         <div className="space-y-2">
                            <label htmlFor="time" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-clock w-6 text-center text-lg mr-2 text-rose-400"></i>Hora</label>
                            <input type="text" id="time" name="time" value={formData.time} onChange={handleChange} className="w-full form-input p-3 text-base" required />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="location" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-map-marker-alt w-6 text-center text-lg mr-2 text-rose-400"></i>Local</label>
                        <input type="text" id="location" name="location" value={formData.location} onChange={handleChange} className="w-full form-input p-3 text-base" required />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="style" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-palette w-6 text-center text-lg mr-2 text-rose-400"></i>Estilo Visual</label>
                        <input type="text" id="style" name="style" value={formData.style} onChange={handleChange} className="w-full form-input p-3 text-base" placeholder="Ex: Elegante e formal, com dourado" required />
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
                            {isLoading ? <span className="loading-dots">A Gerar</span> : <><i className="fas fa-envelope-open-text mr-2"></i>Gerar Convite</>}
                        </button>
                    </div>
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