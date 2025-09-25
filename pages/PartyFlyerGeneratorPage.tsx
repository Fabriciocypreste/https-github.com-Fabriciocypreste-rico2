import React, { useState } from 'react';
import { generateImage, generateFormExample } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import ImageBrandingOptions, { ImageUpload } from '../components/ImageBrandingOptions';

const PartyFlyerGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        eventName: 'Neon Night',
        theme: 'Festa eletrônica com luzes neon',
        date: 'Sábado, 28 de Dezembro',
        location: 'Club Vision',
        attractions: 'DJ Future, Live VJ Set',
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
        const prompt = "Gere um exemplo criativo para um flyer de festa de aniversário com tema de super-heróis.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                eventName: { type: Type.STRING },
                theme: { type: Type.STRING },
                date: { type: Type.STRING },
                location: { type: Type.STRING },
                attractions: { type: Type.STRING },
            },
            required: ["eventName", "theme", "date", "location", "attractions"]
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
            const prompt = `Crie um design de flyer para uma festa (formato 9:16, vertical). Nome da Festa: "${formData.eventName}". Tema: ${formData.theme}. Data: ${formData.date}. Local: ${formData.location}. Atrações: ${formData.attractions}. O design deve ser vibrante, chamativo e adequado ao tema da festa.`;
            const url = await generateImage(prompt, '9:16', referenceImage ?? undefined, logoImage ?? undefined);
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
                    <div className="space-y-2">
                        <label htmlFor="eventName" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                            <i className="fas fa-glass-cheers w-6 text-center text-lg mr-2 text-pink-500"></i>
                            Nome da Festa
                        </label>
                        <input type="text" id="eventName" name="eventName" value={formData.eventName} onChange={handleChange} className="w-full form-input p-3 text-base" required />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="theme" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                           <i className="fas fa-palette w-6 text-center text-lg mr-2 text-pink-500"></i>
                           Tema / Estilo
                        </label>
                        <input type="text" id="theme" name="theme" value={formData.theme} onChange={handleChange} className="w-full form-input p-3 text-base" required />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label htmlFor="date" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                               <i className="fas fa-calendar-alt w-6 text-center text-lg mr-2 text-pink-500"></i>
                               Data
                            </label>
                            <input type="text" id="date" name="date" value={formData.date} onChange={handleChange} className="w-full form-input p-3 text-base" required />
                        </div>
                         <div className="space-y-2">
                            <label htmlFor="location" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                               <i className="fas fa-map-marker-alt w-6 text-center text-lg mr-2 text-pink-500"></i>
                               Local
                            </label>
                            <input type="text" id="location" name="location" value={formData.location} onChange={handleChange} className="w-full form-input p-3 text-base" required />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="attractions" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                           <i className="fas fa-star w-6 text-center text-lg mr-2 text-pink-500"></i>
                           Atrações Principais
                        </label>
                        <input type="text" id="attractions" name="attractions" value={formData.attractions} onChange={handleChange} className="w-full form-input p-3 text-base" required />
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
                            {isLoading ? <span className="loading-dots">A Gerar</span> : <><i className="fas fa-magic-wand-sparkles mr-2"></i>Gerar Flyer</>}
                        </button>
                    </div>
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
