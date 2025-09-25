import React, { useState } from 'react';
import { generateLogoImage, generateFormExample } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import ImageBrandingOptions, { ImageUpload } from '../components/ImageBrandingOptions';

const LogoGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        companyName: 'InovaTech',
        industry: 'Tecnologia e Software',
        style: 'Minimalista e moderno',
        colors: 'Azul e cinza',
        icon: 'Um cérebro estilizado com circuitos',
    });
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [referenceImage, setReferenceImage] = useState<ImageUpload | null>(null);


    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFillExample = async () => {
        setExampleLoading(true);
        const prompt = "Gere um exemplo criativo para uma logomarca de uma cafeteria chamada 'Aroma & Grão'.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                companyName: { type: Type.STRING },
                industry: { type: Type.STRING },
                style: { type: Type.STRING },
                colors: { type: Type.STRING },
                icon: { type: Type.STRING },
            },
            required: ["companyName", "industry", "style", "colors", "icon"]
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
            const url = await generateLogoImage(formData, referenceImage ?? undefined);
            setImageUrl(url);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar a logomarca.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAction = async (action: 'save' | 'share') => {
        if (!imageUrl) return;
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const fileName = "logomarca_gerada_publixy.jpg";
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = fileName; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: 'image/jpeg' });
                await navigator.share({ title: 'Logomarca Gerada com Publixy', files: [file] });
            } else { alert('A partilha não é suportada neste navegador.'); }
        } catch (error) { console.error(`Erro ao ${action} a imagem:`, error); }
    };

    const tutorialSteps = [
        { icon: 'fa-building', title: 'Descreva sua Empresa', description: 'Forneça o nome, ramo, estilo e cores da sua marca.' },
        { icon: 'fa-lightbulb', title: 'Defina um Ícone', description: 'Sugira um ícone ou conceito que represente seu negócio.' },
        { icon: 'fa-gem', title: 'Crie sua Logomarca', description: 'Clique para gerar e baixe sua nova logomarca profissional.' }
    ];

    return (
        <section className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Logomarca</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Crie uma identidade visual única para a sua empresa com IA.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Criar uma Logomarca" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-blue-500 space-y-6">
                    <div className="space-y-2">
                        <label htmlFor="companyName" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                           <i className="fas fa-building w-6 text-center text-lg mr-2 text-blue-500"></i>
                           Nome da Empresa
                        </label>
                        <input type="text" id="companyName" name="companyName" value={formData.companyName} onChange={handleChange} className="w-full form-input p-3 text-base" required />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="industry" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                           <i className="fas fa-briefcase w-6 text-center text-lg mr-2 text-blue-500"></i>
                           Ramo de Atividade
                        </label>
                        <input type="text" id="industry" name="industry" value={formData.industry} onChange={handleChange} className="w-full form-input p-3 text-base" required />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="style" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                           <i className="fas fa-palette w-6 text-center text-lg mr-2 text-blue-500"></i>
                           Estilo
                        </label>
                        <input type="text" id="style" name="style" value={formData.style} onChange={handleChange} className="w-full form-input p-3 text-base" required />
                    </div>
                     <div className="space-y-2">
                        <label htmlFor="colors" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                           <i className="fas fa-swatchbook w-6 text-center text-lg mr-2 text-blue-500"></i>
                           Cores
                        </label>
                        <input type="text" id="colors" name="colors" value={formData.colors} onChange={handleChange} className="w-full form-input p-3 text-base" required />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="icon" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                           <i className="fas fa-lightbulb w-6 text-center text-lg mr-2 text-blue-500"></i>
                           Ideia de Ícone
                        </label>
                        <input type="text" id="icon" name="icon" value={formData.icon} onChange={handleChange} className="w-full form-input p-3 text-base" required />
                    </div>

                    <ImageBrandingOptions
                        onReferenceImageChange={setReferenceImage}
                        onLogoImageChange={() => {}} // No-op
                        hideLogo={true}
                    />

                    <div className="flex flex-col sm:flex-row gap-4 !mt-8">
                        <button type="button" onClick={handleFillExample} className="w-full btn-secondary flex-1" disabled={exampleLoading || isLoading}>
                            {exampleLoading ? <span className="loading-dots">A Ajudar</span> : <><i className="fas fa-lightbulb mr-2"></i>Preencher Exemplo</>}
                        </button>
                        <button type="submit" className="w-full btn-primary flex-1" disabled={isLoading}>
                            {isLoading ? <span className="loading-dots">A Gerar</span> : <><i className="fas fa-gem mr-2"></i>Gerar Logomarca</>}
                        </button>
                    </div>
                </form>
                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0">
                    {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A criar logomarca</div></div>}
                    {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                    {imageUrl ? (
                        <>
                            <img src={imageUrl} alt="Logomarca gerada" className="max-w-full max-h-[400px] rounded-lg" />
                            <div className="flex items-center space-x-2 mt-4">
                                <button onClick={() => handleAction('save')} className="btn-secondary text-sm">Salvar</button>
                                <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm">Partilhar</button>
                            </div>
                        </>
                    ) : ( !isLoading && !error &&
                        <div className="text-center text-gray-500 dark:text-gray-400">
                           <i className="fas fa-gem fa-3x mb-4"></i>
                           <p>A sua logomarca aparecerá aqui.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default LogoGeneratorPage;
