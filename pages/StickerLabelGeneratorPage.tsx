import React, { useState } from 'react';
import { generateImage, generateFormExample } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import ImageBrandingOptions, { ImageUpload } from '../components/ImageBrandingOptions';

const StickerLabelGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        productName: 'Mel Orgânico das Montanhas',
        shape: 'redondo',
        style: 'Rústico e artesanal, com ilustrações de abelhas e favos de mel',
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
        const prompt = "Gere um exemplo criativo para uma etiqueta de um café especial, de formato retangular.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                productName: { type: Type.STRING },
                style: { type: Type.STRING },
            },
        };
        try {
            const exampleData = await generateFormExample(prompt, schema);
            setFormData(prev => ({...prev, ...exampleData, shape: 'retangular'}));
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
            const prompt = `Crie um design de etiqueta adesiva. O formato é ${formData.shape}. A etiqueta é para o produto "${formData.productName}". O estilo do design deve ser ${formData.style}. A etiqueta deve ser visualmente atraente e o texto legível. Fundo branco para fácil recorte.`;
            const url = await generateImage(prompt, '1:1', referenceImage ?? undefined, logoImage ?? undefined);
            setImageUrl(url);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar a etiqueta.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAction = async (action: 'save' | 'share') => {
        if (!imageUrl) return;
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const fileName = "etiqueta_publixy.jpg";
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = fileName; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: 'image/jpeg' });
                await navigator.share({ title: 'Etiqueta Gerada com Publixy', files: [file] });
            } else { alert('A partilha não é suportada neste navegador.'); }
        } catch (error) { console.error(`Erro ao ${action} a imagem:`, error); }
    };

    const tutorialSteps = [
        { icon: 'fa-box-open', title: 'Nome do Produto', description: 'Insira o nome do produto que aparecerá na etiqueta.' },
        { icon: 'fa-shapes', title: 'Formato e Estilo', description: 'Escolha o formato da etiqueta e descreva o estilo visual desejado.' },
        { icon: 'fa-download', title: 'Gere e Baixe', description: 'Clique para gerar e baixe o design da sua nova etiqueta.' }
    ];

    return (
        <section className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Etiquetas Adesivas</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Crie etiquetas e rótulos para os seus produtos e embalagens.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Criar sua Etiqueta" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-green-500 space-y-6">
                     <div className="space-y-2">
                        <label htmlFor="productName" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-box-open w-6 text-center text-lg mr-2 text-green-500"></i>Nome do Produto</label>
                        <input type="text" id="productName" name="productName" value={formData.productName} onChange={handleChange} className="w-full form-input p-3" required />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                           <label htmlFor="shape" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-shapes w-6 text-center text-lg mr-2 text-green-500"></i>Formato</label>
                           <select id="shape" name="shape" value={formData.shape} onChange={handleChange} className="w-full form-select p-3">
                               <option value="redondo">Redondo</option>
                               <option value="quadrado">Quadrado</option>
                               <option value="retangular">Retangular</option>
                           </select>
                        </div>
                         <div className="space-y-2">
                            <label htmlFor="style" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-palette w-6 text-center text-lg mr-2 text-green-500"></i>Estilo Visual</label>
                            <input type="text" id="style" name="style" value={formData.style} onChange={handleChange} className="w-full form-input p-3" required />
                        </div>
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
                            {isLoading ? <span className="loading-dots">A Gerar</span> : <><i className="fas fa-magic-wand-sparkles mr-2"></i>Gerar Etiqueta</>}
                        </button>
                    </div>
                </form>
                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0">
                    {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A criar design</div></div>}
                    {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                    {imageUrl ? (
                        <>
                            <img src={imageUrl} alt="Etiqueta gerada" className="max-w-full max-h-[500px] rounded-lg shadow-md" />
                            <div className="flex items-center space-x-2 mt-4">
                                <button onClick={() => handleAction('save')} className="btn-secondary text-sm">Salvar</button>
                                <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm">Partilhar</button>
                            </div>
                        </>
                    ) : ( !isLoading && !error &&
                        <div className="text-center text-gray-500 dark:text-gray-400">
                           <i className="fas fa-tags fa-3x mb-4"></i>
                           <p>O design da sua etiqueta aparecerá aqui.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default StickerLabelGeneratorPage;
