import React, { useState } from 'react';
import { generateImage, generateFormExample, generateTextSuggestion } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { ImageUpload } from '../types';
import ImageBrandingOptions from '../components/ImageBrandingOptions';
import { Type } from '@google/genai';
import BackButton from '../components/BackButton';
import FormField from '../components/FormField';
import FormButtonGroup from '../components/FormButtonGroup';

const AvatarGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        style: 'Realista',
        gender: 'Mulher',
        hair: 'Cabelo castanho comprido',
        accessories: 'Usando óculos',
        background: 'Fundo com gradiente suave de azul e roxo',
    });
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [referenceImage, setReferenceImage] = useState<ImageUpload | null>(null);
    const [logoImage, setLogoImage] = useState<ImageUpload | null>(null);
    const [aiLoadingFields, setAiLoadingFields] = useState<Partial<Record<keyof typeof formData, boolean>>>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    
    const handleAIAssist = async (fieldName: keyof typeof formData, fieldLabel: string) => {
        setAiLoadingFields(prev => ({ ...prev, [fieldName]: true }));
        try {
            const contextPrompt = `para um avatar no estilo ${formData.style} de um(a) ${formData.gender}`;
            const suggestionPrompt = `Gere um exemplo criativo e conciso para o campo de formulário "${fieldLabel}". O contexto é: ${contextPrompt}. A resposta deve ser apenas o texto para o campo, sem aspas.`;
            const suggestion = await generateTextSuggestion(suggestionPrompt, referenceImage ?? undefined, logoImage ?? undefined);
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
        const prompt = "Gere um exemplo criativo para um avatar de um 'homem' no estilo 'anime', com cabelo 'azul espetado' e 'um tapa-olho'.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                gender: { type: Type.STRING },
                hair: { type: Type.STRING },
                accessories: { type: Type.STRING },
                background: { type: Type.STRING },
            },
        };
        try {
            const exampleData = await generateFormExample(prompt, schema, referenceImage ?? undefined, undefined, logoImage ?? undefined);
            setFormData(prev => ({...prev, ...exampleData, style: 'Anime'}));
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
            const prompt = `Crie um avatar para perfil de rede social (foto de rosto/busto). Estilo de arte: ${formData.style}. Gênero: ${formData.gender}. Cabelo: ${formData.hair}. Acessórios: ${formData.accessories}. O fundo deve ser ${formData.background}.`;
            const url = await generateImage(prompt, '1:1', referenceImage ? [referenceImage] : undefined, logoImage ?? undefined, null);
            setImageUrl(url);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar o avatar.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAction = async (action: 'save' | 'share') => {
        if (!imageUrl) return;
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const fileName = "avatar_gerado_publixy.jpg";
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = fileName; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: 'image/jpeg' });
                await navigator.share({ title: 'Avatar Gerado com Publixy', files: [file] });
            } else { alert('A partilha não é suportada neste navegador.'); }
        } catch (error) { console.error(`Erro ao ${action} a imagem:`, error); }
    };

    const tutorialSteps = [
        { icon: 'fa-user-edit', title: 'Descreva seu Avatar', description: 'Defina o estilo, gênero, cabelo, acessórios e fundo da sua foto de perfil.' },
        { icon: 'fa-magic-wand-sparkles', title: 'Crie com IA', description: 'Clique em "Gerar Avatar" e a IA criará uma imagem de perfil única para você.' },
        { icon: 'fa-download', title: 'Baixe e Use', description: 'Salve seu novo avatar e use-o em todas as suas redes sociais para se destacar.' }
    ];

    return (
        <div>
            <BackButton />
            <section id="avatar-generator-page" className="space-y-12">
                <div className="text-center">
                    <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Avatar para Redes Sociais</h2>
                    <p className="mt-4 text-[var(--text-secondary)]">Crie um avatar personalizado para os seus perfis online.</p>
                </div>

                <HowToUse steps={tutorialSteps} title="Como Criar seu Avatar" />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                    <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-lime-500 space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <FormField
                                name="style"
                                label="Estilo"
                                icon="fa-palette"
                                iconColor="text-lime-500"
                                type="select"
                                value={formData.style}
                                onChange={handleChange}
                                options={['Realista', 'Anime', 'Cartoon 3D', 'Arte Digital']}
                            />
                            <FormField
                                name="gender"
                                label="Gênero"
                                icon="fa-venus-mars"
                                iconColor="text-lime-500"
                                value={formData.gender}
                                onChange={handleChange}
                                onAIAssist={() => handleAIAssist('gender', 'Gênero')}
                                isAILoading={aiLoadingFields.gender}
                            />
                        </div>
                        <FormField
                            name="hair"
                            label="Cabelo"
                            icon="fa-cut"
                            iconColor="text-lime-500"
                            value={formData.hair}
                            onChange={handleChange}
                            onAIAssist={() => handleAIAssist('hair', 'Cabelo')}
                            isAILoading={aiLoadingFields.hair}
                        />
                        <FormField
                            name="accessories"
                            label="Acessórios"
                            icon="fa-glasses"
                            iconColor="text-lime-500"
                            value={formData.accessories}
                            onChange={handleChange}
                            onAIAssist={() => handleAIAssist('accessories', 'Acessórios')}
                            isAILoading={aiLoadingFields.accessories}
                        />
                         <FormField
                            name="background"
                            label="Fundo"
                            icon="fa-image"
                            iconColor="text-lime-500"
                            value={formData.background}
                            onChange={handleChange}
                            onAIAssist={() => handleAIAssist('background', 'Fundo')}
                            isAILoading={aiLoadingFields.background}
                        />

                        <ImageBrandingOptions
                            onReferenceImageChange={setReferenceImage}
                            onLogoImageChange={setLogoImage}
                        />
                        <FormButtonGroup
                            onFillExample={handleFillExample}
                            isExampleLoading={exampleLoading}
                            isSubmitting={isLoading}
                            submitText="Gerar Avatar"
                            submitIcon="fa-magic-wand-sparkles"
                        />
                    </form>
                    <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0">
                        {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A criar seu avatar</div></div>}
                        {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                        {imageUrl ? (
                            <>
                                <img src={imageUrl} alt="Avatar gerado" className="max-w-full max-h-[400px] rounded-full" />
                                <div className="flex items-center space-x-2 mt-4">
                                    <button onClick={() => handleAction('save')} className="btn-secondary text-sm">Salvar</button>
                                    <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm">Partilhar</button>
                                </div>
                            </>
                        ) : ( !isLoading && !error &&
                            <div className="text-center text-gray-500 dark:text-gray-400">
                               <i className="fas fa-user-circle fa-3x mb-4"></i>
                               <p>O seu avatar aparecerá aqui.</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AvatarGeneratorPage;
