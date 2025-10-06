import React, { useState } from 'react';
import { generateImage, generateFormExample, generateTextSuggestion } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import ImageBrandingOptions from '../components/ImageBrandingOptions';
import { ImageUpload } from '../types';
import FormField from '../components/FormField';
import FormButtonGroup from '../components/FormButtonGroup';

const POSDisplayGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        product: 'Nova bebida energética "Volt"',
        type: 'Display de chão para supermercado',
        campaign: 'Campanha de lançamento com o slogan "Sinta a Energia"',
        style: 'Moderno e energético, com raios e cores vibrantes',
    });
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [referenceImage, setReferenceImage] = useState<ImageUpload | null>(null);
    const [logoImage, setLogoImage] = useState<ImageUpload | null>(null);
    const [aiLoadingFields, setAiLoadingFields] = useState<Partial<Record<keyof typeof formData, boolean>>>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleAIAssist = async (fieldName: keyof typeof formData, fieldLabel: string) => {
        setAiLoadingFields(prev => ({ ...prev, [fieldName]: true }));
        try {
            const contextPrompt = `para um display de PDV para o produto "${formData.product}"`;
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
        const prompt = "Gere um exemplo criativo para um wobbler de prateleira para uma nova marca de chocolate orgânico.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                product: { type: Type.STRING },
                type: { type: Type.STRING },
                campaign: { type: Type.STRING },
                style: { type: Type.STRING },
            },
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
        setIsLoading(true);
        setError(null);
        setImageUrl(null);
        try {
            const prompt = `Crie um design para um material de ponto de venda. O produto em destaque é ${formData.product}. O tipo de material é um ${formData.type}. O material faz parte da ${formData.campaign}. O estilo visual deve ser ${formData.style}. O design deve ser chamativo e focado na conversão.`;
            // FIX: The `generateImage` function expects an array for reference images. Wrap `referenceImage` in an array if it exists.
            const url = await generateImage(prompt, '3:4', referenceImage ? [referenceImage] : undefined, logoImage ?? undefined);
            setImageUrl(url);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar o display.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAction = async (action: 'save' | 'share') => {
        if (!imageUrl) return;
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const fileName = "display_pdv_publixy.jpg";
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = fileName; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: 'image/jpeg' });
                await navigator.share({ title: 'Display de PDV Gerado com Publixy', files: [file] });
            } else { alert('A partilha não é suportada neste navegador.'); }
        } catch (error) { console.error(`Erro ao ${action} a imagem:`, error); }
    };

    const tutorialSteps = [
        { icon: 'fa-box', title: 'Descreva o Produto', description: 'Informe qual produto será destacado no material de PDV.' },
        { icon: 'fa-bullhorn', title: 'Detalhe a Campanha', description: 'Forneça informações sobre a campanha, como slogan e estilo visual.' },
        { icon: 'fa-download', title: 'Gere e Baixe', description: 'Clique para gerar o design e baixe a imagem do seu material de PDV.' }
    ];

    return (
        <section className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Display de PDV</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Crie materiais para ponto de venda que captam a atenção e vendem.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Criar seu Material de PDV" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-green-500 space-y-6">
                     <FormField name="product" label="Produto em Destaque" icon="fa-box" iconColor="text-green-500" value={formData.product} onChange={handleChange} onAIAssist={() => handleAIAssist('product', 'Produto em Destaque')} isAILoading={aiLoadingFields.product} />
                     <FormField name="type" label="Tipo de Material" icon="fa-store-alt" iconColor="text-green-500" value={formData.type} onChange={handleChange} placeholder="Ex: Display de chão, wobbler de prateleira" onAIAssist={() => handleAIAssist('type', 'Tipo de Material')} isAILoading={aiLoadingFields.type} />
                     <FormField name="campaign" label="Campanha / Slogan" icon="fa-bullhorn" iconColor="text-green-500" value={formData.campaign} onChange={handleChange} onAIAssist={() => handleAIAssist('campaign', 'Campanha / Slogan')} isAILoading={aiLoadingFields.campaign} />
                     <FormField name="style" label="Estilo Visual" icon="fa-palette" iconColor="text-green-500" value={formData.style} onChange={handleChange} onAIAssist={() => handleAIAssist('style', 'Estilo Visual')} isAILoading={aiLoadingFields.style} />

                    <ImageBrandingOptions
                        onReferenceImageChange={setReferenceImage}
                        onLogoImageChange={setLogoImage}
                    />

                    <FormButtonGroup onFillExample={handleFillExample} isExampleLoading={exampleLoading} isSubmitting={isLoading} submitText="Gerar Display" submitIcon="fa-magic-wand-sparkles" />
                </form>
                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0">
                    {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A criar design</div></div>}
                    {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                    {imageUrl ? (
                        <>
                            <img src={imageUrl} alt="Display de PDV gerado" className="max-w-full max-h-[500px] rounded-lg shadow-md" />
                            <div className="flex items-center space-x-2 mt-4">
                                <button onClick={() => handleAction('save')} className="btn-secondary text-sm">Salvar</button>
                                <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm">Partilhar</button>
                            </div>
                        </>
                    ) : ( !isLoading && !error &&
                        <div className="text-center text-gray-500 dark:text-gray-400">
                           <i className="fas fa-store-alt fa-3x mb-4"></i>
                           <p>O seu display de PDV aparecerá aqui.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default POSDisplayGeneratorPage;
