import React, { useState } from 'react';
import { editImage, generateFormExample } from '../../services/geminiService';
import HowToUse from '../../components/HowToUse';
import { Type } from '@google/genai';

const ObjectRemoverTool: React.FC = () => {
    const [imageBase64, setImageBase64] = useState<string | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [prompt, setPrompt] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [resultUrl, setResultUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const result = event.target?.result as string;
                setImagePreview(result);
                setImageBase64(result.split(',')[1]);
                setResultUrl(null);
                setError(null);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleFillExample = async () => {
        setExampleLoading(true);
        setError(null);
        const prompt = "Gere um exemplo do que remover de uma imagem. Por exemplo, 'o carro vermelho no fundo' ou 'a pessoa de chapéu'.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                prompt: { type: Type.STRING, description: "Uma descrição curta de um objeto para remover." },
            },
        };
        try {
            const exampleData = await generateFormExample(prompt, schema);
            setPrompt(exampleData.prompt);
        } catch (err) {
            console.error(err);
            setError("Não foi possível gerar um exemplo.");
        } finally {
            setExampleLoading(false);
        }
    };

    const handleRemove = async () => {
        if (!imageBase64 || !prompt.trim()) {
            setError("Por favor, carregue uma imagem e descreva o que remover.");
            return;
        }
        setIsLoading(true);
        setError(null);
        setResultUrl(null);

        try {
            // A instrução "remova" é adicionada para dar mais clareza à IA
            const finalPrompt = `remova da imagem: ${prompt}`;
            const url = await editImage(finalPrompt, imageBase64);
            setResultUrl(url);
        } catch (err: any) {
            setError(err.message || "Ocorreu um erro ao remover o objeto.");
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleAction = async (action: 'save' | 'share') => {
        if (!resultUrl) return;
        
        try {
            const response = await fetch(resultUrl);
            const blob = await response.blob();
            const fileName = "imagem_editada_publixy.png";
            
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
                const file = new File([blob], fileName, { type: 'image/png' });
                await navigator.share({
                    title: 'Imagem Editada com Publixy',
                    files: [file],
                });
            } else if (action === 'share') {
                alert('A partilha não é suportada neste navegador.');
            }
        } catch (error) {
            console.error(`Erro ao ${action} a imagem:`, error);
        }
    };

    const tutorialSteps = [
        { icon: 'fa-upload', title: 'Carregue a Imagem', description: 'Faça o upload da foto que contém o objeto indesejado.' },
        { icon: 'fa-eye-slash', title: 'Descreva o Objeto', description: "Escreva o que você deseja remover da imagem (ex: 'a pessoa de vermelho')." },
        { icon: 'fa-download', title: 'Baixe a Imagem Limpa', description: 'Salve sua foto editada sem o objeto que você removeu.' }
    ];

    return (
        <div className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Removedor de Objetos</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Apague objetos ou imperfeições indesejadas de fotos.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Remover Objetos" />

            <div className="bg-[var(--bg-secondary)] p-8 rounded-lg shadow-md border border-[var(--border-primary)]">
                <h3 className="text-2xl font-bold mb-6 text-center text-[var(--text-headings)]">Área de Edição</h3>
                <div className="max-w-4xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                        <div>
                            <label htmlFor="obj-remover-upload" className="block text-sm font-medium text-[var(--text-primary)] mb-2">1. Carregue a sua imagem</label>
                            <input type="file" id="obj-remover-upload" accept="image/*" onChange={handleImageUpload} className="w-full text-sm text-[var(--text-secondary)] file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-purple-100 file:text-purple-700 hover:file:bg-purple-200" />
                            <div className="mt-4 min-h-[256px] bg-[var(--bg-tertiary)] rounded-lg flex items-center justify-center">
                                {imagePreview ? (
                                    <img src={imagePreview} alt="Pré-visualização" className="max-h-64 rounded-lg" />
                                ) : (
                                    <p className="text-[var(--text-secondary)]">Pré-visualização da imagem.</p>
                                )}
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="obj-remover-prompt" className="block text-sm font-medium text-[var(--text-primary)]">2. Descreva o que remover</label>
                                <textarea
                                    id="obj-remover-prompt"
                                    className="w-full form-textarea p-2 mt-2"
                                    rows={3}
                                    placeholder="Ex: a pessoa de camisa vermelha, o carro no fundo, o logótipo da t-shirt"
                                    value={prompt}
                                    onChange={(e) => setPrompt(e.target.value)}
                                ></textarea>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-4">
                                <button type="button" onClick={handleFillExample} className="w-full btn-secondary flex-1" disabled={exampleLoading || isLoading}>
                                    {exampleLoading ? <span className="loading-dots">A Ajudar</span> : <><i className="fas fa-lightbulb mr-2"></i>Preencher Exemplo</>}
                                </button>
                                <button onClick={handleRemove} className="w-full btn-primary flex-1" disabled={isLoading || !prompt.trim()}>
                                    {isLoading ? <span className="loading-dots">A Remover</span> : 'Remover Objeto'}
                                </button>
                            </div>
                            <div className="mt-4 min-h-[256px] bg-[var(--bg-tertiary)] rounded-lg flex flex-col items-center justify-center p-2">
                                {isLoading && <p className="text-[var(--text-secondary)] loading-dots">A processar a imagem</p>}
                                {error && <p className="text-red-500 text-center">{error}</p>}
                                {resultUrl && (
                                    <>
                                        <img src={resultUrl} alt="Imagem com objeto removido" className="max-h-64 rounded-lg" />
                                        <div className="flex items-center space-x-2 mt-4">
                                            <button onClick={() => handleAction('save')} className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-md text-sm flex items-center">
                                                <i className="fas fa-save mr-2"></i>Salvar
                                            </button>
                                            <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm flex items-center">
                                                <i className="fas fa-share-alt mr-2"></i>Partilhar
                                            </button>
                                        </div>
                                    </>
                                )}
                                {!isLoading && !error && !resultUrl && <p className="text-[var(--text-secondary)]">O resultado aparecerá aqui.</p>}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ObjectRemoverTool;
