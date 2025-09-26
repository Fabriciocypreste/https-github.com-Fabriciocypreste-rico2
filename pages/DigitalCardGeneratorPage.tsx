import React, { useState } from 'react';
import { generateImage, generateFormExample, generateTextSuggestion } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import ImageBrandingOptions, { ImageUpload } from '../components/ImageBrandingOptions';
import FormField from '../components/FormField';
import FormButtonGroup from '../components/FormButtonGroup';

const DigitalCardGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        name: 'Carlos Silva',
        title: 'CEO & Founder',
        company: 'InovaTech',
        style: 'Tecnológico e escuro, com gradientes de azul',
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
            const contextPrompt = `para um cartão de visita digital para ${formData.name}, ${formData.title} da empresa ${formData.company}`;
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
        const prompt = "Gere um exemplo criativo para um cartão de visita digital de um personal trainer.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                name: { type: Type.STRING },
                title: { type: Type.STRING },
                company: { type: Type.STRING },
                style: { type: Type.STRING },
            },
            required: ["name", "title", "company", "style"]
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
            const prompt = `Crie o design de um cartão de visita digital (formato story 9:16). Foto da pessoa em destaque. Nome: "${formData.name}". Cargo: ${formData.title}. Empresa: ${formData.company}. Links para redes sociais (ícones de Instagram, LinkedIn, WhatsApp). Um QR code visível para contacto. O design deve ser moderno, interativo e com estilo ${formData.style}.`;
            const url = await generateImage(prompt, '9:16', referenceImage ?? undefined, logoImage ?? undefined, null);
            setImageUrl(url);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar o cartão digital.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAction = async (action: 'save' | 'share') => {
        if (!imageUrl) return;
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const fileName = "cartao_digital_publixy.jpg";
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = fileName; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: 'image/jpeg' });
                await navigator.share({ title: 'Cartão Digital Gerado com Publixy', files: [file] });
            } else { alert('A partilha não é suportada neste navegador.'); }
        } catch (error) { console.error(`Erro ao ${action} a imagem:`, error); }
    };

    const tutorialSteps = [
        { icon: 'fa-user-circle', title: 'Insira seus Dados', description: 'Preencha seu nome, cargo e empresa. A IA adicionará uma foto de perfil.' },
        { icon: 'fa-palette', title: 'Defina o Estilo', description: 'Descreva o estilo visual para o seu cartão digital interativo.' },
        { icon: 'fa-download', title: 'Gere e Partilhe', description: 'Clique para gerar e baixe a imagem do seu novo cartão digital.' }
    ];

    return (
        <section className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Cartão Digital</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Crie cartões de visita digitais e interativos com IA.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Criar um Cartão Digital" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-teal-500 space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                         <FormField
                            name="name"
                            label="Nome"
                            icon="fa-user"
                            iconColor="text-teal-500"
                            value={formData.name}
                            onChange={handleChange}
                            onAIAssist={() => handleAIAssist('name', 'Nome')}
                            isAILoading={aiLoadingFields.name}
                        />
                        <FormField
                            name="title"
                            label="Cargo"
                            icon="fa-briefcase"
                            iconColor="text-teal-500"
                            value={formData.title}
                            onChange={handleChange}
                            onAIAssist={() => handleAIAssist('title', 'Cargo')}
                            isAILoading={aiLoadingFields.title}
                        />
                    </div>
                    <FormField
                        name="company"
                        label="Empresa"
                        icon="fa-building"
                        iconColor="text-teal-500"
                        value={formData.company}
                        onChange={handleChange}
                        onAIAssist={() => handleAIAssist('company', 'Empresa')}
                        isAILoading={aiLoadingFields.company}
                    />
                     <FormField
                        name="style"
                        label="Estilo Visual"
                        icon="fa-palette"
                        iconColor="text-teal-500"
                        value={formData.style}
                        onChange={handleChange}
                        onAIAssist={() => handleAIAssist('style', 'Estilo Visual')}
                        isAILoading={aiLoadingFields.style}
                    />
                    <p className="text-xs text-[var(--text-secondary)] !mt-4 p-3 bg-gray-100 dark:bg-black/20 rounded-md border border-gray-200 dark:border-slate-700">A IA irá adicionar uma foto de perfil, ícones de redes sociais e um QR code automaticamente ao design.</p>
                    
                    <ImageBrandingOptions
                        onReferenceImageChange={setReferenceImage}
                        onLogoImageChange={setLogoImage}
                    />

                    <FormButtonGroup
                        onFillExample={handleFillExample}
                        isExampleLoading={exampleLoading}
                        isSubmitting={isLoading}
                        submitText="Gerar Cartão"
                        submitIcon="fa-magic-wand-sparkles"
                    />
                </form>
                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0">
                    {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A criar design</div></div>}
                    {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                    {imageUrl ? (
                        <>
                            <img src={imageUrl} alt="Cartão digital gerado" className="max-w-full max-h-[500px] rounded-lg shadow-md" />
                            <div className="flex items-center space-x-2 mt-4">
                                <button onClick={() => handleAction('save')} className="btn-secondary text-sm">Salvar</button>
                                <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm">Partilhar</button>
                            </div>
                        </>
                    ) : ( !isLoading && !error &&
                        <div className="text-center text-gray-500 dark:text-gray-400">
                           <i className="fas fa-mobile-alt fa-3x mb-4"></i>
                           <p>O seu cartão digital aparecerá aqui.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default DigitalCardGeneratorPage;