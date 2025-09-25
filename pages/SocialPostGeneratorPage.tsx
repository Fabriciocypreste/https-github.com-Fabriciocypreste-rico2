import React, { useState } from 'react';
import { generateImage, generateFormExample } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import ImageBrandingOptions, { ImageUpload } from '../components/ImageBrandingOptions';
import { Type } from '@google/genai';

const SocialPostGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        mainText: 'Descubra a nova coleção de verão!',
        cta: 'Compre agora!',
        brandName: 'Publixy',
        backgroundPrompt: 'uma praia tropical ensolarada com areia branca e água azul-turquesa',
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
        const prompt = "Gere um exemplo criativo para uma arte de post sobre o lançamento de um novo hambúrguer artesanal.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                mainText: { type: Type.STRING },
                cta: { type: Type.STRING },
                brandName: { type: Type.STRING },
                backgroundPrompt: { type: Type.STRING },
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

        const finalPrompt = `Crie uma arte para redes sociais (formato story 9:16). O fundo deve ser: ${formData.backgroundPrompt}. Sobreponha o seguinte texto de forma legível e estilizada: Título principal: "${formData.mainText}". Chamada para ação: "${formData.cta}". Inclua discretamente o nome da marca: "${formData.brandName}". O estilo deve ser moderno, vibrante e profissional.`;

        try {
            const url = await generateImage(finalPrompt, '9:16', referenceImage ?? undefined, logoImage ?? undefined);
            setImageUrl(url);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar a arte.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAction = async (action: 'save' | 'share') => {
        if (!imageUrl) return;
        
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const fileName = "arte_social_publixy.jpg";
            
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = fileName;
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: 'image/jpeg' });
                await navigator.share({
                    title: 'Arte Gerada com Publixy',
                    files: [file],
                });
            } else {
                alert('A partilha não é suportada neste navegador.');
            }
        } catch (error) {
            console.error(`Erro ao ${action} a imagem:`, error);
        }
    };
    
    const tutorialSteps = [
        { icon: 'fa-pencil-alt', title: 'Escreva o Conteúdo', description: 'Defina o texto principal, CTA e nome da sua marca para a arte.' },
        { icon: 'fa-image', title: 'Descreva o Fundo', description: 'Diga à IA como deve ser o fundo da imagem para a sua arte.' },
        { icon: 'fa-download', title: 'Gere e Baixe', description: "Clique em 'Gerar Arte' e salve a imagem pronta para postar." }
    ];

    return (
        <section id="social-post-generator-page" className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Artes para Redes Sociais</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Crie artes com a sua marca, conteúdo e o poder da IA.</p>
            </div>
            
            <HowToUse steps={tutorialSteps} title="Como Criar Artes Sociais" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-pink-500 space-y-6">
                    <div className="space-y-2">
                        <label htmlFor="mainText" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-heading w-6 text-center text-lg mr-2 text-pink-500"></i>Texto Principal</label>
                        <textarea name="mainText" id="mainText" rows={3} value={formData.mainText} onChange={handleChange} className="w-full form-textarea p-3 text-base" required />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="cta" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-mouse-pointer w-6 text-center text-lg mr-2 text-pink-500"></i>Call to Action (CTA)</label>
                        <input type="text" name="cta" id="cta" value={formData.cta} onChange={handleChange} className="w-full form-input p-3 text-base" />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="brandName" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-building w-6 text-center text-lg mr-2 text-pink-500"></i>Nome da Marca</label>
                        <input type="text" name="brandName" id="brandName" value={formData.brandName} onChange={handleChange} className="w-full form-input p-3 text-base" />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="backgroundPrompt" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-image w-6 text-center text-lg mr-2 text-pink-500"></i>Descrição do Fundo</label>
                        <textarea name="backgroundPrompt" id="backgroundPrompt" rows={3} value={formData.backgroundPrompt} onChange={handleChange} className="w-full form-textarea p-3 text-base" required />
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
                            {isLoading ? <span className="loading-dots">A Gerar</span> : <><i className="fas fa-palette mr-2"></i>Gerar Arte</>}
                        </button>
                    </div>
                </form>
                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0">
                    {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A gerar arte</div></div>}
                    {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                    {imageUrl ? (
                        <>
                            <img src={imageUrl} alt="Arte gerada" className="max-w-full max-h-[500px] rounded-lg shadow-lg" />
                            <div className="flex items-center space-x-2 mt-4">
                                <button onClick={() => handleAction('save')} className="btn-secondary text-sm"><i className="fas fa-save mr-2"></i>Salvar</button>
                                <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm"><i className="fas fa-share-alt mr-2"></i>Partilhar</button>
                            </div>
                        </>
                    ) : ( !isLoading && !error &&
                        <div className="text-center text-gray-500 dark:text-gray-400">
                            <i className="fas fa-image fa-3x mb-4"></i>
                            <p>A sua arte aparecerá aqui.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default SocialPostGeneratorPage;