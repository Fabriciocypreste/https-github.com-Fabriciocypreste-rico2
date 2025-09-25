import React, { useState } from 'react';
import { generateImage, generateFormExample } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import ImageBrandingOptions, { ImageUpload } from '../components/ImageBrandingOptions';
import BackButton from '../components/BackButton';

const BookCoverGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        title: 'As Crónicas de Valéria',
        author: 'J. K. Silva',
        genre: 'Fantasia Épica',
        style: 'Ilustração detalhada de um castelo numa montanha ao pôr do sol, com um dragão a sobrevoar',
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
        const prompt = "Gere um exemplo criativo para uma capa de livro de ficção científica chamado 'O Último Humano'.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING },
                author: { type: Type.STRING },
                genre: { type: Type.STRING },
                style: { type: Type.STRING },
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
        setError(null);
        setImageUrl(null);
        try {
            const prompt = `Crie uma capa de livro (formato vertical 3:4) para um livro do gênero ${formData.genre}. Título: "${formData.title}". Autor: "${formData.author}". A arte da capa deve ser: ${formData.style}. O design deve ser profissional, com tipografia adequada e atraente.`;
            const url = await generateImage(prompt, '3:4', referenceImage ?? undefined, logoImage ?? undefined);
            setImageUrl(url);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar a capa.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAction = async (action: 'save' | 'share') => {
        if (!imageUrl) return;
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const fileName = "capa_livro_publixy.jpg";
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = fileName; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: 'image/jpeg' });
                await navigator.share({ title: 'Capa de Livro Gerada com Publixy', files: [file] });
            } else { alert('A partilha não é suportada neste navegador.'); }
        } catch (error) { console.error(`Erro ao ${action} a imagem:`, error); }
    };

    const tutorialSteps = [
        { icon: 'fa-pencil-alt', title: 'Detalhes do Livro', description: 'Insira o título, autor e género do seu livro ou e-book.' },
        { icon: 'fa-palette', title: 'Descreva a Arte', description: 'Descreva em detalhes como você imagina a arte da capa.' },
        { icon: 'fa-download', title: 'Gere e Baixe', description: 'Clique para gerar e baixe a sua nova capa de livro profissional.' }
    ];

    return (
        <div>
            <BackButton />
            <section className="space-y-12">
                <div className="text-center">
                    <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Capas de Livros</h2>
                    <p className="mt-4 text-[var(--text-secondary)]">Crie capas de livros e e-books profissionais com IA.</p>
                </div>

                <HowToUse steps={tutorialSteps} title="Como Criar sua Capa" />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                    <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-amber-700 space-y-6">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                             <div className="space-y-2">
                                <label htmlFor="title" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-heading w-6 text-center text-lg mr-2 text-amber-700"></i>Título</label>
                                <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} className="w-full form-input p-3" required />
                            </div>
                            <div className="space-y-2">
                                <label htmlFor="author" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-user-edit w-6 text-center text-lg mr-2 text-amber-700"></i>Autor</label>
                                <input type="text" id="author" name="author" value={formData.author} onChange={handleChange} className="w-full form-input p-3" required />
                            </div>
                        </div>
                         <div className="space-y-2">
                            <label htmlFor="genre" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-theater-masks w-6 text-center text-lg mr-2 text-amber-700"></i>Género</label>
                            <input type="text" id="genre" name="genre" value={formData.genre} onChange={handleChange} className="w-full form-input p-3" required />
                        </div>
                         <div className="space-y-2">
                            <label htmlFor="style" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-image w-6 text-center text-lg mr-2 text-amber-700"></i>Descrição da Arte da Capa</label>
                            <input type="text" id="style" name="style" value={formData.style} onChange={handleChange} className="w-full form-input p-3" required />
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
                                {isLoading ? <span className="loading-dots">A Gerar</span> : <><i className="fas fa-magic-wand-sparkles mr-2"></i>Gerar Capa</>}
                            </button>
                        </div>
                    </form>
                    <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0">
                        {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A criar design</div></div>}
                        {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                        {imageUrl ? (
                            <>
                                <img src={imageUrl} alt="Capa de livro gerada" className="max-w-full max-h-[500px] rounded-lg shadow-md" />
                                <div className="flex items-center space-x-2 mt-4">
                                    <button onClick={() => handleAction('save')} className="btn-secondary text-sm"><i className="fas fa-save mr-2"></i>Salvar</button>
                                    <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm"><i className="fas fa-share-alt mr-2"></i>Partilhar</button>
                                </div>
                            </>
                        ) : ( !isLoading && !error &&
                            <div className="text-center text-gray-500 dark:text-gray-400">
                               <i className="fas fa-book fa-3x mb-4"></i>
                               <p>A capa do seu livro aparecerá aqui.</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default BookCoverGeneratorPage;
