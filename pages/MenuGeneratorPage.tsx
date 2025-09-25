import React, { useState } from 'react';
import { generateImage, generateFormExample } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import ImageBrandingOptions, { ImageUpload } from '../components/ImageBrandingOptions';
import { Type } from '@google/genai';

const MenuGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        businessName: 'Cantina da Nonna',
        cuisine: 'Italiana',
        items: 'Spaghetti Carbonara - R$45\nPizza Margherita - R$50\nTiramisu - R$25',
        style: 'Rústico e acolhedor, com elementos de madeira e fontes clássicas',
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
        const prompt = "Gere dados de exemplo para o cardápio de uma hamburgueria gourmet com estilo moderno.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                businessName: { type: Type.STRING },
                cuisine: { type: Type.STRING },
                items: { type: Type.STRING },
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
            const finalPrompt = `Crie o design de um cardápio (formato 9:16, vertical). Estilo: ${formData.style}. Nome do Restaurante: "${formData.businessName}". Cozinha: ${formData.cuisine}. O cardápio deve incluir os seguintes itens de forma clara e legível: ${formData.items}. O design deve ser profissional, atraente e adequado para um restaurante. Não inclua informações de contato falsas.`;
            const url = await generateImage(finalPrompt, '9:16', referenceImage ?? undefined, logoImage ?? undefined);
            setImageUrl(url);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar o cardápio.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleAction = async (action: 'save' | 'share') => {
        if (!imageUrl) return;
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const fileName = "cardapio_gerado_publixy.jpg";
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = fileName; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: 'image/jpeg' });
                await navigator.share({ title: 'Cardápio Gerado com Publixy', files: [file] });
            } else { alert('A partilha não é suportada neste navegador.'); }
        } catch (error) { console.error(`Erro ao ${action} a imagem:`, error); }
    };

    const tutorialSteps = [
        { icon: 'fa-utensils', title: 'Adicione os Itens', description: 'Liste os pratos e preços do seu cardápio, um por linha.' },
        { icon: 'fa-palette', title: 'Descreva o Estilo', description: 'Defina o estilo visual que você deseja para o design do cardápio.' },
        { icon: 'fa-download', title: 'Gere e Salve', description: "Clique em 'Gerar Cardápio' e baixe a imagem do seu novo menu." }
    ];

    return (
        <section id="menu-generator-page" className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Cardápios com IA</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Crie um cardápio profissional para o seu negócio em segundos.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Criar um Cardápio" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-stone-500 space-y-6">
                    <div className="space-y-2">
                        <label htmlFor="businessName" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-store w-6 text-center text-lg mr-2 text-stone-500"></i>Nome do Restaurante/Negócio</label>
                        <input type="text" id="businessName" name="businessName" value={formData.businessName} onChange={handleChange} className="w-full form-input p-3 text-base" required />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="cuisine" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-hamburger w-6 text-center text-lg mr-2 text-stone-500"></i>Tipo de Cozinha/Serviço</label>
                        <input type="text" id="cuisine" name="cuisine" value={formData.cuisine} onChange={handleChange} className="w-full form-input p-3 text-base" required />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="items" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-list-alt w-6 text-center text-lg mr-2 text-stone-500"></i>Itens do Cardápio (um por linha)</label>
                        <textarea id="items" name="items" rows={5} value={formData.items} onChange={handleChange} className="w-full form-textarea p-3 text-base" placeholder="Nome do Prato - Preço" required />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="style" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-palette w-6 text-center text-lg mr-2 text-stone-500"></i>Estilo Visual</label>
                        <input type="text" id="style" name="style" value={formData.style} onChange={handleChange} className="w-full form-input p-3 text-base" placeholder="Ex: Moderno e minimalista" required />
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
                            {isLoading ? <span className="loading-dots">A Gerar</span> : <><i className="fas fa-utensils mr-2"></i>Gerar Cardápio</>}
                        </button>
                    </div>
                </form>
                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0">
                    {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A criar design</div></div>}
                    {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                    {imageUrl ? (
                        <>
                            <img src={imageUrl} alt="Cardápio gerado" className="max-w-full max-h-[500px] rounded-lg shadow-md" />
                            <div className="flex items-center space-x-2 mt-4">
                                <button onClick={() => handleAction('save')} className="btn-secondary text-sm"><i className="fas fa-save mr-2"></i>Salvar</button>
                                <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm"><i className="fas fa-share-alt mr-2"></i>Partilhar</button>
                            </div>
                        </>
                    ) : ( !isLoading && !error &&
                        <div className="text-center text-gray-500 dark:text-gray-400">
                            <i className="fas fa-scroll fa-3x mb-4"></i>
                            <p>O seu cardápio aparecerá aqui.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default MenuGeneratorPage;