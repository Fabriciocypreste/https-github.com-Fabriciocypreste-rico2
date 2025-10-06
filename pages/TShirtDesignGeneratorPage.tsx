import React, { useState } from 'react';
import { generateImage, generateFormExample, generateTextSuggestion } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import ImageBrandingOptions from '../components/ImageBrandingOptions';
import { ImageUpload } from '../types';
import FormField from '../components/FormField';
import FormButtonGroup from '../components/FormButtonGroup';

const TShirtDesignGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        description: 'Um astronauta a tocar guitarra no espaço',
        style: 'Estilo de desenho animado vintage, com cores vibrantes',
        text: 'Cosmic Rockstar',
    });
    const [visualType, setVisualType] = useState('Apenas o produto');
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
            const contextPrompt = `para uma estampa de t-shirt com a descrição "${formData.description}"`;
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
        const prompt = "Gere um exemplo criativo para uma estampa de t-shirt com tema de surf e praia.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                description: { type: Type.STRING },
                style: { type: Type.STRING },
                text: { type: Type.STRING },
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
            let visualTypeString = '';
            switch (visualType) {
                case 'Mulher': visualTypeString = 'numa modelo feminina'; break;
                case 'Mulher Plus Size': visualTypeString = 'numa modelo feminina plus size'; break;
                case 'Homem': visualTypeString = 'num modelo masculino'; break;
                case 'Homem Plus Size': visualTypeString = 'num modelo masculino plus size'; break;
                case 'Criança': visualTypeString = 'numa criança'; break;
                case 'Apenas o produto':
                default:
                    visualTypeString = 'numa t-shirt com fundo branco para e-commerce'; break;
            }
            const prompt = `Crie um mockup de uma t-shirt ${visualTypeString}, com a seguinte estampa: "${formData.description}". Estilo de arte da estampa: ${formData.style}. O design deve incluir o texto "${formData.text}" de forma integrada. O foco é no produto e na estampa. Fotografia realista.`;
            const url = await generateImage(prompt, '1:1', referenceImage ? [referenceImage] : undefined, logoImage ?? undefined);
            setImageUrl(url);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar a estampa.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAction = async (action: 'save' | 'share') => {
        if (!imageUrl) return;
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const fileName = "estampa_publixy.jpg";
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = fileName; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: 'image/jpeg' });
                await navigator.share({ title: 'Estampa Gerada com Publixy', files: [file] });
            } else { alert('A partilha não é suportada neste navegador.'); }
        } catch (error) { console.error(`Erro ao ${action} a imagem:`, error); }
    };

    const tutorialSteps = [
        { icon: 'fa-pencil-alt', title: 'Descreva sua Ideia', description: 'Escreva em detalhes o que você quer na estampa, incluindo elementos e texto.' },
        { icon: 'fa-palette', title: 'Defina o Estilo e Visual', description: 'Escolha o estilo de arte para a sua estampa e em que tipo de modelo ela deve aparecer.' },
        { icon: 'fa-download', title: 'Gere e Baixe', description: 'Clique para gerar o mockup e baixe a imagem da sua nova camiseta.' }
    ];

    return (
        <section className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Estampas para Camisetas</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Crie designs e estampas exclusivas para vestuário com IA.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Criar sua Estampa" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-lime-500 space-y-6">
                     <FormField name="description" label="Descrição da Estampa" icon="fa-image" iconColor="text-lime-500" value={formData.description} onChange={handleChange} onAIAssist={() => handleAIAssist('description', 'Descrição da Estampa')} isAILoading={aiLoadingFields.description} />
                     <FormField name="style" label="Estilo Visual" icon="fa-palette" iconColor="text-lime-500" value={formData.style} onChange={handleChange} onAIAssist={() => handleAIAssist('style', 'Estilo Visual')} isAILoading={aiLoadingFields.style} />
                     <FormField name="text" label="Texto na Estampa (Opcional)" icon="fa-font" iconColor="text-lime-500" value={formData.text} onChange={handleChange} onAIAssist={() => handleAIAssist('text', 'Texto na Estampa')} isAILoading={aiLoadingFields.text} />
                     <FormField
                        name="visualType"
                        label="Tipo de Visual"
                        icon="fa-user"
                        iconColor="text-lime-500"
                        type="select"
                        value={visualType}
                        onChange={(e) => setVisualType(e.target.value)}
                        options={['Apenas o produto', 'Mulher', 'Mulher Plus Size', 'Homem', 'Homem Plus Size', 'Criança']}
                    />

                    <ImageBrandingOptions
                        onReferenceImageChange={setReferenceImage}
                        onLogoImageChange={setLogoImage}
                        styleForReference={formData.style}
                    />

                    <FormButtonGroup onFillExample={handleFillExample} isExampleLoading={exampleLoading} isSubmitting={isLoading} submitText="Gerar Estampa" submitIcon="fa-magic-wand-sparkles" />
                </form>
                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0">
                    {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A criar design</div></div>}
                    {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                    {imageUrl ? (
                        <>
                            <img src={imageUrl} alt="Estampa gerada" className="max-w-full max-h-[500px] rounded-lg shadow-md" />
                            <div className="flex items-center space-x-2 mt-4">
                                <button onClick={() => handleAction('save')} className="btn-secondary text-sm"><i className="fas fa-save mr-2"></i>Salvar</button>
                                <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm"><i className="fas fa-share-alt mr-2"></i>Partilhar</button>
                            </div>
                        </>
                    ) : ( !isLoading && !error &&
                        <div className="text-center text-gray-500 dark:text-gray-400">
                           <i className="fas fa-tshirt fa-3x mb-4"></i>
                           <p>O design da sua estampa aparecerá aqui.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default TShirtDesignGeneratorPage;