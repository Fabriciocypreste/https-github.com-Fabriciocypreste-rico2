import React, { useState } from 'react';
import { generateLandingPageContent, generateFormExample, generateTextSuggestion } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import ImageBrandingOptions, { ImageUpload } from '../components/ImageBrandingOptions';
import FormField from '../components/FormField';
import FormButtonGroup from '../components/FormButtonGroup';

type FormFields = {
    businessName: string;
    description: string;
    headline: string;
    subheadline: string;
    ctaButton: string;
    problemTitle: string;
    solutionTitle: string;
    benefit1: string;
    testimonial: string;
};

const LandingPageGenerator: React.FC = () => {
    const [formData, setFormData] = useState<FormFields>({
        businessName: 'Cursos de Fotografia Online',
        description: 'Ensinamos fotógrafos amadores a tirar fotos profissionais.',
        headline: 'Capture o Mundo Como um Profissional',
        subheadline: 'Aprenda as técnicas e segredos para transformar suas fotos com nossos cursos práticos e diretos.',
        ctaButton: 'Quero Fotografar Melhor',
        problemTitle: 'Suas fotos não têm o impacto que você gostaria?',
        solutionTitle: 'Nós temos a solução para você.',
        benefit1: 'Aulas 100% práticas e com feedback individual.',
        testimonial: "'Este curso mudou completamente minha forma de ver a fotografia. Recomendo!' - Joana S."
    });
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [outputHtml, setOutputHtml] = useState('');
    const [error, setError] = useState('');
    const [referenceImage, setReferenceImage] = useState<ImageUpload | null>(null);
    const [aiLoadingFields, setAiLoadingFields] = useState<Partial<Record<keyof FormFields, boolean>>>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name as keyof FormFields]: e.target.value });
    };

    const handleAIAssist = async (fieldName: keyof FormFields, fieldLabel: string) => {
        setAiLoadingFields(prev => ({ ...prev, [fieldName]: true }));
        try {
            const contextPrompt = `para uma landing page sobre "${formData.businessName}: ${formData.description}"`;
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
        const prompt = "Gere dados de exemplo para uma landing page de um aplicativo de meditação.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                businessName: { type: Type.STRING },
                description: { type: Type.STRING },
                headline: { type: Type.STRING },
                subheadline: { type: Type.STRING },
                ctaButton: { type: Type.STRING },
                problemTitle: { type: Type.STRING },
                solutionTitle: { type: Type.STRING },
                benefit1: { type: Type.STRING },
                testimonial: { type: Type.STRING },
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

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');
        setOutputHtml('');
        try {
            const content = await generateLandingPageContent(formData, referenceImage ?? undefined);
            setOutputHtml(content);
        } catch (err: any) {
            setError(err.message || 'Falha ao gerar a landing page.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleSave = () => {
        if (!outputHtml) return;
        const blob = new Blob([outputHtml], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'landing-page.html';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const handleShare = async () => {
        if (!outputHtml || !navigator.share) {
            alert('Conteúdo não encontrado ou navegador não suporta partilha.');
            return;
        }
        try {
            await navigator.share({
                title: 'Landing Page Gerada com Publixy',
                text: outputHtml,
            });
        } catch (error) {
            console.error('Erro ao partilhar:', error);
        }
    };

    const tutorialSteps = [
        { icon: 'fa-pencil-alt', title: 'Forneça os Detalhes', description: 'Preencha as informações sobre seu negócio, produto e público.' },
        { icon: 'fa-magic-wand-sparkles', title: 'Use a Assistência IA', description: 'Clique na varinha mágica para gerar sugestões de texto para cada campo.' },
        { icon: 'fa-download', title: 'Gere e Salve', description: "Clique em 'Gerar Landing Page', visualize o resultado e salve o código HTML." }
    ];

    return (
        <section id="landing-page-page" className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Landing Pages</h2>
                <p className="mt-4 text-[var(--text-secondary)] max-w-2xl mx-auto">Crie páginas de alta conversão em segundos com o nosso assistente de IA.</p>
            </div>
            
            <HowToUse steps={tutorialSteps} title="Como Criar Landing Pages" />
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
                <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-teal-500 space-y-6">
                    <FormField name="businessName" label="Nome do Negócio / Produto" icon="fa-briefcase" iconColor="text-teal-500" value={formData.businessName} onChange={handleChange} onAIAssist={() => handleAIAssist('businessName', 'Nome do Negócio')} isAILoading={aiLoadingFields.businessName} />
                    <FormField name="description" label="Breve Descrição" icon="fa-align-left" iconColor="text-teal-500" type="textarea" rows={3} value={formData.description} onChange={handleChange} onAIAssist={() => handleAIAssist('description', 'Descrição')} isAILoading={aiLoadingFields.description} />

                    <div className="!mt-6 space-y-4">
                        <h3 className="text-teal-600 dark:text-teal-400 font-bold border-b border-teal-500/20 pb-2">1. Cabeçalho (Hero Section)</h3>
                        <FormField name="headline" label="Título Principal (H1)" icon="fa-heading" iconColor="text-teal-500" value={formData.headline} onChange={handleChange} onAIAssist={() => handleAIAssist('headline', 'Título Principal')} isAILoading={aiLoadingFields.headline} />
                        <FormField name="subheadline" label="Subtítulo" icon="fa-paragraph" iconColor="text-teal-500" type="textarea" rows={2} value={formData.subheadline} onChange={handleChange} onAIAssist={() => handleAIAssist('subheadline', 'Subtítulo')} isAILoading={aiLoadingFields.subheadline} />
                        <FormField name="ctaButton" label="Texto do Botão (CTA)" icon="fa-mouse-pointer" iconColor="text-teal-500" value={formData.ctaButton} onChange={handleChange} onAIAssist={() => handleAIAssist('ctaButton', 'Texto do Botão')} isAILoading={aiLoadingFields.ctaButton} />
                    </div>

                     <div className="!mt-6 space-y-4">
                         <h3 className="text-teal-600 dark:text-teal-400 font-bold border-b border-teal-500/20 pb-2">2. Problema & Solução</h3>
                         <FormField name="problemTitle" label="Título da Secção do Problema" icon="fa-exclamation-circle" iconColor="text-teal-500" value={formData.problemTitle} onChange={handleChange} onAIAssist={() => handleAIAssist('problemTitle', 'Título do Problema')} isAILoading={aiLoadingFields.problemTitle} />
                         <FormField name="solutionTitle" label="Título da Secção da Solução" icon="fa-check-circle" iconColor="text-teal-500" value={formData.solutionTitle} onChange={handleChange} onAIAssist={() => handleAIAssist('solutionTitle', 'Título da Solução')} isAILoading={aiLoadingFields.solutionTitle} />
                         <FormField name="benefit1" label="Benefício Principal" icon="fa-star" iconColor="text-teal-500" value={formData.benefit1} onChange={handleChange} onAIAssist={() => handleAIAssist('benefit1', 'Benefício Principal')} isAILoading={aiLoadingFields.benefit1} />
                     </div>

                     <div className="!mt-6 space-y-4">
                        <h3 className="text-teal-600 dark:text-teal-400 font-bold border-b border-teal-500/20 pb-2">3. Prova Social</h3>
                        <FormField name="testimonial" label="Depoimento de Cliente" icon="fa-comment-dots" iconColor="text-teal-500" type="textarea" rows={2} value={formData.testimonial} onChange={handleChange} onAIAssist={() => handleAIAssist('testimonial', 'Depoimento de Cliente')} isAILoading={aiLoadingFields.testimonial} />
                     </div>

                    <ImageBrandingOptions
                        onReferenceImageChange={setReferenceImage}
                        onLogoImageChange={() => {}}
                        hideLogo={true}
                    />

                    <FormButtonGroup onFillExample={handleFillExample} isExampleLoading={exampleLoading} isSubmitting={isLoading} submitText="Gerar Landing Page" submitIcon="fa-bolt" />
                </form>
                <div id="lp-output" className="bg-white dark:bg-slate-900 border border-gray-200 dark:border-slate-800 rounded-lg lg:max-h-[120vh] overflow-y-auto shadow-md">
                    {isLoading && <div className="text-center text-gray-500 dark:text-gray-400 py-16"><div className="loading-dots text-2xl">A gerar página</div></div>}
                    {error && <div className="text-center text-red-500 py-16"><p>Erro: {error}</p></div>}
                    {outputHtml ? (
                        <div>
                             <div dangerouslySetInnerHTML={{ __html: outputHtml }} />
                             <div className="sticky bottom-0 left-0 right-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm p-2 flex justify-center items-center space-x-2 border-t border-gray-200 dark:border-slate-700">
                                <button onClick={handleSave} className="btn-secondary text-sm flex items-center"><i className="fas fa-save mr-2"></i>Salvar HTML</button>
                                <button onClick={handleShare} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm flex items-center"><i className="fas fa-share-alt mr-2"></i>Partilhar Código</button>
                            </div>
                        </div>
                    ) : (
                        !isLoading && !error && (
                            <div className="text-center text-gray-500 dark:text-gray-400 py-16">
                                <i className="fas fa-file-invoice fa-3x mb-4"></i>
                                <p>A sua landing page gerada aparecerá aqui.</p>
                            </div>
                        )
                    )}
                </div>
            </div>
        </section>
    );
};

export default LandingPageGenerator;