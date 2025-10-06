import React, { useState } from 'react';
import { generateImage, generateFormExample, generateTextSuggestion } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import { ImageUpload } from '../types';
import ImageBrandingOptions from '../components/ImageBrandingOptions';
import FormField from '../components/FormField';
import FormButtonGroup from '../components/FormButtonGroup';

const MenuGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        restaurantName: 'Cantina Italiana',
        cuisineType: 'Comida italiana autêntica',
        items: 'Entradas: Bruschetta, Salada Caprese\nPratos Principais: Lasanha à Bolonhesa, Spaghetti Carbonara\nSobremesas: Tiramisu, Panna Cotta',
        style: 'Clássico e elegante, com ilustrações de ingredientes italianos',
    });
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [referenceImage, setReferenceImage] = useState<ImageUpload | null>(null);
    const [logoImage, setLogoImage] = useState<ImageUpload | null>(null);
    const [aiLoadingFields, setAiLoadingFields] = useState<Partial<Record<keyof typeof formData, boolean>>>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleAIAssist = async (fieldName: keyof typeof formData, fieldLabel: string) => {
        setAiLoadingFields(prev => ({ ...prev, [fieldName]: true }));
        try {
            const contextPrompt = `para um cardápio para o restaurante "${formData.restaurantName}" com cozinha do tipo "${formData.cuisineType}"`;
            const suggestionPrompt = `Gere um exemplo criativo e conciso para o campo de formulário "${fieldLabel}". O contexto é: ${contextPrompt}. A resposta deve ser apenas o texto para o campo, sem aspas.`;
            const suggestion = await generateTextSuggestion(suggestionPrompt);
            setFormData(prev => ({ ...prev, [fieldName]: suggestion.trim().replace(/^"|"$/g, '') }));
        } catch (err) {
            console.error(`AI assist failed for ${String(fieldName)}:`, err);
            setError(`Falha ao gerar sugestão para ${fieldLabel}.`);
        } finally {
            setAiLoadingFields(prev => ({ ...prev, [fieldName]: false }));
        }
    };

    const handleFillExample = async () => {
        setExampleLoading(true);
        const prompt = "Gere um exemplo criativo para um cardápio de uma hamburgueria gourmet com tema de rock'n'roll.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                restaurantName: { type: Type.STRING },
                cuisineType: { type: Type.STRING },
                items: { type: Type.STRING },
                style: { type: Type.STRING },
            },
            required: ["restaurantName", "cuisineType", "items", "style"]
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
            const prompt = `Crie um design de cardápio (formato 3:4, vertical). Nome do Restaurante: "${formData.restaurantName}". Tipo de Cozinha: ${formData.cuisineType}. Itens do menu: ${formData.items}. O design deve ser ${formData.style} e fácil de ler.`;
            const url = await generateImage(prompt, '3:4', referenceImage ? [referenceImage] : undefined, logoImage ?? undefined, null);
            setImageUrl(url);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar o cardápio.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAction = async (action: 'save' | 'share') => {
        if (!imageUrl) return;
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const fileName = "cardapio_publixy.jpg";
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = fileName; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: 'image/jpeg' });
                await navigator.share({ title: 'Cardápio Gerado com Publixy', files: [file] });
            } else { alert('A partilha não é suportada neste navegador.'); }
        } catch (error) { console.error(`Erro ao ${action} a imagem:`, error); }
    };

    const tutorialSteps = [
        { icon: 'fa-pencil-alt', title: 'Detalhes do Restaurante', description: 'Preencha as informações do seu negócio, como nome, tipo de cozinha e itens do menu.' },
        { icon: 'fa-magic-wand-sparkles', title: 'Gerar com IA', description: 'A nossa IA irá criar um design de cardápio profissional e atraente para si.' },
        { icon: 'fa-download', title: 'Imprimir', description: 'Baixe o cardápio e use-o no seu restaurante.' }
    ];

    return (
        <section className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Cardápios</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Crie um cardápio profissional para o seu negócio.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Criar um Cardápio" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-stone-500 space-y-6">
                    <FormField name="restaurantName" label="Nome do Restaurante" icon="fa-store" iconColor="text-stone-500" value={formData.restaurantName} onChange={handleChange} onAIAssist={() => handleAIAssist('restaurantName', 'Nome do Restaurante')} isAILoading={aiLoadingFields.restaurantName} />
                    <FormField name="cuisineType" label="Tipo de Cozinha" icon="fa-utensils" iconColor="text-stone-500" value={formData.cuisineType} onChange={handleChange} onAIAssist={() => handleAIAssist('cuisineType', 'Tipo de Cozinha')} isAILoading={aiLoadingFields.cuisineType} />
                    <FormField name="items" label="Itens do Cardápio" icon="fa-list" iconColor="text-stone-500" type="textarea" rows={5} value={formData.items} onChange={handleChange} onAIAssist={() => handleAIAssist('items', 'Itens do Cardápio')} isAILoading={aiLoadingFields.items} />
                    <FormField name="style" label="Estilo Visual" icon="fa-palette" iconColor="text-stone-500" value={formData.style} onChange={handleChange} onAIAssist={() => handleAIAssist('style', 'Estilo Visual')} isAILoading={aiLoadingFields.style} />

                    <ImageBrandingOptions
                        onReferenceImageChange={setReferenceImage}
                        onLogoImageChange={setLogoImage}
                    />
                    
                    <FormButtonGroup onFillExample={handleFillExample} isExampleLoading={exampleLoading} isSubmitting={isLoading} submitText="Gerar Cardápio" submitIcon="fa-magic-wand-sparkles" />
                </form>
                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0">
                    {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A criar design</div></div>}
                    {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                    {imageUrl ? (
                        <>
                            <img src={imageUrl} alt="Cardápio gerado" className="max-w-full max-h-[500px] rounded-lg shadow-md" />
                            <div className="flex items-center space-x-2 mt-4">
                                <button onClick={() => handleAction('save')} className="btn-secondary text-sm">Salvar</button>
                                <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm">Partilhar</button>
                            </div>
                        </>
                    ) : ( !isLoading && !error &&
                        <div className="text-center text-gray-500 dark:text-gray-400">
                           <i className="fas fa-utensils fa-3x mb-4"></i>
                           <p>O seu cardápio aparecerá aqui.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default MenuGeneratorPage;
