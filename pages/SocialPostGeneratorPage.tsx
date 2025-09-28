import React, { useState } from 'react';
import { generateImage, generateFormExample, generateTextSuggestion, generateSocialPostVariations } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import ImageBrandingOptions, { ImageUpload } from '../components/ImageBrandingOptions';
import { Type } from '@google/genai';
import FormField from '../components/FormField';
import FormButtonGroup from '../components/FormButtonGroup';
import VariationSuggestions from '../components/VariationSuggestions';

const SocialPostGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        mainText: 'Descubra a nova coleção de verão!',
        cta: 'Compre agora!',
        brandName: 'Publixy',
        backgroundPrompt: 'uma praia tropical ensolarada com areia branca e água azul-turquesa',
    });
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [referenceImage, setReferenceImage] = useState<ImageUpload | null>(null);
    const [logoImage, setLogoImage] = useState<ImageUpload | null>(null);
    const [aiLoadingFields, setAiLoadingFields] = useState<Partial<Record<keyof typeof formData, boolean>>>({});
    const [variations, setVariations] = useState<any[]>([]);
    const [variationsLoading, setVariationsLoading] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleAIAssist = async (fieldName: keyof typeof formData, fieldLabel: string) => {
        setAiLoadingFields(prev => ({ ...prev, [fieldName]: true }));
        try {
            const contextPrompt = `para uma arte para rede social sobre "${formData.mainText}"`;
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
        const prompt = "Gere um exemplo criativo para uma arte de post sobre o lançamento de um novo hambúrguer artesanal.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                mainText: { type: Type.STRING },
                cta: { type: Type.STRING },
                brandName: { type: Type.STRING },
                backgroundPrompt: { type: Type.STRING },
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

    const handleGenerateVariations = async () => {
        setVariationsLoading(true);
        setVariations([]);
        setError(null);
        try {
            const results = await generateSocialPostVariations(formData);
            setVariations(results);
        } catch (err: any) {
            setError(err.message || 'Falha ao gerar variações.');
        } finally {
            setVariationsLoading(false);
        }
    };

    const handleSelectVariation = (variation: any) => {
        setFormData(prev => ({
            ...prev,
            mainText: variation.mainText || prev.mainText,
            cta: variation.cta || prev.cta,
            backgroundPrompt: variation.backgroundPrompt || prev.backgroundPrompt
        }));
        setVariations([]);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError(null);
        setImageUrl(null);

        const finalPrompt = `Crie uma arte para redes sociais (formato story 9:16). O fundo deve ser: ${formData.backgroundPrompt}. Sobreponha o seguinte texto de forma legível e estilizada: Título principal: "${formData.mainText}". Chamada para ação: "${formData.cta}". Inclua discretamente o nome da marca: "${formData.brandName}". O estilo deve ser moderno, vibrante e profissional.`;

        try {
            const url = await generateImage(finalPrompt, '9:16', referenceImage ?? undefined, logoImage ?? undefined, null);
            setImageUrl(url);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar a arte.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAction = async (action: 'save' | 'share') => {
        if (!imageUrl) return;
        
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const fileName = "arte_social_publixy.jpg";
            
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = fileName;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: 'image/jpeg' });
                await navigator.share({
                    title: 'Arte Gerada com Publixy',
                    files: [file],
                });
            } else {
                alert('A partilha não é suportada neste navegador.');
            }
        } catch (error) {
            console.error(`Erro ao ${action} a imagem:`, error);
        }
    };
    
    const tutorialSteps = [
        { icon: 'fa-pencil-alt', title: 'Escreva o Conteúdo', description: 'Defina o texto principal, CTA e nome da sua marca para a arte.' },
        { icon: 'fa-image', title: 'Descreva o Fundo', description: 'Diga à IA como deve ser o fundo da imagem para a sua arte.' },
        { icon: 'fa-download', title: 'Gere e Baixe', description: "Clique em 'Gerar Arte' e salve a imagem pronta para postar." }
    ];

    return (
        <section id="social-post-generator-page" className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Artes para Redes Sociais</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Crie artes com a sua marca, conteúdo e o poder da IA.</p>
            </div>
            
            <HowToUse steps={tutorialSteps} title="Como Criar Artes Sociais" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-pink-500 space-y-6">
                    <FormField
                        name="mainText"
                        label="Texto Principal"
                        icon="fa-heading"
                        iconColor="text-pink-500"
                        type="textarea"
                        rows={3}
                        value={formData.mainText}
                        onChange={handleChange}
                        onAIAssist={() => handleAIAssist('mainText', 'Texto Principal')}
                        isAILoading={aiLoadingFields.mainText}
                    />
                    <FormField
                        name="cta"
                        label="Call to Action (CTA)"
                        icon="fa-mouse-pointer"
                        iconColor="text-pink-500"
                        value={formData.cta}
                        onChange={handleChange}
                        onAIAssist={() => handleAIAssist('cta', 'Call to Action')}
                        isAILoading={aiLoadingFields.cta}
                    />
                    <FormField
                        name="brandName"
                        label="Nome da Marca"
                        icon="fa-building"
                        iconColor="text-pink-500"
                        value={formData.brandName}
                        onChange={handleChange}
                        onAIAssist={() => handleAIAssist('brandName', 'Nome da Marca')}
                        isAILoading={aiLoadingFields.brandName}
                    />
                    <FormField
                        name="backgroundPrompt"
                        label="Descrição do Fundo"
                        icon="fa-image"
                        iconColor="text-pink-500"
                        type="textarea"
                        rows={3}
                        value={formData.backgroundPrompt}
                        onChange={handleChange}
                        onAIAssist={() => handleAIAssist('backgroundPrompt', 'Descrição do Fundo')}
                        isAILoading={aiLoadingFields.backgroundPrompt}
                    />
                    
                    <ImageBrandingOptions
                        onReferenceImageChange={setReferenceImage}
                        onLogoImageChange={setLogoImage}
                    />
                    
                    <div className="!mt-8 border-t border-gray-200 dark:border-slate-700 pt-6">
                        <button
                            type="button"
                            onClick={handleGenerateVariations}
                            className="w-full btn-secondary text-purple-600 dark:text-purple-400 border-purple-500 hover:bg-purple-50 dark:hover:bg-purple-900/40"
                            disabled={variationsLoading || isLoading}
                        >
                            {variationsLoading ? <span className="loading-dots">A Sugerir</span> : <><i className="fas fa-magic-wand-sparkles mr-2"></i>Sugerir Variações de Texto e Estilo</>}
                        </button>
                    </div>

                    <VariationSuggestions
                        variations={variations}
                        isLoading={variationsLoading}
                        onSelect={handleSelectVariation}
                        fields={[
                            { key: 'mainText', label: 'Texto Principal' },
                            { key: 'cta', label: 'CTA' },
                            { key: 'backgroundPrompt', label: 'Fundo' },
                        ]}
                    />

                    <FormButtonGroup
                        onFillExample={handleFillExample}
                        isExampleLoading={exampleLoading}
                        isSubmitting={isLoading}
                        submitText="Gerar Arte"
                        submitIcon="fa-palette"
                    />
                </form>
                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0">
                    {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A gerar arte</div></div>}
                    {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                    {imageUrl ? (
                        <>
                            <img src={imageUrl} alt="Arte gerada" className="max-w-full max-h-[500px] rounded-lg shadow-lg" />
                            <div className="flex items-center space-x-2 mt-4">
                                <button onClick={() => handleAction('save')} className="btn-secondary text-sm"><i className="fas fa-save mr-2"></i>Salvar</button>
                                <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm"><i className="fas fa-share-alt mr-2"></i>Partilhar</button>
                            </div>
                        </>
                    ) : ( !isLoading && !error &&
                        <div className="text-center text-gray-500 dark:text-gray-400">
                            <i className="fas fa-image fa-3x mb-4"></i>
                            <p>A sua arte aparecerá aqui.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default SocialPostGeneratorPage;