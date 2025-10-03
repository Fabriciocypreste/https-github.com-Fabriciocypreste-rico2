import React, { useState, useRef } from 'react';
import { editImage, generateFormExample } from '../../services/geminiService';
import HowToUse from '../../components/HowToUse';
import { Type } from '@google/genai';

const GenerativeFillTool: React.FC = () => {
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [prompt, setPrompt] = useState('adicione um chapéu de festa no gato');
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [editedImageUrl, setEditedImageUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onload = (event) => {
                setImagePreview(event.target?.result as string);
            };
            reader.readAsDataURL(file);
            setEditedImageUrl(null);
            setError(null);
        }
    };

    const handleFillExample = async () => {
        setExampleLoading(true);
        setError(null);
        const prompt = "Gere um prompt de exemplo criativo para preenchimento generativo. Por exemplo, 'adicione um par de óculos de sol na estátua' ou 'remova as pessoas do fundo'.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                prompt: { type: Type.STRING, description: "Um prompt criativo e curto para preenchimento generativo." },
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

    const handleGenerate = async () => {
        if (!imageFile || !prompt.trim()) {
            setError("Por favor, carregue uma imagem e descreva o que preencher ou alterar.");
            return;
        }
        setIsLoading(true);
        setError(null);
        setEditedImageUrl(null);

        const reader = new FileReader();
        reader.onload = async (event) => {
            const base64String = (event.target?.result as string).split(',')[1];
            if (base64String) {
                try {
                     const url = await editImage(prompt, base64String, imageFile.type);
                     setEditedImageUrl(url);
                } catch (apiErr: any) {
                     setError(apiErr.message || "Ocorreu um erro ao editar a imagem.");
                } finally {
                     setIsLoading(false);
                }
            } else {
                 setError("Não foi possível ler a imagem.");
                 setIsLoading(false);
            }
        };
        reader.onerror = () => {
             setError("Erro ao ler o ficheiro da imagem.");
             setIsLoading(false);
        }
        reader.readAsDataURL(imageFile);
    };
    
    const handleAction = async (action: 'save' | 'share') => {
        if (!editedImageUrl) return;
        
        try {
            const response = await fetch(editedImageUrl);
            const blob = await response.blob();
            const fileName = "imagem_preenchida_publixy.png";
            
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
                    title: 'Imagem com Preenchimento Generativo da Publixy',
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
        { icon: 'fa-upload', title: 'Envie sua Imagem', description: 'Carregue a foto que você deseja modificar.' },
        { icon: 'fa-fill-drip', title: 'Descreva a Alteração', description: 'Escreva o que você quer adicionar, remover ou alterar na imagem.' },
        { icon: 'fa-download', title: 'Baixe o Resultado', description: 'Aguarde a IA processar e, em seguida, salve sua imagem modificada.' }
    ];

    return (
        <div className="space-y-12">
            <div className="text-center">
                {/* FIX: Use theme variables for text colors */}
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Preenchimento Generativo com IA</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Adicione, remova ou modifique partes de uma imagem com comandos de texto.</p>
            </div>
            
            <HowToUse steps={tutorialSteps} title="Como Usar o Preenchimento Generativo" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                {/* Controls */}
                <div className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-cyan-500 space-y-6">
                    <div className="space-y-2">
                         <label className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-upload w-6 text-center text-lg mr-2 text-cyan-500"></i>1. Carregue a sua imagem</label>
                        <div 
                            className="flex justify-center items-center w-full h-48 border-2 border-dashed border-gray-300 dark:border-slate-700 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-black/30"
                            onClick={() => fileInputRef.current?.click()}
                        >
                            {imagePreview ? (
                                <img src={imagePreview} alt="Pré-visualização" className="max-h-full max-w-full rounded-md" />
                            ) : (
                                <div className="text-center text-gray-500 dark:text-gray-400">
                                    <i className="fas fa-cloud-upload-alt text-3xl"></i>
                                    <p className="text-xs mt-2">Clique para carregar</p>
                                </div>
                            )}
                        </div>
                        <input type="file" ref={fileInputRef} accept="image/*" onChange={handleImageUpload} className="hidden" />
                    </div>

                    <div className="space-y-2">
                        <label htmlFor="image-edit-prompt" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-fill-drip w-6 text-center text-lg mr-2 text-cyan-500"></i>2. Descreva o que preencher ou alterar</label>
                        <textarea
                            id="image-edit-prompt"
                            className="w-full form-textarea p-3 text-base"
                            rows={3}
                            placeholder="Ex: adicione um cachorro-quente na mão da pessoa, remova o carro vermelho, transforme o dia em noite..."
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                        ></textarea>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 !mt-8">
                        <button type="button" onClick={handleFillExample} className="w-full btn-secondary flex-1" disabled={exampleLoading || isLoading}>
                            {exampleLoading ? <span className="loading-dots">A Ajudar</span> : <><i className="fas fa-lightbulb mr-2"></i>Preencher Exemplo</>}
                        </button>
                        <button onClick={handleGenerate} className="w-full btn-primary flex-1" disabled={isLoading || !imageFile}>
                            {isLoading ? <span className="loading-dots">A Gerar</span> : <><i className="fas fa-magic-wand-sparkles mr-2"></i>Gerar Imagem</>}
                        </button>
                    </div>
                </div>

                {/* Results */}
                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0">
                    {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A gerar imagem</div><p className="mt-2">Isto pode demorar um momento...</p></div>}
                    {error && <div className="text-center text-red-500"><i className="fas fa-exclamation-triangle fa-2x mb-2"></i><p>{error}</p></div>}
                    {editedImageUrl ? (
                        <div className="text-center space-y-4">
                            <img src={editedImageUrl} alt="Imagem editada" className="max-w-full max-h-[400px] rounded-lg shadow-lg" />
                            <div className="flex items-center justify-center space-x-2">
                                <button onClick={() => handleAction('save')} className="btn-secondary text-sm"><i className="fas fa-save mr-2"></i>Salvar</button>
                                <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm"><i className="fas fa-share-alt mr-2"></i>Partilhar</button>
                            </div>
                        </div>
                    ) : ( !isLoading && !error &&
                        <div className="text-center text-gray-500 dark:text-gray-400">
                            <i className="fas fa-image fa-3x mb-4"></i>
                            <p>O resultado da sua edição aparecerá aqui.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default GenerativeFillTool;
