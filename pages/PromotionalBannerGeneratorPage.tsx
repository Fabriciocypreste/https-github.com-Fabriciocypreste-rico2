import React, { useState } from 'react';
import { generateImage, generateFormExample } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import ImageBrandingOptions, { ImageUpload } from '../components/ImageBrandingOptions';

const PromotionalBannerGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        headline: 'GRANDE LIQUIDAÇÃO',
        offer: 'Até 50% de Desconto em Toda a Loja!',
        brandName: 'Moda Urbana',
        style: 'Vibrante e chamativo, com cores fortes e fontes em negrito',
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
        const prompt = "Gere um exemplo criativo para uma faixa promocional da inauguração de um restaurante fast-food.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                headline: { type: Type.STRING },
                offer: { type: Type.STRING },
                brandName: { type: Type.STRING },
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
            const prompt = `Crie um design para uma faixa promocional (formato paisagem 16:9). O texto principal é "${formData.headline}". A oferta é "${formData.offer}". Inclua o nome da marca "${formData.brandName}". O estilo do design deve ser ${formData.style}.`;
            const url = await generateImage(prompt, '16:9', referenceImage ?? undefined, logoImage ?? undefined);
            setImageUrl(url);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar a faixa.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAction = async (action: 'save' | 'share') => {
        if (!imageUrl) return;
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const fileName = "faixa_promocional_publixy.jpg";
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = fileName; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: 'image/jpeg' });
                await navigator.share({ title: 'Faixa Gerada com Publixy', files: [file] });
            } else { alert('A partilha não é suportada neste navegador.'); }
        } catch (error) { console.error(`Erro ao ${action} a imagem:`, error); }
    };

    const tutorialSteps = [
        { icon: 'fa-bullhorn', title: 'Defina a Mensagem', description: 'Escreva o título principal e a oferta da sua promoção.' },
        { icon: 'fa-palette', title: 'Escolha o Estilo', description: 'Descreva o estilo visual que mais se adequa à sua campanha.' },
        { icon: 'fa-download', title: 'Gere e Baixe', description: 'Clique para gerar o design e baixe a imagem da sua faixa pronta.' }
    ];

    return (
        <section className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Faixas Promocionais</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Crie faixas e banners de grande formato para as suas campanhas.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Criar sua Faixa" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-yellow-500 space-y-6">
                     <div className="space-y-2">
                        <label htmlFor="headline" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-font w-6 text-center text-lg mr-2 text-yellow-500"></i>Título Principal</label>
                        <input type="text" id="headline" name="headline" value={formData.headline} onChange={handleChange} className="w-full form-input p-3" required />
                    </div>
                     <div className="space-y-2">
                        <label htmlFor="offer" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-tag w-6 text-center text-lg mr-2 text-yellow-500"></i>Oferta / Subtítulo</label>
                        <input type="text" id="offer" name="offer" value={formData.offer} onChange={handleChange} className="w-full form-input p-3" required />
                    </div>
                     <div className="space-y-2">
                        <label htmlFor="brandName" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-building w-6 text-center text-lg mr-2 text-yellow-500"></i>Nome da Marca</label>
                        <input type="text" id="brandName" name="brandName" value={formData.brandName} onChange={handleChange} className="w-full form-input p-3" />
                    </div>
                     <div className="space-y-2">
                        <label htmlFor="style" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-palette w-6 text-center text-lg mr-2 text-yellow-500"></i>Estilo Visual</label>
                        <input type="text" id="style" name="style" value={formData.style} onChange={handleChange} className="w-full form-input p-3" required />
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
                            {isLoading ? <span className="loading-dots">A Gerar</span> : <><i className="fas fa-magic-wand-sparkles mr-2"></i>Gerar Faixa</>}
                        </button>
                    </div>
                </form>
                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[300px] lg:min-h-0">
                    {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A criar design</div></div>}
                    {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                    {imageUrl ? (
                        <>
                            <img src={imageUrl} alt="Faixa gerada" className="max-w-full rounded-lg shadow-md" />
                            <div className="flex items-center space-x-2 mt-4">
                                <button onClick={() => handleAction('save')} className="btn-secondary text-sm">Salvar</button>
                                <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm">Partilhar</button>
                            </div>
                        </>
                    ) : ( !isLoading && !error &&
                        <div className="text-center text-gray-500 dark:text-gray-400">
                           <i className="fas fa-ad fa-3x mb-4"></i>
                           <p>O design da sua faixa promocional aparecerá aqui.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default PromotionalBannerGeneratorPage;
