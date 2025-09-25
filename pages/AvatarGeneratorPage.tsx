import React, { useState } from 'react';
import { generateImage, generateFormExample } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import ImageBrandingOptions, { ImageUpload } from '../components/ImageBrandingOptions';
import { Type } from '@google/genai';
import BackButton from '../components/BackButton';

const AvatarGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        style: 'Realista',
        gender: 'Mulher',
        hair: 'Cabelo castanho comprido',
        accessories: 'Usando óculos',
        background: 'Fundo com gradiente suave de azul e roxo',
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
        const prompt = "Gere um exemplo criativo para um avatar de um 'homem' no estilo 'anime', com cabelo 'azul espetado' e 'um tapa-olho'.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                gender: { type: Type.STRING },
                hair: { type: Type.STRING },
                accessories: { type: Type.STRING },
                background: { type: Type.STRING },
            },
        };
        try {
            const exampleData = await generateFormExample(prompt, schema);
            setFormData(prev => ({...prev, ...exampleData, style: 'Anime'}));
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
            const prompt = `Crie um avatar para perfil de rede social (foto de rosto/busto). Estilo de arte: ${formData.style}. Gênero: ${formData.gender}. Cabelo: ${formData.hair}. Acessórios: ${formData.accessories}. O fundo deve ser ${formData.background}.`;
            const url = await generateImage(prompt, '1:1', referenceImage ?? undefined, logoImage ?? undefined);
            setImageUrl(url);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar o avatar.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAction = async (action: 'save' | 'share') => {
        if (!imageUrl) return;
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const fileName = "avatar_gerado_publixy.jpg";
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = fileName; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: 'image/jpeg' });
                await navigator.share({ title: 'Avatar Gerado com Publixy', files: [file] });
            } else { alert('A partilha não é suportada neste navegador.'); }
        } catch (error) { console.error(`Erro ao ${action} a imagem:`, error); }
    };

    const tutorialSteps = [
        { icon: 'fa-user-edit', title: 'Descreva seu Avatar', description: 'Defina o estilo, gênero, cabelo, acessórios e fundo da sua foto de perfil.' },
        { icon: 'fa-magic-wand-sparkles', title: 'Crie com IA', description: 'Clique em "Gerar Avatar" e a IA criará uma imagem de perfil única para você.' },
        { icon: 'fa-download', title: 'Baixe e Use', description: 'Salve seu novo avatar e use-o em todas as suas redes sociais para se destacar.' }
    ];

    return (
        <div>
            <BackButton />
            <section id="avatar-generator-page" className="space-y-12">
                <div className="text-center">
                    <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Avatar para Redes Sociais</h2>
                    <p className="mt-4 text-[var(--text-secondary)]">Crie um avatar personalizado para os seus perfis online.</p>
                </div>

                <HowToUse steps={tutorialSteps} title="Como Criar seu Avatar" />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                    <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-lime-500 space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label htmlFor="style" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-palette w-6 text-center text-lg mr-2 text-lime-500"></i>Estilo</label>
                                <select id="style" name="style" value={formData.style} onChange={handleChange} className="w-full form-select p-3 text-base">
                                    <option>Realista</option><option>Anime</option><option>Cartoon 3D</option><option>Arte Digital</option>
                                </select>
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="gender" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-venus-mars w-6 text-center text-lg mr-2 text-lime-500"></i>Gênero</label>
                                <input type="text" id="gender" name="gender" value={formData.gender} onChange={handleChange} className="w-full form-input p-3 text-base" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="hair" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-cut w-6 text-center text-lg mr-2 text-lime-500"></i>Cabelo</label>
                            <input type="text" id="hair" name="hair" value={formData.hair} onChange={handleChange} className="w-full form-input p-3 text-base" />
                        </div>
                        <div className="space-y-2">
                            <label htmlFor="accessories" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-glasses w-6 text-center text-lg mr-2 text-lime-500"></i>Acessórios</label>
                            <input type="text" id="accessories" name="accessories" value={formData.accessories} onChange={handleChange} className="w-full form-input p-3 text-base" />
                        </div>
                         <div className="space-y-2">
                            <label htmlFor="background" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-image w-6 text-center text-lg mr-2 text-lime-500"></i>Fundo</label>
                            <input type="text" id="background" name="background" value={formData.background} onChange={handleChange} className="w-full form-input p-3 text-base" />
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
                                {isLoading ? <span className="loading-dots">A Gerar</span> : 'Gerar Avatar'}
                            </button>
                        </div>
                    </form>
                    <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0">
                        {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A criar seu avatar</div></div>}
                        {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                        {imageUrl ? (
                            <>
                                <img src={imageUrl} alt="Avatar gerado" className="max-w-full max-h-[400px] rounded-full" />
                                <div className="flex items-center space-x-2 mt-4">
                                    <button onClick={() => handleAction('save')} className="btn-secondary text-sm">Salvar</button>
                                    <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm">Partilhar</button>
                                </div>
                            </>
                        ) : ( !isLoading && !error &&
                            <div className="text-center text-gray-500 dark:text-gray-400">
                               <i className="fas fa-user-circle fa-3x mb-4"></i>
                               <p>O seu avatar aparecerá aqui.</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AvatarGeneratorPage;
