import React, { useState } from 'react';
import { generateImage, generateFormExample } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import ImageBrandingOptions, { ImageUpload } from '../components/ImageBrandingOptions';

const NotepadAndEnvelopeGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        type: 'Bloco de Notas',
        companyName: 'InovaTech Solutions',
        logoDescription: 'logótipo com um ícone de cérebro e circuitos',
        style: 'Moderno e corporativo, com detalhes em azul',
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
        const prompt = "Gere um exemplo criativo para um envelope de uma empresa de advocacia chamada 'Justiça & Lei'.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                companyName: { type: Type.STRING },
                logoDescription: { type: Type.STRING },
                style: { type: Type.STRING },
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
            const aspectRatio = formData.type === 'Envelope' ? '16:9' : '3:4';
            const prompt = `Crie um design para um ${formData.type}. O design deve ser ${formData.style} e incluir o nome da empresa "${formData.companyName}" e um ${formData.logoDescription}. O layout deve ser limpo e profissional.`;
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
            const fileName = "design_papelaria_publixy.jpg";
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
        { icon: 'fa-pencil-alt', title: 'Defina o Produto', description: 'Escolha entre bloco de notas ou envelope e descreva sua empresa e logótipo.' },
        { icon: 'fa-palette', title: 'Descreva o Estilo', description: 'Detalhe o estilo visual que você deseja para a sua papelaria corporativa.' },
        { icon: 'fa-download', title: 'Gere e Baixe', description: 'Clique para gerar e baixe o design pronto para impressão.' }
    ];

    return (
        <section className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Blocos de Notas e Envelopes</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Crie designs de papelaria corporativa personalizados.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Criar sua Papelaria" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-stone-500 space-y-6">
                    <div className="space-y-2">
                       <label htmlFor="type" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-box-open w-6 text-center text-lg mr-2 text-stone-500"></i>Tipo de Produto</label>
                       <select id="type" name="type" value={formData.type} onChange={handleChange} className="w-full form-select p-3">
                           <option>Bloco de Notas</option>
                           <option>Envelope</option>
                       </select>
                    </div>
                     <div className="space-y-2">
                        <label htmlFor="companyName" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-building w-6 text-center text-lg mr-2 text-stone-500"></i>Nome da Empresa</label>
                        <input type="text" id="companyName" name="companyName" value={formData.companyName} onChange={handleChange} className="w-full form-input p-3" required />
                    </div>
                     <div className="space-y-2">
                        <label htmlFor="logoDescription" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-lightbulb w-6 text-center text-lg mr-2 text-stone-500"></i>Descrição do Logótipo</label>
                        <input type="text" id="logoDescription" name="logoDescription" value={formData.logoDescription} onChange={handleChange} className="w-full form-input p-3" required />
                    </div>
                     <div className="space-y-2">
                        <label htmlFor="style" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-palette w-6 text-center text-lg mr-2 text-stone-500"></i>Estilo Visual</label>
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
                           <i className="fas fa-sticky-note fa-3x mb-4"></i>
                           <p>O seu design aparecerá aqui.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default NotepadAndEnvelopeGeneratorPage;
