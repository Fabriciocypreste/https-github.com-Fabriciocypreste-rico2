import React, { useState } from 'react';
import { generateMockupImage, generateFormExample } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import ImageBrandingOptions from '../components/ImageBrandingOptions';
import { ImageUpload } from '../types';
import FormField from '../components/FormField';

const PersonalizedPenGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        penColor: 'prateada com detalhes em preto',
        scene: 'numa mesa de escritório de luxo, ao lado de um caderno de couro',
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
        const prompt = "Gere um exemplo criativo para um mockup de uma caneta branca de plástico num ambiente escolar.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                penColor: { type: Type.STRING },
                scene: { type: Type.STRING },
            },
            required: ["penColor", "scene"]
        };
        try {
            const exampleData = await generateFormExample(prompt, schema, referenceImage ?? undefined);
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
            setError("Por favor, carregue uma imagem do seu logótipo para aplicar.");
            return;
        }
        setIsLoading(true);
        setError(null);
        setImageUrl(null);

        let visualTypeString = '';
        switch (visualType) {
            case 'Mulher': visualTypeString = ', sendo segurada por uma mulher'; break;
            case 'Mulher Plus Size': visualTypeString = ', sendo segurada por uma mulher plus size'; break;
            case 'Homem': visualTypeString = ', sendo segurada por um homem'; break;
            case 'Homem Plus Size': visualTypeString = ', sendo segurada por um homem plus size'; break;
            case 'Criança': visualTypeString = ', sendo segurada por uma criança'; break;
            case 'Apenas o produto':
            default:
                visualTypeString = ''; break;
        }
        
        const finalPrompt = `Um mockup de uma caneta ${formData.penColor} ${formData.scene}${visualTypeString}. A área para o logótipo deve estar em destaque.`;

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
            const fileName = "caneta_personalizada_publixy.png";
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = fileName; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: 'image/png' });
                await navigator.share({ title: 'Caneta Gerada com Publixy', files: [file] });
            } else { alert('A partilha não é suportada neste navegador.'); }
        } catch (error) { console.error(`Erro ao ${action} a imagem:`, error); }
    };

    const tutorialSteps = [
        { icon: 'fa-upload', title: 'Carregue seu Logótipo', description: 'Faça upload da arte que será aplicada na caneta.' },
        { icon: 'fa-pen-alt', title: 'Descreva a Caneta', description: 'Defina a cor da caneta e a cena onde ela deve aparecer.' },
        { icon: 'fa-download', title: 'Gere e Baixe', description: 'A IA criará um mockup realista com seu logótipo aplicado, pronto para usar.' }
    ];

    return (
        <section className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Canetas Personalizadas</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Crie mockups de canetas personalizadas com o seu logótipo.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Criar seu Mockup" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-red-500 space-y-6">
                    <div className="space-y-2">
                        <label htmlFor="penColor" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                            <i className="fas fa-paint-brush w-6 text-center text-lg mr-2 text-red-500"></i>
                            Cor / Tipo da Caneta
                        </label>
                        <input type="text" id="penColor" name="penColor" value={formData.penColor} onChange={handleChange} className="w-full form-input p-3" placeholder="Ex: preta de metal" required />
                    </div>

                     <div className="space-y-2">
                        <label htmlFor="scene" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                            <i className="fas fa-image w-6 text-center text-lg mr-2 text-red-500"></i>
                            Cena / Ambiente
                        </label>
                        <textarea id="scene" name="scene" value={formData.scene} onChange={handleChange} rows={3} className="w-full form-textarea p-3" placeholder="Ex: Numa mesa de reunião, ao lado de documentos" required />
                    </div>
                    
                     <FormField
                        name="visualType"
                        label="Tipo de Visual"
                        icon="fa-user"
                        iconColor="text-red-500"
                        type="select"
                        value={visualType}
                        onChange={(e) => setVisualType(e.target.value)}
                        options={['Apenas o produto', 'Mulher', 'Homem']}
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
                    {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A criar mockup da caneta</div></div>}
                    {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                    {imageUrl ? (
                        <>
                            <img src={imageUrl} alt="Mockup de caneta gerado" className="max-w-full max-h-[500px] rounded-lg shadow-md" />
                            <div className="flex items-center space-x-2 mt-4">
                                <button onClick={() => handleAction('save')} className="btn-secondary text-sm">Salvar</button>
                                <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm">Partilhar</button>
                            </div>
                        </>
                    ) : ( !isLoading && !error &&
                        <div className="text-center text-gray-500 dark:text-gray-400">
                           <i className="fas fa-pen-alt fa-3x mb-4"></i>
                           <p>O seu mockup de caneta aparecerá aqui.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default PersonalizedPenGeneratorPage;