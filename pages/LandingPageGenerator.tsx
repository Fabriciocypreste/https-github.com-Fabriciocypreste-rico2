import React, { useState } from 'react';
import { generateLandingPageContent, generateFormExample } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import ImageBrandingOptions, { ImageUpload } from '../components/ImageBrandingOptions';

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
        headline: '',
        subheadline: '',
        ctaButton: '',
        problemTitle: '',
        solutionTitle: '',
        benefit1: '',
        testimonial: ''
    });
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [outputHtml, setOutputHtml] = useState('');
    const [error, setError] = useState('');
    const [referenceImage, setReferenceImage] = useState<ImageUpload | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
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
                    <div className="space-y-2">
                        <label htmlFor="businessName" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-briefcase w-6 text-center text-lg mr-2 text-teal-500"></i>Nome do Negócio / Produto</label>
                        <input type="text" id="businessName" value={formData.businessName} onChange={handleChange} className="w-full form-input p-3 text-base" placeholder="Ex: Cursos de Fotografia Online" required />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="description" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-align-left w-6 text-center text-lg mr-2 text-teal-500"></i>Breve Descrição</label>
                        <textarea id="description" value={formData.description} onChange={handleChange} rows={3} className="w-full form-textarea p-3 text-base" placeholder="Ex: Ensinamos fotógrafos amadores a tirar fotos profissionais." required></textarea>
                    </div>

                    <div className="!mt-6 space-y-4">
                        <h3 className="text-teal-600 dark:text-teal-400 font-bold border-b border-teal-500/20 pb-2">1. Cabeçalho (Hero Section)</h3>
                        <div className="space-y-2"><label htmlFor="headline" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-heading w-6 text-center text-lg mr-2 text-teal-500"></i>Título Principal (H1)</label><input type="text" id="headline" value={formData.headline} onChange={handleChange} className="w-full form-input p-3 text-base" placeholder="Título que agarra a atenção" /></div>
                        <div className="space-y-2"><label htmlFor="subheadline" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-paragraph w-6 text-center text-lg mr-2 text-teal-500"></i>Subtítulo</label><textarea id="subheadline" value={formData.subheadline} onChange={handleChange} rows={2} className="w-full form-textarea p-3 text-base" placeholder="Texto de apoio que complementa o título"></textarea></div>
                        <div className="space-y-2"><label htmlFor="ctaButton" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-mouse-pointer w-6 text-center text-lg mr-2 text-teal-500"></i>Texto do Botão (CTA)</label><input type="text" id="ctaButton" value={formData.ctaButton} onChange={handleChange} className="w-full form-input p-3 text-base" placeholder="Ex: Quero saber mais!" /></div>
                    </div>

                     <div className="!mt-6 space-y-4">
                         <h3 className="text-teal-600 dark:text-teal-400 font-bold border-b border-teal-500/20 pb-2">2. Problema & Solução</h3>
                         <div className="space-y-2"><label htmlFor="problemTitle" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-exclamation-circle w-6 text-center text-lg mr-2 text-teal-500"></i>Título da Secção do Problema</label><input type="text" id="problemTitle" value={formData.problemTitle} onChange={handleChange} className="w-full form-input p-3 text-base" placeholder="Ex: As suas fotos não têm impacto?" /></div>
                         <div className="space-y-2"><label htmlFor="solutionTitle" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-check-circle w-6 text-center text-lg mr-2 text-teal-500"></i>Título da Secção da Solução</label><input type="text" id="solutionTitle" value={formData.solutionTitle} onChange={handleChange} className="w-full form-input p-3 text-base" placeholder="Ex: Transforme as suas fotos com o nosso método" /></div>
                         <div className="space-y-2"><label htmlFor="benefit1" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-star w-6 text-center text-lg mr-2 text-teal-500"></i>Benefício Principal</label><input type="text" id="benefit1" value={formData.benefit1} onChange={handleChange} className="w-full form-input p-3 text-base" placeholder="Ex: Aulas práticas e diretas ao ponto" /></div>
                     </div>

                     <div className="!mt-6 space-y-4">
                        <h3 className="text-teal-600 dark:text-teal-400 font-bold border-b border-teal-500/20 pb-2">3. Prova Social</h3>
                        <div className="space-y-2"><label htmlFor="testimonial" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-comment-dots w-6 text-center text-lg mr-2 text-teal-500"></i>Depoimento de Cliente</label><textarea id="testimonial" value={formData.testimonial} onChange={handleChange} rows={2} className="w-full form-textarea p-3 text-base" placeholder="Ex: 'Este curso mudou a minha forma de fotografar!'"></textarea></div>
                     </div>

                    <ImageBrandingOptions
                        onReferenceImageChange={setReferenceImage}
                        onLogoImageChange={() => {}}
                        hideLogo={true}
                    />

                    <div className="flex flex-col sm:flex-row gap-4 !mt-8">
                        <button type="button" onClick={handleFillExample} className="w-full btn-secondary flex-1" disabled={exampleLoading || isLoading}>
                            {exampleLoading ? <span className="loading-dots">A Ajudar</span> : <><i className="fas fa-lightbulb mr-2"></i>Preencher Exemplo</>}
                        </button>
                        <button type="submit" className="w-full btn-primary flex-1" disabled={isLoading}>
                            {isLoading ? <span className="loading-dots">A Gerar</span> : <><i className="fas fa-bolt mr-2"></i>Gerar Landing Page</>}
                        </button>
                    </div>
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