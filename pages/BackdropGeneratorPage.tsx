import React, { useState } from 'react';
import { generateImage, generateFormExample } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import ImageBrandingOptions, { ImageUpload } from '../components/ImageBrandingOptions';
import BackButton from '../components/BackButton';

const BackdropGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        type: 'Backdrop para evento',
        theme: 'Conferência de tecnologia',
        mainElements: 'Logótipo da empresa em repetição (padrão step and repeat)',
        colors: 'Azul escuro, branco e ciano',
    });
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [referenceImage, setReferenceImage] = useState<ImageUpload | null>(null);
    const [logoImage, setLogoImage] = useState<ImageUpload | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFillExample = async () => {
        setExampleLoading(true);
        const prompt = "Gere um exemplo criativo para um totem de boas-vindas para um hotel de luxo.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                theme: { type: Type.STRING },
                mainElements: { type: Type.STRING },
                colors: { type: Type.STRING },
            },
        };
        try {
            const exampleData = await generateFormExample(prompt, schema);
            setFormData(prev => ({...prev, ...exampleData, type: 'Totem de sinalização'}));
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
            const aspectRatio = formData.type === 'Totem de sinalização' ? '9:16' : '16:9';
            const prompt = `Crie um design para um ${formData.type} com o tema "${formData.theme}". Os elementos principais são: ${formData.mainElements}. As cores predominantes são ${formData.colors}. O design deve ser profissional e de alta resolução.`;
            const url = await generateImage(prompt, aspectRatio, referenceImage ?? undefined, logoImage ?? undefined);
            setImageUrl(url);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar o design.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAction = async (action: 'save' | 'share') => {
        if (!imageUrl) return;
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const fileName = "backdrop_publixy.jpg";
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = fileName; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: 'image/jpeg' });
                await navigator.share({ title: 'Design Gerado com Publixy', files: [file] });
            } else { alert('A partilha não é suportada neste navegador.'); }
        } catch (error) { console.error(`Erro ao ${action} a imagem:`, error); }
    };

    const tutorialSteps = [
        { icon: 'fa-person-booth', title: 'Defina o Formato', description: 'Escolha se deseja um backdrop para eventos ou um totem de sinalização.' },
        { icon: 'fa-palette', title: 'Descreva o Design', description: 'Detalhe o tema, elementos principais (como logótipos) e as cores desejadas.' },
        { icon: 'fa-download', title: 'Gere e Baixe', description: 'Clique para gerar o design e baixe a imagem de alta resolução.' }
    ];

    return (
        <div>
            <BackButton />
            <section className="space-y-12">
                <div className="text-center">
                    <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Backdrops e Totens</h2>
                    <p className="mt-4 text-[var(--text-secondary)]">Crie designs de grande impacto para os seus eventos e espaços.</p>
                </div>

                <HowToUse steps={tutorialSteps} title="Como Criar seu Design" />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                    <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-indigo-500 space-y-6">
                        <div className="space-y-2">
                           <label htmlFor="type" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-ruler-combined w-6 text-center text-lg mr-2 text-indigo-500"></i>Tipo</label>
                           <select id="type" name="type" value={formData.type} onChange={handleChange} className="w-full form-select p-3">
                               <option>Backdrop para evento</option>
                               <option>Totem de sinalização</option>
                           </select>
                        </div>
                         <div className="space-y-2">
                            <label htmlFor="theme" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-calendar-check w-6 text-center text-lg mr-2 text-indigo-500"></i>Tema do Evento/Espaço</label>
                            <input type="text" id="theme" name="theme" value={formData.theme} onChange={handleChange} className="w-full form-input p-3" required />
                        </div>
                         <div className="space-y-2">
                            <label htmlFor="mainElements" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-star w-6 text-center text-lg mr-2 text-indigo-500"></i>Elementos Principais</label>
                            <input type="text" id="mainElements" name="mainElements" value={formData.mainElements} onChange={handleChange} className="w-full form-input p-3" required />
                        </div>
                         <div className="space-y-2">
                            <label htmlFor="colors" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-palette w-6 text-center text-lg mr-2 text-indigo-500"></i>Cores Predominantes</label>
                            <input type="text" id="colors" name="colors" value={formData.colors} onChange={handleChange} className="w-full form-input p-3" required />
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
                                {isLoading ? <span className="loading-dots">A Gerar</span> : <><i className="fas fa-magic-wand-sparkles mr-2"></i>Gerar Design</>}
                            </button>
                        </div>
                    </form>
                    <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0">
                        {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A criar design</div></div>}
                        {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                        {imageUrl ? (
                            <>
                                <img src={imageUrl} alt="Design gerado" className="max-w-full max-h-[500px] rounded-lg shadow-md" />
                                <div className="flex items-center space-x-2 mt-4">
                                    <button onClick={() => handleAction('save')} className="btn-secondary text-sm">Salvar</button>
                                    <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm">Partilhar</button>
                                </div>
                            </>
                        ) : ( !isLoading && !error &&
                            <div className="text-center text-gray-500 dark:text-gray-400">
                               <i className="fas fa-person-booth fa-3x mb-4"></i>
                               <p>O seu backdrop ou totem aparecerá aqui.</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default BackdropGeneratorPage;
