import React, { useState } from 'react';
import { generateImage, generateFormExample } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import ImageBrandingOptions, { ImageUpload } from '../components/ImageBrandingOptions';
import { Type } from '@google/genai';

const MascotGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        animal: 'um dragão amigável',
        style: 'Cartoon 3D',
        colors: 'azul e laranja',
        accessories: 'usando óculos de sol',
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
        const prompt = "Gere um exemplo criativo para um mascote de uma equipe de e-sports, que seja um 'tigre cibernético'.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                animal: { type: Type.STRING },
                colors: { type: Type.STRING },
                accessories: { type: Type.STRING },
            },
        };
        try {
            const exampleData = await generateFormExample(prompt, schema);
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
        setIsLoading(true);
        setError(null);
        setImageUrl(null);
        try {
            const prompt = `Crie um mascote no estilo ${formData.style}. O mascote é um(a) ${formData.animal} com as cores ${formData.colors} e ${formData.accessories}. O fundo deve ser simples e branco para fácil recorte. Estilo de desenho animado, vetorial, amigável.`;
            const url = await generateImage(prompt, '1:1', referenceImage ?? undefined, logoImage ?? undefined);
            setImageUrl(url);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar o mascote.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAction = async (action: 'save' | 'share') => {
        if (!imageUrl) return;
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const fileName = "mascote_gerado_publixy.jpg";
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = fileName; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: 'image/jpeg' });
                await navigator.share({ title: 'Mascote Gerado com Publixy', files: [file] });
            } else { alert('A partilha não é suportada neste navegador.'); }
        } catch (error) { console.error(`Erro ao ${action} a imagem:`, error); }
    };

    const tutorialSteps = [
        { icon: 'fa-dragon', title: 'Descreva o Personagem', description: 'Defina o animal, estilo, cores e acessórios do seu mascote.' },
        { icon: 'fa-magic-wand-sparkles', title: 'Dê Vida a Ele', description: 'Clique em "Gerar Mascote" e deixe a IA criar seu personagem exclusivo.' },
        { icon: 'fa-download', title: 'Use Onde Quiser', description: 'Baixe a imagem do seu novo mascote com fundo branco, pronto para usar.' }
    ];

    return (
        <section id="mascot-generator-page" className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Mascote com IA</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Crie um mascote único para a sua marca ou projeto.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Criar seu Mascote" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-orange-500 space-y-6">
                    <div className="space-y-2">
                        <label htmlFor="animal" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-dragon w-6 text-center text-lg mr-2 text-orange-500"></i>Animal / Criatura</label>
                        <input type="text" id="animal" name="animal" value={formData.animal} onChange={handleChange} className="w-full form-input p-3 text-base" required />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="style" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-palette w-6 text-center text-lg mr-2 text-orange-500"></i>Estilo Visual</label>
                        <select id="style" name="style" value={formData.style} onChange={handleChange} className="w-full form-select p-3 text-base">
                            <option>Cartoon 3D</option><option>Vetor Minimalista</option><option>Desenho Animado Clássico</option><option>Aquarela</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="colors" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-swatchbook w-6 text-center text-lg mr-2 text-orange-500"></i>Cores Principais</label>
                        <input type="text" id="colors" name="colors" value={formData.colors} onChange={handleChange} className="w-full form-input p-3 text-base" required />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="accessories" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-user-secret w-6 text-center text-lg mr-2 text-orange-500"></i>Acessórios / Roupas</label>
                        <input type="text" id="accessories" name="accessories" value={formData.accessories} onChange={handleChange} className="w-full form-input p-3 text-base" />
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
                            {isLoading ? <span className="loading-dots">A Gerar</span> : 'Gerar Mascote'}
                        </button>
                    </div>
                </form>
                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0">
                    {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A dar vida ao seu mascote</div></div>}
                    {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                    {imageUrl ? (
                        <>
                            <img src={imageUrl} alt="Mascote gerado" className="max-w-full max-h-[400px] rounded-lg" />
                            <div className="flex items-center space-x-2 mt-4">
                                <button onClick={() => handleAction('save')} className="btn-secondary text-sm">Salvar</button>
                                <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm">Partilhar</button>
                            </div>
                        </>
                    ) : ( !isLoading && !error &&
                        <div className="text-center text-gray-500 dark:text-gray-400">
                            <i className="fas fa-paw fa-3x mb-4"></i>
                            <p>O seu mascote aparecerá aqui.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default MascotGeneratorPage;