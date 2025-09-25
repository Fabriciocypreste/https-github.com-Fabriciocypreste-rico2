import React, { useState } from 'react';
import { generateImage, generateFormExample } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import ImageBrandingOptions, { ImageUpload } from '../components/ImageBrandingOptions';
import { Type } from '@google/genai';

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

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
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
            const url = await generateImage(prompt, '16:9', referenceImage ?? undefined, logoImage ?? undefined);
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
                    <div className="space-y-2">
                        <label htmlFor="platform" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-check-square w-6 text-center text-lg mr-2 text-indigo-500"></i>Plataforma</label>
                        <select id="platform" name="platform" value={formData.platform} onChange={handleChange} className="w-full form-select p-3 text-base">
                            <option>YouTube</option><option>Facebook</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="theme" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-lightbulb w-6 text-center text-lg mr-2 text-indigo-500"></i>Tema / Assunto</label>
                        <input type="text" id="theme" name="theme" value={formData.theme} onChange={handleChange} className="w-full form-input p-3 text-base" required />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="mainText" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-heading w-6 text-center text-lg mr-2 text-indigo-500"></i>Texto Principal</label>
                        <input type="text" id="mainText" name="mainText" value={formData.mainText} onChange={handleChange} className="w-full form-input p-3 text-base" />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="style" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-palette w-6 text-center text-lg mr-2 text-indigo-500"></i>Estilo Visual</label>
                        <input type="text" id="style" name="style" value={formData.style} onChange={handleChange} className="w-full form-input p-3 text-base" required />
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
                            {isLoading ? <span className="loading-dots">A Gerar</span> : 'Gerar Capa'}
                        </button>
                    </div>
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