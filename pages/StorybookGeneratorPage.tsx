import React, { useState, useRef } from 'react';
import { generateStorybookPages, generateImage, generateFormExample } from '../../services/geminiService';
import HowToUse from '../../components/HowToUse';
import { StorybookPage } from '../../types';
import { ImageUpload } from '../components/ImageBrandingOptions';
import ImageBrandingOptions from '../components/ImageBrandingOptions';
import { Type } from '@google/genai';

const StorybookGeneratorPage: React.FC = () => {
    const [prompt, setPrompt] = useState('Um coelho corajoso que procura a cenoura dourada.');
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [pages, setPages] = useState<StorybookPage[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [referenceImage, setReferenceImage] = useState<ImageUpload | null>(null);

    const handleFillExample = async () => {
        setExampleLoading(true);
        const prompt = "Gere uma ideia criativa e curta para uma história infantil sobre um animal incomum que aprende uma lição valiosa.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                prompt: { type: Type.STRING, description: "Uma ideia de uma frase para uma história infantil." },
            },
        };
        try {
            const exampleData = await generateFormExample(prompt, schema);
            setPrompt(exampleData.prompt);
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
        setPages([]);
        try {
            const storyPages = await generateStorybookPages(`Gere uma história infantil baseada neste tema: "${prompt}"`);
            setPages(storyPages);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar a história.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleGenerateImage = async (index: number) => {
        const pageToUpdate = pages[index];
        if (!pageToUpdate || pageToUpdate.isGenerating) return;

        setPages(currentPages => currentPages.map((p, i) => i === index ? { ...p, isGenerating: true } : p));
        
        try {
            const imageUrl = await generateImage(pageToUpdate.image_prompt, '4:3', referenceImage ?? undefined);
            setPages(currentPages => currentPages.map((p, i) => i === index ? { ...p, imageUrl, isGenerating: false } : p));
        } catch (err) {
            console.error(`Error generating image for page ${index}:`, err);
            setPages(currentPages => currentPages.map((p, i) => i === index ? { ...p, isGenerating: false } : p));
        }
    };

    const handleAction = async (action: 'save' | 'share', imageUrl: string | undefined) => {
        if (!imageUrl) return;
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const fileName = "ilustracao_storybook.jpg";
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = fileName; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: 'image/jpeg' });
                await navigator.share({ title: 'Ilustração Gerada com Publixy', files: [file] });
            } else { alert('A partilha não é suportada neste navegador.'); }
        } catch (error) { console.error(`Erro ao ${action} a imagem:`, error); }
    };

    const tutorialSteps = [
        { icon: 'fa-lightbulb', title: 'Defina o Tema', description: 'Escreva uma ideia simples para a sua história, incluindo o personagem principal e o objetivo.' },
        { icon: 'fa-book', title: 'Gere a História', description: 'A IA irá criar o texto para 5 páginas e as descrições para as ilustrações.' },
        { icon: 'fa-image', title: 'Ilustre cada Página', description: 'Clique em "Gerar Imagem" em cada página para criar as ilustrações da sua história.' }
    ];

    return (
        <section className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Storybook com IA</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Crie histórias infantis ilustradas em minutos.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Criar sua História" />

            <div className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-emerald-500">
                <form onSubmit={handleSubmit} className="space-y-4 max-w-2xl mx-auto">
                     <div className="space-y-2">
                        <label htmlFor="prompt" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                           <i className="fas fa-lightbulb w-6 text-center text-lg mr-2 text-emerald-500"></i>
                           Sobre o que será a história?
                        </label>
                        <input type="text" id="prompt" value={prompt} onChange={e => setPrompt(e.target.value)} className="w-full form-input p-3 text-base" placeholder="Ex: Um dragão amigável com medo de voar" required />
                    </div>
                     
                    <ImageBrandingOptions 
                        onReferenceImageChange={setReferenceImage}
                        onLogoImageChange={() => {}} // No logo needed for storybook
                        hideLogo={true}
                    />
                    
                    <div className="flex flex-col sm:flex-row gap-4 !mt-8">
                        <button type="button" onClick={handleFillExample} className="w-full btn-secondary flex-1" disabled={exampleLoading || isLoading}>
                            {exampleLoading ? <span className="loading-dots">A Ajudar</span> : <><i className="fas fa-lightbulb mr-2"></i>Preencher Exemplo</>}
                        </button>
                        <button type="submit" className="w-full btn-primary flex-1 !py-3 !text-base" disabled={isLoading}>
                            {isLoading ? <span className="loading-dots">A Escrever História</span> : 'Gerar História'}
                        </button>
                    </div>
                </form>
            </div>

            <div id="storybook-results">
                {isLoading && <div className="text-center text-gray-500 dark:text-gray-400 py-10"><div className="loading-dots text-2xl">A criar a sua história...</div></div>}
                {error && <div className="text-center text-red-500 py-10"><p>Ocorreu um erro: {error}</p></div>}
                
                {pages.length > 0 && (
                    <div className="space-y-8">
                        {pages.map((page, index) => (
                            <div key={index} className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white/75 dark:bg-slate-900/50 p-6 rounded-2xl shadow-lg animate-fadeInUp" style={{ animationDelay: `${index * 150}ms` }}>
                                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[250px] space-y-4">
                                    {page.isGenerating && <div className="loading-dots text-center">A desenhar...</div>}
                                    {page.imageUrl && <img src={page.imageUrl} alt={`Ilustração para a página ${index + 1}`} className="w-full rounded-md shadow-sm" />}
                                    {!page.imageUrl && !page.isGenerating && (
                                        <button onClick={() => handleGenerateImage(index)} className="btn-secondary">
                                            <i className="fas fa-image mr-2"></i>Gerar Imagem
                                        </button>
                                    )}
                                    {page.imageUrl && !page.isGenerating && (
                                        <div className="flex items-center space-x-2">
                                            <button onClick={() => handleAction('save', page.imageUrl)} className="btn-secondary text-sm"><i className="fas fa-save mr-2"></i>Salvar</button>
                                            <button onClick={() => handleAction('share', page.imageUrl)} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm"><i className="fas fa-share-alt mr-2"></i>Partilhar</button>
                                        </div>
                                    )}
                                </div>
                                <div className="flex flex-col justify-between">
                                    <p className="text-[var(--text-primary)] leading-relaxed">{page.page_text}</p>
                                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-4 p-2 bg-gray-50 dark:bg-black/20 rounded">
                                        <b className="font-semibold">Prompt da Imagem:</b> {page.image_prompt}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

export default StorybookGeneratorPage;
