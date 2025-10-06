import React, { useState } from 'react';
import { generateMockupImage, generateFormExample, generateTextSuggestion } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import { ImageUpload } from '../types';
import ImageBrandingOptions from '../components/ImageBrandingOptions';
import BackButton from '../components/BackButton';
import FormField from '../components/FormField';
import FormButtonGroup from '../components/FormButtonGroup';

const BadgeAndUniformGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        productType: 'Crachá de identificação vertical',
        scene: 'preso na lapela de um blazer num evento corporativo',
    });
    const [visualType, setVisualType] = useState('Apenas o produto');
    const [logoImage, setLogoImage] = useState<ImageUpload | null>(null);
    const [referenceImage, setReferenceImage] = useState<ImageUpload | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [aiLoadingFields, setAiLoadingFields] = useState<Partial<Record<keyof typeof formData, boolean>>>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleAIAssist = async (fieldName: keyof typeof formData, fieldLabel: string) => {
        setAiLoadingFields(prev => ({ ...prev, [fieldName]: true }));
        try {
            const contextPrompt = `para um mockup de ${formData.productType}`;
            const suggestionPrompt = `Gere um exemplo criativo e conciso para o campo de formulário "${fieldLabel}". O contexto é: ${contextPrompt}. A resposta deve ser apenas o texto para o campo, sem aspas.`;
            const suggestion = await generateTextSuggestion(suggestionPrompt);
            setFormData(prev => ({ ...prev, [fieldName]: suggestion.trim().replace(/^"|"$/g, '') }));
        } catch (err: any) {
            console.error(`AI assist failed for ${String(fieldName)}:`, err);
            setError(`Falha ao gerar sugestão para ${fieldLabel}.`);
        } finally {
            setAiLoadingFields(prev => ({ ...prev, [fieldName]: false }));
        }
    };

    const handleFillExample = async () => {
        setExampleLoading(true);
        const prompt = "Gere um exemplo criativo para um mockup de um uniforme de polo para uma empresa de tecnologia.";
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
            const fileName = "badge_uniform_publixy.png";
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
        { icon: 'fa-upload', title: 'Carregue seu Logótipo', description: 'Faça upload da arte que será aplicada no crachá ou uniforme.' },
        { icon: 'fa-id-badge', title: 'Descreva o Mockup', description: 'Defina o produto (crachá, camisa polo, etc.) e a cena onde ele deve aparecer.' },
        { icon: 'fa-download', title: 'Gere e Baixe', description: 'A IA criará um mockup realista com seu logótipo aplicado, pronto para usar.' }
    ];

    return (
        <div>
            <BackButton />
            <section className="space-y-12">
                <div className="text-center">
                    <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Crachás e Uniformes</h2>
                    <p className="mt-4 text-[var(--text-secondary)]">Visualize seu logótipo em crachás e uniformes realistas.</p>
                </div>

                <HowToUse steps={tutorialSteps} title="Como Criar seu Mockup" />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                    <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-slate-500 space-y-6">
                        <FormField 
                            name="productType" 
                            label="Produto" 
                            icon="fa-id-badge"
                            iconColor="text-slate-500" 
                            value={formData.productType} 
                            onChange={handleChange}
                            onAIAssist={() => handleAIAssist('productType', 'Produto')}
                            isAILoading={aiLoadingFields.productType}
                        />
                        <FormField 
                            name="scene" 
                            label="Cena / Ambiente" 
                            icon="fa-image"
                            iconColor="text-slate-500" 
                            type="textarea"
                            rows={3}
                            value={formData.scene} 
                            onChange={handleChange} 
                            onAIAssist={() => handleAIAssist('scene', 'Cena / Ambiente')}
                            isAILoading={aiLoadingFields.scene}
                        />
                        <FormField
                            name="visualType"
                            label="Tipo de Visual"
                            icon="fa-user"
                            iconColor="text-slate-500"
                            type="select"
                            value={visualType}
                            onChange={(e) => setVisualType(e.target.value)}
                            options={['Apenas o produto', 'Mulher', 'Mulher Plus Size', 'Homem', 'Homem Plus Size', 'Criança']}
                        />

                        <ImageBrandingOptions
                            onReferenceImageChange={setReferenceImage}
                            onLogoImageChange={setLogoImage}
                        />

                        <FormButtonGroup 
                            onFillExample={handleFillExample} 
                            isExampleLoading={exampleLoading} 
                            isSubmitting={isLoading} 
                            submitText="Gerar Mockup" 
                            submitIcon="fa-magic-wand-sparkles" 
                        />
                    </form>

                    <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0">
                        {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A criar mockup...</div></div>}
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
                               <i className="fas fa-id-badge fa-3x mb-4"></i>
                               <p>O seu mockup de crachá ou uniforme aparecerá aqui.</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default BadgeAndUniformGeneratorPage;