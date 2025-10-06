import React, { useState, useRef, useEffect } from 'react';
import { generateImage, generateFormExample, generateTextSuggestion } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { ImageUpload } from '../types';
import ImageBrandingOptions from '../components/ImageBrandingOptions';
import { Type } from '@google/genai';
import FormField from '../components/FormField';
import FormButtonGroup from '../components/FormButtonGroup';
import { Page } from '../types';

interface CoverPhotoGeneratorPageProps {
    onNavigate: (page: string) => void;
}

const CoverPhotoGeneratorPage: React.FC<CoverPhotoGeneratorPageProps> = ({ onNavigate }) => {
    const [formData, setFormData] = useState({
        platform: 'Facebook',
        theme: 'Canal sobre tecnologia e inovação',
        mainText1: 'Tecnologia Descomplicada',
        mainText2: '',
        mainText3: '',
        mainText4: '',
        style: 'Moderno e futurista, com cores néon',
    });
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [referenceImages, setReferenceImages] = useState<ImageUpload[]>([]);
    const [logoImage, setLogoImage] = useState<ImageUpload | null>(null);
    const [aiLoadingFields, setAiLoadingFields] = useState<Partial<Record<keyof typeof formData, boolean>>>({});
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [aspectRatio, setAspectRatio] = useState<'1:1' | '16:9' | '9:16' | '4:3' | '3:4'>('16:9');

    useEffect(() => {
        setAspectRatio(formData.platform === 'YouTube' || formData.platform === 'Facebook' ? '16:9' : '1:1');
    }, [formData.platform]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = e.target.files;
        if (files) {
            const promises = Array.from(files).map((file: File) => {
                return new Promise<ImageUpload>((resolve) => {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                        const result = event.target?.result as string;
                        resolve({
                            base64: result.split(',')[1],
                            mimeType: file.type,
                        });
                    };
                    reader.readAsDataURL(file);
                });
            });
    
            Promise.all(promises).then(images => {
                setReferenceImages(prev => [...prev, ...images]);
            });
        }
    };
    
    const removeReferenceImage = (index: number) => {
        setReferenceImages(prev => prev.filter((_, i) => i !== index));
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleAIAssist = async (fieldName: keyof typeof formData, fieldLabel: string) => {
        setAiLoadingFields(prev => ({ ...prev, [fieldName]: true }));
        try {
            const contextPrompt = `para uma capa de ${formData.platform} com o tema "${formData.theme}"`;
            const suggestionPrompt = `Gere um exemplo criativo e conciso para o campo de formulário "${fieldLabel}". O contexto é: ${contextPrompt}. A resposta deve ser apenas o texto para o campo, sem aspas.`;
            const suggestion = await generateTextSuggestion(suggestionPrompt, referenceImages[0], logoImage ?? undefined);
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
        const prompt = "Gere um exemplo criativo para uma capa de Facebook de uma padaria artesanal, incluindo um texto principal e um texto secundário opcional.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                theme: { type: Type.STRING },
                mainText1: { type: Type.STRING, description: "O texto principal mais importante." },
                mainText2: { type: Type.STRING, description: "Um segundo texto de apoio, opcional." },
                style: { type: Type.STRING },
            },
        };
        try {
            const exampleData = await generateFormExample(prompt, schema, referenceImages[0], undefined, logoImage ?? undefined);
            setFormData(prev => ({
                ...prev,
                theme: exampleData.theme || prev.theme,
                mainText1: exampleData.mainText1 || '',
                mainText2: exampleData.mainText2 || '',
                mainText3: '',
                mainText4: '',
                style: exampleData.style || prev.style,
                platform: 'Facebook'
            }));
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

        try {
            const schema = {
                type: Type.OBJECT,
                properties: {
                    html_body_content: { type: Type.STRING, description: 'The HTML content for the body, a single div with relative position and fixed size (851x315px), containing absolutely positioned, contenteditable text divs.' },
                    background_image_prompt: { type: Type.STRING, description: 'A detailed prompt for an AI to generate the background image.' },
                },
            };

            const textElements = [formData.mainText1, formData.mainText2, formData.mainText3, formData.mainText4]
                .filter(text => text && text.trim() !== '')
                .map((text, index) => `- Texto ${index + 1}: "${text}"`)
                .join('\n');

            const generationPrompt = `Aja como um designer e desenvolvedor front-end. Crie o conteúdo para uma capa de Facebook (tamanho 851x315 pixels).
            Tema: "${formData.theme}"
            Estilo: "${formData.style}"
            Textos a incluir:
            ${textElements}

            Gere uma resposta JSON com duas chaves: 'html_body_content' e 'background_image_prompt'.

            Para 'html_body_content', crie um único 'div' container com 'position: relative; width: 851px; height: 315px; overflow: hidden; background-size: cover; background-position: center; background-image: url(BACKGROUND_IMAGE_PLACEHOLDER);'.
            Dentro deste container, posicione os textos fornecidos como elementos 'div' com 'position: absolute' e o atributo 'contenteditable="true"'. Atribua estilos inline para 'top', 'left', 'font-size', 'font-family', 'color', e 'text-shadow' para garantir legibilidade e um bom design.

            Para 'background_image_prompt', crie um prompt detalhado para uma IA gerar a imagem de fundo com base no tema e estilo fornecidos.`;

            const response = await generateFormExample(generationPrompt, schema, referenceImages[0], formData.mainText1, logoImage ?? undefined);

            const imageUrl = await generateImage(response.background_image_prompt, '16:9', referenceImages, logoImage ?? undefined, null);

            let htmlBody = response.html_body_content.replace('BACKGROUND_IMAGE_PLACEHOLDER', imageUrl);

            const fullHtml = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Capa Editável</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=Poppins:wght@400;600;700&family=Montserrat:wght@400;700&family=Playfair+Display:wght@400;700&display=swap" rel="stylesheet">
    <style> body { margin: 0; font-family: 'Inter', sans-serif; } </style>
</head>
<body>
    ${htmlBody}
</body>
</html>`;
            
            sessionStorage.setItem('editorInitialHtml', fullHtml);
            sessionStorage.setItem('editorSaveType', 'facebook_cover');
            sessionStorage.setItem('editorProjectName', formData.mainText1 || 'Nova Capa de Facebook');

            onNavigate(Page.Editor);

        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar a capa.');
        } finally {
            setIsLoading(false);
        }
    };

    const tutorialSteps = [
        { icon: 'fa-check-square', title: 'Selecione a Plataforma', description: 'Escolha se a capa é para o Facebook ou YouTube.' },
        { icon: 'fa-pencil-alt', title: 'Descreva sua Capa', description: 'Defina o tema, os textos principais e o estilo visual desejado.' },
        { icon: 'fa-edit', title: 'Gere e Edite', description: 'Clique para gerar e depois ajuste os textos e elementos no nosso editor visual.' }
    ];

    return (
        <section id="cover-photo-generator-page" className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Capas (Facebook/YouTube)</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Desenvolva capas profissionais para as suas redes sociais.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Criar sua Capa" />

            <div className="max-w-4xl mx-auto">
                <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-indigo-500 space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <FormField
                            name="platform"
                            label="Plataforma"
                            icon="fa-check-square"
                            iconColor="text-indigo-500"
                            type="select"
                            value={formData.platform}
                            onChange={handleChange}
                            options={['YouTube', 'Facebook']}
                        />
                        <div>
                            <label className="flex items-center text-sm font-semibold text-[var(--text-secondary)] group mb-1">
                                <i className={`fas fa-crop-alt w-6 text-center text-lg mr-2 text-indigo-500`}></i>
                                Proporção (Aspect Ratio)
                            </label>
                            <input
                                type="text"
                                className="w-full form-input p-3 text-base bg-gray-100 dark:bg-slate-800"
                                value={aspectRatio}
                                readOnly
                                disabled
                            />
                        </div>
                    </div>
                    <FormField
                        name="theme"
                        label="Tema / Assunto"
                        icon="fa-lightbulb"
                        iconColor="text-indigo-500"
                        value={formData.theme}
                        onChange={handleChange}
                        onAIAssist={() => handleAIAssist('theme', 'Tema / Assunto')}
                        isAILoading={aiLoadingFields.theme}
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <FormField
                            name="mainText1"
                            label="Texto Principal 1"
                            icon="fa-heading"
                            iconColor="text-indigo-500"
                            value={formData.mainText1}
                            onChange={handleChange}
                            onAIAssist={() => handleAIAssist('mainText1', 'Texto Principal 1')}
                            isAILoading={aiLoadingFields.mainText1}
                        />
                         <FormField
                            name="mainText2"
                            label="Texto 2 (Opcional)"
                            icon="fa-heading"
                            iconColor="text-indigo-500"
                            value={formData.mainText2}
                            onChange={handleChange}
                            onAIAssist={() => handleAIAssist('mainText2', 'Texto 2')}
                            isAILoading={aiLoadingFields.mainText2}
                        />
                         <FormField
                            name="mainText3"
                            label="Texto 3 (Opcional)"
                            icon="fa-heading"
                            iconColor="text-indigo-500"
                            value={formData.mainText3}
                            onChange={handleChange}
                            onAIAssist={() => handleAIAssist('mainText3', 'Texto 3')}
                            isAILoading={aiLoadingFields.mainText3}
                        />
                         <FormField
                            name="mainText4"
                            label="Texto 4 (Opcional)"
                            icon="fa-heading"
                            iconColor="text-indigo-500"
                            value={formData.mainText4}
                            onChange={handleChange}
                            onAIAssist={() => handleAIAssist('mainText4', 'Texto 4')}
                            isAILoading={aiLoadingFields.mainText4}
                        />
                    </div>
                    <FormField
                        name="style"
                        label="Estilo Visual"
                        icon="fa-palette"
                        iconColor="text-indigo-500"
                        value={formData.style}
                        onChange={handleChange}
                        onAIAssist={() => handleAIAssist('style', 'Estilo Visual')}
                        isAILoading={aiLoadingFields.style}
                    />
                    
                    <div className="p-4 bg-gray-50 dark:bg-black/20 rounded-lg border border-dashed border-gray-300 dark:border-slate-700">
                        <label className="block text-sm font-medium text-[var(--text-secondary)] mb-2">Imagens de Referência (Opcional)</label>
                        <div className="flex flex-wrap gap-4">
                            {referenceImages.map((image, index) => (
                                <div key={index} className="relative group w-24 h-24">
                                    <img src={`data:${image.mimeType};base64,${image.base64}`} alt={`Referência ${index + 1}`} className="w-full h-full object-cover rounded-md" />
                                    <button type="button" onClick={() => removeReferenceImage(index)} className="absolute top-1 right-1 bg-black/50 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity" title="Remover imagem">&times;</button>
                                </div>
                            ))}
                            <button type="button" className="w-24 h-24 border-2 border-dashed border-gray-300 dark:border-slate-700 rounded-md cursor-pointer hover:bg-gray-100 dark:hover:bg-black/30 flex flex-col items-center justify-center" onClick={() => fileInputRef.current?.click()}>
                                <i className="fas fa-plus text-2xl text-gray-400 dark:text-gray-500"></i>
                                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">Adicionar</p>
                            </button>
                        </div>
                        <input type="file" ref={fileInputRef} accept="image/*" onChange={handleFileChange} className="hidden" multiple />
                    </div>

                    <ImageBrandingOptions
                        onReferenceImageChange={() => {}}
                        onLogoImageChange={setLogoImage}
                        hideReferenceImage={true}
                    />

                    <FormButtonGroup
                        onFillExample={handleFillExample}
                        isExampleLoading={exampleLoading}
                        isSubmitting={isLoading}
                        submitText="Gerar e Editar Capa"
                        submitIcon="fa-edit"
                    />
                     {error && <p className="text-red-500 text-sm text-center mt-4">{error}</p>}
                </form>
            </div>
        </section>
    );
};

export default CoverPhotoGeneratorPage;
