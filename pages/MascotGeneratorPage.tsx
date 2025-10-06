import React, { useState } from 'react';
import { generateImage, generateFormExample, generateTextSuggestion } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { ImageUpload } from '../types';
import ImageBrandingOptions from '../components/ImageBrandingOptions';
import { Type } from '@google/genai';
import FormField from '../components/FormField';
import FormButtonGroup from '../components/FormButtonGroup';

const MascotGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        animal: 'um dragão amigável',
        style: 'Cartoon 3D',
        colors: 'azul e laranja',
        accessories: 'usando óculos de sol',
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
            const contextPrompt = `para um mascote de ${formData.animal} no estilo ${formData.style}`;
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
        const prompt = "Gere um exemplo criativo para um mascote de uma equipe de e-sports, que seja um 'tigre cibernético'.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                animal: { type: Type.STRING },
                colors: { type: Type.STRING },
                accessories: { type: Type.STRING },
            },
        };
        try {
            const exampleData = await generateFormExample(prompt, schema, referenceImage ?? undefined, undefined, logoImage ?? undefined);
            setFormData(prev => ({...prev, ...exampleData}));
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
            const prompt = `Crie um mascote no estilo ${formData.style}. O mascote é um(a) ${formData.animal} com as cores ${formData.colors} e ${formData.accessories}. O fundo deve ser simples e branco para fácil recorte. Estilo de desenho animado, vetorial, amigável.`;
            const url = await generateImage(prompt, '1:1', referenceImage ? [referenceImage] : undefined, logoImage ?? undefined, null);
            setImageUrl(url);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar o mascote.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAction = async (action: 'save' | 'share') => {
        if (!imageUrl) return;
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const fileName = "mascote_gerado_publixy.jpg";
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = fileName; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: 'image/jpeg' });
                await navigator.share({ title: 'Mascote Gerado com Publixy', files: [file] });
            } else { alert('A partilha não é suportada neste navegador.'); }
        } catch (error) { console.error(`Erro ao ${action} a imagem:`, error); }
    };

    const tutorialSteps = [
        { icon: 'fa-dragon', title: 'Descreva o Personagem', description: 'Defina o animal, estilo, cores e acessórios do seu mascote.' },
        { icon: 'fa-magic-wand-sparkles', title: 'Dê Vida a Ele', description: 'Clique em "Gerar Mascote" e deixe a IA criar seu personagem exclusivo.' },
        { icon: 'fa-download', title: 'Use Onde Quiser', description: 'Baixe a imagem do seu novo mascote com fundo branco, pronto para usar.' }
    ];

    return (
        <section id="mascot-generator-page" className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Mascote com IA</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Crie um mascote único para a sua marca ou projeto.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Criar seu Mascote" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-orange-500 space-y-6">
                    <FormField
                        name="animal"
                        label="Animal / Criatura"
                        icon="fa-dragon"
                        iconColor="text-orange-500"
                        value={formData.animal}
                        onChange={handleChange}
                        onAIAssist={() => handleAIAssist('animal', 'Animal / Criatura')}
                        isAILoading={aiLoadingFields.animal}
                    />
                    <FormField
                        name="style"
                        label="Estilo Visual"
                        icon="fa-palette"
                        iconColor="text-orange-500"
                        type="select"
                        value={formData.style}
                        onChange={handleChange}
                        options={['Cartoon 3D', 'Vetor Minimalista', 'Desenho Animado Clássico', 'Aquarela']}
                    />
                    <FormField
                        name="colors"
                        label="Cores Principais"
                        icon="fa-swatchbook"
                        iconColor="text-orange-500"
                        value={formData.colors}
                        onChange={handleChange}
                        onAIAssist={() => handleAIAssist('colors', 'Cores Principais')}
                        isAILoading={aiLoadingFields.colors}
                    />
                    <FormField
                        name="accessories"
                        label="Acessórios / Roupas"
                        icon="fa-user-secret"
                        iconColor="text-orange-500"
                        value={formData.accessories}
                        onChange={handleChange}
                        onAIAssist={() => handleAIAssist('accessories', 'Acessórios / Roupas')}
                        isAILoading={aiLoadingFields.accessories}
                    />
                    
                    <ImageBrandingOptions
                        onReferenceImageChange={setReferenceImage}
                        onLogoImageChange={setLogoImage}
                    />

                    <FormButtonGroup
                        onFillExample={handleFillExample}
                        isExampleLoading={exampleLoading}
                        isSubmitting={isLoading}
                        submitText="Gerar Mascote"
                        submitIcon="fa-magic-wand-sparkles"
                    />
                </form>
                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0">
                    {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A dar vida ao seu mascote</div></div>}
                    {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                    {imageUrl ? (
                        <>
                            <img src={imageUrl} alt="Mascote gerado" className="max-w-full max-h-[400px] rounded-lg" />
                            <div className="flex items-center space-x-2 mt-4">
                                <button onClick={() => handleAction('save')} className="btn-secondary text-sm">Salvar</button>
                                <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm">Partilhar</button>
                            </div>
                        </>
                    ) : ( !isLoading && !error &&
                        <div className="text-center text-gray-500 dark:text-gray-400">
                            <i className="fas fa-paw fa-3x mb-4"></i>
                            <p>O seu mascote aparecerá aqui.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default MascotGeneratorPage;
