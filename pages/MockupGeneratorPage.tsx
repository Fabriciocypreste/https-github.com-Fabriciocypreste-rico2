import React, { useState } from 'react';
import { generateMockupImage, generateFormExample } from '../../services/geminiService';
import HowToUse from '../../components/HowToUse';
import { Type } from '@google/genai';
import { ImageUpload } from '../types';
import ImageBrandingOptions from '../components/ImageBrandingOptions';
import FormField from '../components/FormField';

const MockupGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        productType: 'T-shirt branca de algodão',
        scene: 'sendo usada por uma pessoa numa rua urbana com prédios desfocados no fundo',
    });
    const [visualType, setVisualType] = useState('Apenas o produto');
    const [logoImage, setLogoImage] = useState<ImageUpload | null>(null);
    const [referenceImage, setReferenceImage] = useState<ImageUpload | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    
    const handleFillExample = async () => {
        setExampleLoading(true);
        const prompt = "Gere um exemplo criativo para um mockup de produto. O produto é uma caneca de café.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                productType: { type: Type.STRING },
                scene: { type: Type.STRING },
            },
            required: ["productType", "scene"]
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
        if (!logoImage) {
            setError("Por favor, carregue uma imagem de logótipo/design para aplicar.");
            return;
        }
        setIsLoading(true);
        setError(null);
        setImageUrl(null);

        let visualTypeString = '';
        switch (visualType) {
            case 'Mulher': visualTypeString = ', sendo usado por uma mulher'; break;
            case 'Mulher Plus Size': visualTypeString = ', sendo usado por uma mulher plus size'; break;
            case 'Homem': visualTypeString = ', sendo usado por um homem'; break;
            case 'Homem Plus Size': visualTypeString = ', sendo usado por um homem plus size'; break;
            case 'Criança': visualTypeString = ', sendo usado por uma criança'; break;
            case 'Apenas o produto':
            default:
                visualTypeString = ', mostrando apenas o produto'; break;
        }

        const finalPrompt = `Um mockup de ${formData.productType} ${formData.scene}${visualTypeString}`;

        try {
            const url = await generateMockupImage(finalPrompt, logoImage, referenceImage ?? undefined);
            setImageUrl(url);
        } catch (err: any) {
            setError(err.message || "Ocorreu um erro ao gerar o mockup.");
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleAction = async (action: 'save' | 'share') => {
        if (!imageUrl) return;
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const fileName = "mockup_publixy.png";
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = fileName; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: 'image/png' });
                await navigator.share({ title: 'Mockup Gerado com Publixy', files: [file] });
            } else { alert('A partilha não é suportada neste navegador.'); }
        } catch (error) { console.error(`Erro ao ${action} a imagem:`, error); }
    };

    const tutorialSteps = [
        { icon: 'fa-upload', title: 'Carregue seu Design', description: 'Faça upload do seu logótipo ou imagem que será aplicado no produto.' },
        { icon: 'fa-tshirt', title: 'Descreva o Mockup', description: 'Defina o produto e a cena onde ele deve aparecer.' },
        { icon: 'fa-magic-wand-sparkles', title: 'Gere e Baixe', description: 'A IA criará um mockup realista com seu design aplicado, pronto para usar.' }
    ];

    return (
        <section className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Mockups com IA</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Crie mockups realistas para seus produtos em segundos.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Criar um Mockup" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-amber-500 space-y-6">
                    <div className="space-y-2">
                        <label htmlFor="productType" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                            <i className="fas fa-box w-6 text-center text-lg mr-2 text-amber-500"></i>
                            Produto
                        </label>
                        <input type="text" id="productType" name="productType" value={formData.productType} onChange={handleChange} className="w-full form-input p-3 text-base" placeholder="Ex: T-shirt branca de algodão" required />
                    </div>

                     <div className="space-y-2">
                        <label htmlFor="scene" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                            <i className="fas fa-image w-6 text-center text-lg mr-2 text-amber-500"></i>
                            Cena / Ambiente
                        </label>
                        <textarea id="scene" name="scene" value={formData.scene} onChange={handleChange} rows={3} className="w-full form-textarea p-3 text-base" placeholder="Ex: Sendo usada por uma modelo numa rua de cidade" required />
                    </div>

                    <FormField
                        name="visualType"
                        label="Tipo de Visual"
                        icon="fa-user"
                        iconColor="text-amber-500"
                        type="select"
                        value={visualType}
                        onChange={(e) => setVisualType(e.target.value)}
                        options={['Apenas o produto', 'Mulher', 'Mulher Plus Size', 'Homem', 'Homem Plus Size', 'Criança']}
                    />

                    <ImageBrandingOptions
                        onReferenceImageChange={setReferenceImage}
                        onLogoImageChange={setLogoImage}
                    />

                    <div className="flex flex-col sm:flex-row gap-4 !mt-8">
                        <button type="button" onClick={handleFillExample} className="w-full btn-secondary flex-1" disabled={exampleLoading || isLoading}>
                            {exampleLoading ? <span className="loading-dots">A Ajudar</span> : <><i className="fas fa-lightbulb mr-2"></i>Preencher Exemplo</>}
                        </button>
                        <button type="submit" className="w-full btn-primary flex-1" disabled={isLoading || !logoImage}>
                            {isLoading ? <span className="loading-dots">A Gerar</span> : <><i className="fas fa-magic-wand-sparkles mr-2"></i>Gerar Mockup</>}
                        </button>
                    </div>
                </form>

                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0">
                    {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A criar o seu mockup</div><p className="text-sm mt-2">Isto pode demorar um momento...</p></div>}
                    {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                    {imageUrl ? (
                        <>
                            <img src={imageUrl} alt="Mockup gerado" className="max-w-full max-h-[500px] rounded-lg shadow-md" />
                            <div className="flex items-center space-x-2 mt-4">
                                <button onClick={() => handleAction('save')} className="btn-secondary text-sm">Salvar</button>
                                <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm">Partilhar</button>
                            </div>
                        </>
                    ) : ( !isLoading && !error &&
                        <div className="text-center text-gray-500 dark:text-gray-400">
                           <i className="fas fa-tshirt fa-3x mb-4"></i>
                           <p>O seu mockup aparecerá aqui.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default MockupGeneratorPage;