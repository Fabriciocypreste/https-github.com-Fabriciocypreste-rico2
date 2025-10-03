import React, { useState } from 'react';
import { editImage } from '../../services/geminiService';
import HowToUse from '../../components/HowToUse';

const BackgroundRemoverTool: React.FC = () => {
    const [imageBase64, setImageBase64] = useState<string | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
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
                setResultUrl(null); // Reset result on new image upload
                setError(null);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleRemoveBackground = async () => {
        if (!imageBase64) {
            setError("Por favor, carregue uma imagem primeiro.");
            return;
        }
        setIsLoading(true);
        setError(null);
        setResultUrl(null);

        try {
            const prompt = "remova o fundo da imagem, mantendo o sujeito principal com alta qualidade e bordas limpas. O fundo deve ser transparente.";
            const url = await editImage(prompt, imageBase64);
            setResultUrl(url);
        } catch (err: any) {
            setError(err.message || "Ocorreu um erro ao remover o fundo.");
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleAction = async (action: 'save' | 'share') => {
        if (!resultUrl) return;
        
        try {
            const response = await fetch(resultUrl);
            const blob = await response.blob();
            const fileName = "imagem_sem_fundo_publixy.png";
            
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
                    title: 'Imagem Sem Fundo com Publixy',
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
        { icon: 'fa-upload', title: 'Carregue a Imagem', description: 'Faça o upload da foto da qual você deseja remover o fundo.' },
        { icon: 'fa-eraser', title: 'Remova com Um Clique', description: "Clique no botão 'Remover Fundo' e a IA fará o resto." },
        { icon: 'fa-download', title: 'Baixe a Imagem', description: 'Salve sua nova imagem com fundo transparente (PNG).' }
    ];

    return (
        <div className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Removedor de Fundo</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Remova fundos de imagens com precisão de IA.</p>
            </div>
            
            <HowToUse steps={tutorialSteps} title="Como Remover Fundos" />

            <div className="bg-[var(--bg-secondary)] p-8 rounded-lg shadow-md border border-[var(--border-primary)]">
                <h3 className="text-2xl font-bold mb-6 text-center text-[var(--text-headings)]">Área de Edição</h3>
                <div className="max-w-4xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                        <div>
                            <label htmlFor="bg-remover-upload" className="block text-sm font-medium text-[var(--text-primary)] mb-2">1. Carregue a sua imagem</label>
                            <input type="file" id="bg-remover-upload" accept="image/*" onChange={handleImageUpload} className="w-full text-sm text-[var(--text-secondary)] file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-purple-100 file:text-purple-700 hover:file:bg-purple-200" />
                            <div className="mt-4 min-h-[256px] bg-[var(--bg-tertiary)] rounded-lg flex items-center justify-center">
                                {imagePreview ? (
                                    <img src={imagePreview} alt="Pré-visualização" className="max-h-64 rounded-lg" />
                                ) : (
                                    <p className="text-[var(--text-secondary)]">Pré-visualização da imagem.</p>
                                )}
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="text-center">
                                <p className="text-sm text-[var(--text-secondary)] mb-4">2. Clique no botão para remover o fundo.</p>
                                <button onClick={handleRemoveBackground} className="w-full btn-primary" disabled={isLoading || !imagePreview}>
                                    {isLoading ? <span className="loading-dots">A Processar</span> : 'Remover Fundo'}
                                </button>
                            </div>
                            <div className="mt-4 min-h-[256px] bg-[var(--bg-tertiary)] rounded-lg flex flex-col items-center justify-center p-2">
                                {isLoading && <p className="text-[var(--text-secondary)] loading-dots">A remover o fundo</p>}
                                {error && <p className="text-red-500 text-center">{error}</p>}
                                {resultUrl && (
                                    <>
                                        <img src={resultUrl} alt="Imagem com fundo removido" className="max-h-64 rounded-lg" />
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

export default BackgroundRemoverTool;
