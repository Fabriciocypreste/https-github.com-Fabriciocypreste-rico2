import React, { useState } from 'react';
import { generateImage, generateFormExample } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import ImageBrandingOptions, { ImageUpload } from '../components/ImageBrandingOptions';
import BackButton from '../components/BackButton';

const BusinessCardGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        name: 'Ana Costa',
        title: 'Consultora de Marketing Digital',
        company: 'Publixy AI',
        contactInfo: 'ana.costa@publixy.com | (11) 98765-4321',
        style: 'Minimalista e limpo, com um toque de cor roxa',
    });
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [referenceImage, setReferenceImage] = useState<ImageUpload | null>(null);
    const [logoImage, setLogoImage] = useState<ImageUpload | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };
    
    const handleFillExample = async () => {
        setExampleLoading(true);
        const prompt = "Gere um exemplo criativo para um cartão de visita de um fotógrafo de natureza.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                name: { type: Type.STRING },
                title: { type: Type.STRING },
                company: { type: Type.STRING },
                contactInfo: { type: Type.STRING },
                style: { type: Type.STRING },
            },
            required: ["name", "title", "company", "contactInfo", "style"]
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
            const prompt = `Crie o design de um cartão de visita (formato paisagem). Nome: "${formData.name}". Cargo: ${formData.title}. Empresa: ${formData.company}. Contactos: ${formData.contactInfo}. O design deve ser profissional, elegante e refletir o estilo ${formData.style}.`;
            const url = await generateImage(prompt, '16:9', referenceImage ?? undefined, logoImage ?? undefined);
            setImageUrl(url);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar o cartão de visita.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAction = async (action: 'save' | 'share') => {
        if (!imageUrl) return;
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const fileName = "cartao_visita_publixy.jpg";
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = fileName; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: 'image/jpeg' });
                await navigator.share({ title: 'Cartão de Visita Gerado com Publixy', files: [file] });
            } else { alert('A partilha não é suportada neste navegador.'); }
        } catch (error) { console.error(`Erro ao ${action} a imagem:`, error); }
    };

    const tutorialSteps = [
        { icon: 'fa-id-card', title: 'Insira suas Informações', description: 'Preencha seu nome, cargo, empresa e informações de contacto.' },
        { icon: 'fa-palette', title: 'Defina o Estilo', description: 'Descreva o estilo visual que você deseja para o seu cartão.' },
        { icon: 'fa-download', title: 'Gere e Imprima', description: 'Clique para gerar e baixe a imagem do seu novo cartão de visita.' }
    ];

    return (
        <div>
            <BackButton />
            <section className="space-y-12">
                <div className="text-center">
                    <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Cartão de Visita</h2>
                    <p className="mt-4 text-[var(--text-secondary)]">Crie um cartão de visita profissional em segundos.</p>
                </div>

                <HowToUse steps={tutorialSteps} title="Como Criar um Cartão de Visita" />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                    <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-gray-500 space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="space-y-2">
                               <label htmlFor="name" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                                   <i className="fas fa-user w-6 text-center text-lg mr-2 text-gray-500"></i>
                                   Nome
                               </label>
                               <input type="text" id="name" name="name" value={formData.name} onChange={handleChange} className="w-full form-input p-3 text-base" required />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="title" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                                   <i className="fas fa-briefcase w-6 text-center text-lg mr-2 text-gray-500"></i>
                                   Cargo
                                </label>
                                <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} className="w-full form-input p-3 text-base" required />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="company" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                               <i className="fas fa-building w-6 text-center text-lg mr-2 text-gray-500"></i>
                               Empresa
                            </label>
                            <input type="text" id="company" name="company" value={formData.company} onChange={handleChange} className="w-full form-input p-3 text-base" />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="contactInfo" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                               <i className="fas fa-phone w-6 text-center text-lg mr-2 text-gray-500"></i>
                               Informações de Contacto
                            </label>
                            <input type="text" id="contactInfo" name="contactInfo" value={formData.contactInfo} onChange={handleChange} className="w-full form-input p-3 text-base" required />
                        </div>
                         <div className="space-y-2">
                            <label htmlFor="style" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                               <i className="fas fa-palette w-6 text-center text-lg mr-2 text-gray-500"></i>
                               Estilo Visual
                            </label>
                            <input type="text" id="style" name="style" value={formData.style} onChange={handleChange} className="w-full form-input p-3 text-base" required />
                        </div>
                        
                        <ImageBrandingOptions
                            onReferenceImageChange={setReferenceImage}
                            onLogoImageChange={setLogoImage}
                        />

                        <div className="flex flex-col sm:flex-row gap-4 !mt-8">
                            <button type="button" onClick={handleFillExample} className="w-full btn-secondary flex-1" disabled={exampleLoading || isLoading}>
                                {exampleLoading ? <span className="loading-dots">A Ajudar</span> : <><i className="fas fa-lightbulb mr-2"></i>Preencher Exemplo</>}
                            </button>
                            <button type="submit" className="w-full btn-primary flex-1" disabled={isLoading}>
                                {isLoading ? <span className="loading-dots">A Gerar</span> : <><i className="fas fa-magic-wand-sparkles mr-2"></i>Gerar Cartão</>}
                            </button>
                        </div>
                    </form>
                    <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[300px] lg:min-h-0">
                        {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A criar design</div></div>}
                        {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                        {imageUrl ? (
                            <>
                                <img src={imageUrl} alt="Cartão de visita gerado" className="max-w-full rounded-lg" />
                                <div className="flex items-center space-x-2 mt-4">
                                    <button onClick={() => handleAction('save')} className="btn-secondary text-sm">Salvar</button>
                                    <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm">Partilhar</button>
                                </div>
                            </>
                        ) : ( !isLoading && !error &&
                            <div className="text-center text-gray-500 dark:text-gray-400">
                               <i className="fas fa-id-card fa-3x mb-4"></i>
                               <p>O seu cartão de visita aparecerá aqui.</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default BusinessCardGeneratorPage;
