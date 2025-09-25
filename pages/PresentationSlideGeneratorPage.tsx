import React, { useState } from 'react';
import { generateImage, generateFormExample } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import ImageBrandingOptions, { ImageUpload } from '../components/ImageBrandingOptions';

const PresentationSlideGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        title: 'Resultados do Trimestre',
        content: 'Gráfico de crescimento de 35% nas vendas\n- Aumento de 20% na base de clientes',
        style: 'Corporativo e limpo, usando a paleta de cores da empresa (azul e branco)',
    });
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [referenceImage, setReferenceImage] = useState<ImageUpload | null>(null);
    const [logoImage, setLogoImage] = useState<ImageUpload | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFillExample = async () => {
        setExampleLoading(true);
        const prompt = "Gere um exemplo criativo para um slide de apresentação sobre 'Inovação e Criatividade'.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                title: { type: Type.STRING },
                content: { type: Type.STRING },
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
            const prompt = `Crie um design de slide para uma apresentação (formato 16:9). O título do slide é "${formData.title}". O conteúdo principal a ser exibido é: "${formData.content}". O estilo visual do slide deve ser ${formData.style}. O layout deve ser claro, profissional e fácil de ler.`;
            const url = await generateImage(prompt, '16:9', referenceImage ?? undefined, logoImage ?? undefined);
            setImageUrl(url);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar o slide.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAction = async (action: 'save' | 'share') => {
        if (!imageUrl) return;
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const fileName = "slide_publixy.jpg";
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = fileName; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: 'image/jpeg' });
                await navigator.share({ title: 'Slide Gerado com Publixy', files: [file] });
            } else { alert('A partilha não é suportada neste navegador.'); }
        } catch (error) { console.error(`Erro ao ${action} a imagem:`, error); }
    };

    const tutorialSteps = [
        { icon: 'fa-heading', title: 'Defina o Título', description: 'Escreva o título principal do seu slide.' },
        { icon: 'fa-list-ul', title: 'Adicione o Conteúdo', description: 'Insira os pontos principais, texto ou descrição do gráfico para o slide.' },
        { icon: 'fa-palette', title: 'Escolha o Estilo', description: 'Descreva o estilo visual para que o design fique alinhado à sua apresentação.' }
    ];

    return (
        <section className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Slides de Apresentação</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Crie slides visualmente impactantes para as suas apresentações.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Criar um Slide" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-rose-500 space-y-6">
                     <div className="space-y-2">
                        <label htmlFor="title" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-heading w-6 text-center text-lg mr-2 text-rose-500"></i>Título do Slide</label>
                        <input type="text" id="title" name="title" value={formData.title} onChange={handleChange} className="w-full form-input p-3" required />
                    </div>
                     <div className="space-y-2">
                        <label htmlFor="content" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-align-left w-6 text-center text-lg mr-2 text-rose-500"></i>Conteúdo do Slide</label>
                        <textarea id="content" name="content" value={formData.content} onChange={handleChange} rows={4} className="w-full form-textarea p-3" required />
                    </div>
                     <div className="space-y-2">
                        <label htmlFor="style" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-palette w-6 text-center text-lg mr-2 text-rose-500"></i>Estilo Visual</label>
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
                            {isLoading ? <span className="loading-dots">A Gerar</span> : <><i className="fas fa-magic-wand-sparkles mr-2"></i>Gerar Slide</>}
                        </button>
                    </div>
                </form>
                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[300px] lg:min-h-0">
                    {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A criar design</div></div>}
                    {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                    {imageUrl ? (
                        <>
                            <img src={imageUrl} alt="Slide gerado" className="max-w-full rounded-lg shadow-md" />
                            <div className="flex items-center space-x-2 mt-4">
                                <button onClick={() => handleAction('save')} className="btn-secondary text-sm"><i className="fas fa-save mr-2"></i>Salvar</button>
                                <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm"><i className="fas fa-share-alt mr-2"></i>Partilhar</button>
                            </div>
                        </>
                    ) : ( !isLoading && !error &&
                        <div className="text-center text-gray-500 dark:text-gray-400">
                           <i className="fas fa-file-powerpoint fa-3x mb-4"></i>
                           <p>O design do seu slide aparecerá aqui.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default PresentationSlideGeneratorPage;