import React, { useState } from 'react';
import { generateImage, generateFormExample } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import ImageBrandingOptions, { ImageUpload } from '../components/ImageBrandingOptions';

const WebsiteBannerGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        headline: 'Tecnologia que Inspira o Futuro',
        cta: 'Descubra Nossas Soluções',
        visuals: 'Um fundo abstrato com linhas de luz e um gradiente de azul e roxo',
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
        const prompt = "Gere um exemplo criativo para um banner de site de uma loja de roupas de verão.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                headline: { type: Type.STRING },
                cta: { type: Type.STRING },
                visuals: { type: Type.STRING },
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
            const prompt = `Crie um design de banner para website (formato 16:9). O fundo deve ser: ${formData.visuals}. O título principal, em destaque, é "${formData.headline}". Inclua um botão ou texto de chamada para ação com o texto "${formData.cta}". O estilo deve ser profissional e limpo.`;
            const url = await generateImage(prompt, '16:9', referenceImage ?? undefined, logoImage ?? undefined);
            setImageUrl(url);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar o banner.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAction = async (action: 'save' | 'share') => {
        if (!imageUrl) return;
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const fileName = "banner_site_publixy.jpg";
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = fileName; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: 'image/jpeg' });
                await navigator.share({ title: 'Banner Gerado com Publixy', files: [file] });
            } else { alert('A partilha não é suportada neste navegador.'); }
        } catch (error) { console.error(`Erro ao ${action} a imagem:`, error); }
    };

    const tutorialSteps = [
        { icon: 'fa-pencil-alt', title: 'Escreva o Texto', description: 'Insira o título principal e a chamada para ação (CTA) do seu banner.' },
        { icon: 'fa-image', title: 'Descreva o Visual', description: 'Descreva como deve ser o fundo ou o estilo visual do seu banner.' },
        { icon: 'fa-download', title: 'Gere e Baixe', description: 'Clique para gerar o design e baixe a imagem do seu novo banner.' }
    ];

    return (
        <section className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Banners para Sites</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Crie banners impactantes para o seu site, blog ou e-commerce.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Criar seu Banner" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-cyan-500 space-y-6">
                     <div className="space-y-2">
                        <label htmlFor="headline" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-font w-6 text-center text-lg mr-2 text-cyan-500"></i>Título Principal</label>
                        <input type="text" id="headline" name="headline" value={formData.headline} onChange={handleChange} className="w-full form-input p-3" required />
                    </div>
                     <div className="space-y-2">
                        <label htmlFor="cta" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-mouse-pointer w-6 text-center text-lg mr-2 text-cyan-500"></i>Texto do CTA</label>
                        <input type="text" id="cta" name="cta" value={formData.cta} onChange={handleChange} className="w-full form-input p-3" required />
                    </div>
                     <div className="space-y-2">
                        <label htmlFor="visuals" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-image w-6 text-center text-lg mr-2 text-cyan-500"></i>Descrição Visual</label>
                        <input type="text" id="visuals" name="visuals" value={formData.visuals} onChange={handleChange} className="w-full form-input p-3" required />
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
                            {isLoading ? <span className="loading-dots">A Gerar</span> : <><i className="fas fa-magic-wand-sparkles mr-2"></i>Gerar Banner</>}
                        </button>
                    </div>
                </form>
                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[300px] lg:min-h-0">
                    {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A criar design</div></div>}
                    {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                    {imageUrl ? (
                        <>
                            <img src={imageUrl} alt="Banner gerado" className="max-w-full rounded-lg shadow-md" />
                            <div className="flex items-center space-x-2 mt-4">
                                <button onClick={() => handleAction('save')} className="btn-secondary text-sm">Salvar</button>
                                <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm">Partilhar</button>
                            </div>
                        </>
                    ) : ( !isLoading && !error &&
                        <div className="text-center text-gray-500 dark:text-gray-400">
                           <i className="fas fa-desktop fa-3x mb-4"></i>
                           <p>O seu banner de site aparecerá aqui.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default WebsiteBannerGeneratorPage;
