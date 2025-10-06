import React, { useState } from 'react';
import { generateEmailSignatureHtml, generateFormExample, findLogoUrl } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import AIAssistButton from '../components/AIAssistButton';

const EmailSignatureGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        name: 'Ana Costa',
        title: 'Gerente de Marketing',
        company: 'Publixy AI',
        phone: '+55 (11) 98765-4321',
        email: 'ana.costa@publixy.ai',
        website: 'www.publixy.ai',
        address: 'Av. Paulista, 1234, São Paulo, SP',
        linkedin: 'https://linkedin.com/in/anacosta',
        instagram: 'https://instagram.com/publixy',
        logoUrl: 'https://rmjconcept.com/logotipo.png',
        primaryColor: '#8b5cf6',
    });
    const [errors, setErrors] = useState<Partial<Record<keyof typeof formData, string>>>({});
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [htmlResult, setHtmlResult] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [aiLoadingFields, setAiLoadingFields] = useState<Partial<Record<keyof typeof formData, boolean>>>({});

    const handleAIAssist = async (fieldName: keyof typeof formData) => {
        if (fieldName === 'logoUrl' && !formData.company) {
            alert("Por favor, preencha o nome da empresa primeiro.");
            return;
        }
        setAiLoadingFields(prev => ({ ...prev, [fieldName]: true }));
        try {
            if (fieldName === 'logoUrl') {
                const url = await findLogoUrl(formData.company);
                setFormData(prev => ({ ...prev, logoUrl: url }));
            }
        } catch (err: any) {
            setError(err.message || 'Falha ao gerar sugestão.');
        } finally {
            setAiLoadingFields(prev => ({ ...prev, [fieldName]: false }));
        }
    };
    
    const validateField = (name: keyof typeof formData, value: string): string => {
        if ((name === 'name' || name === 'email') && !value.trim()) {
            return 'Este campo é obrigatório.';
        }
        if (name === 'email' && value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
            return 'Formato de e-mail inválido.';
        }
        const urlFields: (keyof typeof formData)[] = ['website', 'linkedin', 'instagram', 'logoUrl'];
        if (urlFields.includes(name) && value.trim() && !/^(https?:\/\/)?([\w-]+\.)+[\w-]+(\/[\w-./?%&=]*)?$/.test(value)) {
            return 'Formato de URL inválido.';
        }
        return '';
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target as { name: keyof typeof formData; value: string };
        setFormData({ ...formData, [name]: value });
        if (errors[name]) {
            setErrors(prev => ({ ...prev, [name]: undefined }));
        }
    };
    
    const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
        const { name, value } = e.target as { name: keyof typeof formData; value: string };
        const error = validateField(name, value);
        setErrors(prev => ({ ...prev, [name]: error || undefined }));
    };

    const handleFillExample = async () => {
        setExampleLoading(true);
        setErrors({});
        const prompt = "Gere dados de exemplo para uma assinatura de e-mail de um 'CEO' numa empresa de tecnologia chamada 'Future Systems'.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                name: { type: Type.STRING },
                title: { type: Type.STRING },
                company: { type: Type.STRING },
                phone: { type: Type.STRING },
                email: { type: Type.STRING },
                website: { type: Type.STRING },
                address: { type: Type.STRING },
                linkedin: { type: Type.STRING },
                instagram: { type: Type.STRING },
                logoUrl: { type: Type.STRING },
                primaryColor: { type: Type.STRING, description: "Uma cor em hexadecimal." },
            },
        };
        try {
            const exampleData = await generateFormExample(prompt, schema, undefined, formData.company);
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
        
        const newErrors: Partial<Record<keyof typeof formData, string>> = {};
        const formIsValid = (Object.keys(formData) as Array<keyof typeof formData>).every(key => {
            const error = validateField(key, formData[key]);
            if (error) {
                newErrors[key] = error;
            }
            return !error;
        });

        if (!formIsValid) {
            setErrors(newErrors);
            return;
        }

        setIsLoading(true);
        setError(null);
        setHtmlResult(null);
        try {
            const html = await generateEmailSignatureHtml(formData);
            setHtmlResult(html);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar a assinatura.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleCopy = () => {
        if (!htmlResult) return;
        navigator.clipboard.writeText(htmlResult)
            .then(() => alert('Código HTML copiado para a área de transferência!'))
            .catch(err => console.error('Falha ao copiar:', err));
    };

    const tutorialSteps = [
        { icon: 'fa-pencil-alt', title: 'Preencha Seus Dados', description: 'Insira suas informações profissionais como nome, cargo, empresa e contactos.' },
        { icon: 'fa-palette', title: 'Personalize', description: 'Adicione o URL do seu logótipo e escolha uma cor de destaque para a assinatura.' },
        { icon: 'fa-copy', title: 'Copie o HTML', description: 'Gere a assinatura, visualize e copie o código HTML para colar no seu cliente de e-mail.' }
    ];

    return (
        <section className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Assinatura de E-mail</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Crie assinaturas de e-mail em HTML profissionais e compatíveis.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Criar sua Assinatura" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-gray-500 space-y-6" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-1">
                           <label htmlFor="name" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-user w-6 text-center text-lg mr-2 text-gray-500"></i>Nome</label>
                           <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} onBlur={handleBlur} className={`w-full form-input p-3 ${errors.name ? 'form-input--invalid' : ''}`} />
                           {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                        </div>
                        <div className="space-y-1">
                            <label htmlFor="title" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-briefcase w-6 text-center text-lg mr-2 text-gray-500"></i>Cargo</label>
                            <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} onBlur={handleBlur} className="w-full form-input p-3" />
                        </div>
                    </div>
                    <div className="space-y-1">
                        <label htmlFor="company" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-building w-6 text-center text-lg mr-2 text-gray-500"></i>Empresa</label>
                        <input type="text" id="company" name="company" value={formData.company} onChange={handleChange} onBlur={handleBlur} className="w-full form-input p-3" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <div className="space-y-1">
                           <label htmlFor="phone" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-phone w-6 text-center text-lg mr-2 text-gray-500"></i>Telefone</label>
                           <input type="tel" id="phone" name="phone" value={formData.phone} onChange={handleChange} onBlur={handleBlur} className="w-full form-input p-3" />
                        </div>
                        <div className="space-y-1">
                           <label htmlFor="email" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-envelope w-6 text-center text-lg mr-2 text-gray-500"></i>E-mail</label>
                           <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} onBlur={handleBlur} className={`w-full form-input p-3 ${errors.email ? 'form-input--invalid' : ''}`} />
                            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                        </div>
                    </div>
                    <div className="space-y-1">
                        <label htmlFor="website" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-globe w-6 text-center text-lg mr-2 text-gray-500"></i>Website</label>
                        <input type="url" id="website" name="website" value={formData.website} onChange={handleChange} onBlur={handleBlur} className={`w-full form-input p-3 ${errors.website ? 'form-input--invalid' : ''}`} />
                        {errors.website && <p className="text-red-500 text-xs mt-1">{errors.website}</p>}
                    </div>
                     <div className="space-y-1">
                        <label htmlFor="logoUrl" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-image w-6 text-center text-lg mr-2 text-gray-500"></i>URL do Logótipo (Opcional)</label>
                        <div className="flex">
                            <input type="url" id="logoUrl" name="logoUrl" value={formData.logoUrl} onChange={handleChange} onBlur={handleBlur} className={`w-full form-input p-3 rounded-r-none ${errors.logoUrl ? 'form-input--invalid' : ''}`} />
                            <AIAssistButton onClick={() => handleAIAssist('logoUrl')} isLoading={aiLoadingFields.logoUrl || false} />
                        </div>
                        {errors.logoUrl && <p className="text-red-500 text-xs mt-1">{errors.logoUrl}</p>}
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 !mt-8">
                        <button type="button" onClick={handleFillExample} className="w-full btn-secondary flex-1" disabled={exampleLoading || isLoading}>
                            {exampleLoading ? <span className="loading-dots">A Ajudar</span> : <><i className="fas fa-magic-wand-sparkles mr-2"></i>Preencher com IA</>}
                        </button>
                        <button type="submit" className="w-full btn-primary flex-1" disabled={isLoading}>
                            {isLoading ? <span className="loading-dots">A Gerar</span> : <><i className="fas fa-magic-wand-sparkles mr-2"></i>Gerar Assinatura</>}
                        </button>
                    </div>
                </form>
                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col min-h-[500px] lg:min-h-0">
                    <h3 className="text-xl font-bold text-[var(--text-headings)] mb-4 text-center">Pré-visualização e Código</h3>
                    {isLoading && <div className="flex-grow flex items-center justify-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A gerar assinatura</div></div>}
                    {error && <div className="flex-grow flex items-center justify-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                    {htmlResult ? (
                        <div className="flex-grow flex flex-col gap-4">
                            <div className="p-4 bg-white rounded-md border border-gray-300 flex-1">
                                <iframe srcDoc={htmlResult} title="Pré-visualização da Assinatura" className="w-full h-full border-0" />
                            </div>
                            <div className="relative">
                                <pre className="bg-gray-800 text-white p-4 rounded-md text-xs max-h-48 overflow-auto"><code>{htmlResult}</code></pre>
                                <button onClick={handleCopy} className="absolute top-2 right-2 btn-secondary !p-2 !text-xs" title="Copiar Código"><i className="fas fa-copy"></i></button>
                            </div>
                        </div>
                    ) : ( !isLoading && !error &&
                        <div className="flex-grow flex items-center justify-center text-center text-gray-500 dark:text-gray-400">
                           <i className="fas fa-envelope-open-text fa-3x mb-4"></i>
                           <p>A sua assinatura aparecerá aqui.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default EmailSignatureGeneratorPage;