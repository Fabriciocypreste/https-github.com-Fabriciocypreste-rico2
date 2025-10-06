import React, { useState } from 'react';
import { generateImage, generateFormExample, generateTextSuggestion } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import ImageBrandingOptions from '../components/ImageBrandingOptions';
import { ImageUpload } from '../types';
import FormField from '../components/FormField';
import FormButtonGroup from '../components/FormButtonGroup';

const LetterheadGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        companyName: 'InovaTech Solutions',
        contactInfo: 'Av. Principal, 123, Cidade, Estado | +55 (11) 5555-4444 | contato@inovatech.com',
        style: 'Moderno e limpo, com um cabeçalho geométrico em tons de azul',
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
            const contextPrompt = `para um papel timbrado para a empresa "${formData.companyName}"`;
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
        const prompt = "Gere dados de exemplo para um papel timbrado de um escritório de advocacia com um estilo clássico e formal.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                companyName: { type: Type.STRING },
                contactInfo: { type: Type.STRING },
                style: { type: Type.STRING },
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
            const prompt = `Crie um design de papel timbrado profissional (formato A4, vertical). Empresa: "${formData.companyName}". Informações de contacto (para cabeçalho ou rodapé): "${formData.contactInfo}". O estilo do design deve ser ${formData.style}. O corpo principal do papel deve estar limpo para escrita.`;
            // FIX: The `generateImage` function expects an array for reference images. Wrap `referenceImage` in an array if it exists.
            const url = await generateImage(prompt, '3:4', referenceImage ? [referenceImage] : undefined, logoImage ?? undefined);
            setImageUrl(url);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar o papel timbrado.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleAction = async (action: 'save' | 'share') => {
        if (!imageUrl) return;
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const fileName = "papel_timbrado_publixy.jpg";
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = fileName; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: 'image/jpeg' });
                await navigator.share({ title: 'Papel Timbrado Gerado com Publixy', files: [file] });
            } else { alert('A partilha não é suportada neste navegador.'); }
        } catch (error) { console.error(`Erro ao ${action} a imagem:`, error); }
    };

    const tutorialSteps = [
        { icon: 'fa-building', title: 'Dados da Empresa', description: 'Insira o nome da sua empresa e informações de contacto.' },
        { icon: 'fa-palette', title: 'Defina o Estilo', description: 'Descreva o estilo visual que você deseja para o seu papel timbrado.' },
        { icon: 'fa-download', title: 'Gere e Baixe', description: 'Clique para gerar e baixe o design do seu novo papel timbrado.' }
    ];

    return (
        <section className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Papel Timbrado</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Crie papéis timbrados profissionais com o seu logótipo e informações.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Criar seu Papel Timbrado" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-slate-500 space-y-6">
                     <FormField name="companyName" label="Nome da Empresa" icon="fa-building" iconColor="text-slate-500" value={formData.companyName} onChange={handleChange} onAIAssist={() => handleAIAssist('companyName', 'Nome da Empresa')} isAILoading={aiLoadingFields.companyName} />
                     <FormField name="contactInfo" label="Informações de Contacto" icon="fa-phone" iconColor="text-slate-500" value={formData.contactInfo} placeholder="Endereço, telefone, e-mail, etc." onChange={handleChange} onAIAssist={() => handleAIAssist('contactInfo', 'Informações de Contacto')} isAILoading={aiLoadingFields.contactInfo} />
                     <FormField name="style" label="Estilo Visual" icon="fa-palette" iconColor="text-slate-500" value={formData.style} onChange={handleChange} onAIAssist={() => handleAIAssist('style', 'Estilo Visual')} isAILoading={aiLoadingFields.style} />

                    <ImageBrandingOptions
                        onReferenceImageChange={setReferenceImage}
                        onLogoImageChange={setLogoImage}
                    />

                    <FormButtonGroup onFillExample={handleFillExample} isExampleLoading={exampleLoading} isSubmitting={isLoading} submitText="Gerar Papel Timbrado" submitIcon="fa-magic-wand-sparkles" />
                </form>
                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0">
                    {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A criar design</div></div>}
                    {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                    {imageUrl ? (
                        <>
                            <img src={imageUrl} alt="Papel timbrado gerado" className="max-w-full max-h-[500px] rounded-lg shadow-md" />
                            <div className="flex items-center space-x-2 mt-4">
                                <button onClick={() => handleAction('save')} className="btn-secondary text-sm">Salvar</button>
                                <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm">Partilhar</button>
                            </div>
                        </>
                    ) : ( !isLoading && !error &&
                        <div className="text-center text-gray-500 dark:text-gray-400">
                           <i className="fas fa-file-invoice fa-3x mb-4"></i>
                           <p>O seu papel timbrado aparecerá aqui.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default LetterheadGeneratorPage;
