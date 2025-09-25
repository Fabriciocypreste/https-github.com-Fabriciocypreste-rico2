import React, { useState, useRef } from 'react';
import { generateVirtualTryOn } from '../services/geminiService';
import HowToUse from '../components/HowToUse';

interface ImageUpload {
    base64: string;
    mimeType: string;
    previewUrl: string;
}

const VirtualTryOnPage: React.FC = () => {
    const [personImage, setPersonImage] = useState<ImageUpload | null>(null);
    const [clothingImage, setClothingImage] = useState<ImageUpload | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [resultUrl, setResultUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const personInputRef = useRef<HTMLInputElement>(null);
    const clothingInputRef = useRef<HTMLInputElement>(null);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, type: 'person' | 'clothing') => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const result = event.target?.result as string;
                const fileData = {
                    base64: result.split(',')[1],
                    mimeType: file.type,
                    previewUrl: result,
                };
                if (type === 'person') {
                    setPersonImage(fileData);
                } else {
                    setClothingImage(fileData);
                }
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async () => {
        if (!personImage || !clothingImage) {
            setError("Por favor, carregue a foto da pessoa e da roupa.");
            return;
        }
        setIsLoading(true);
        setError(null);
        setResultUrl(null);
        try {
            const url = await generateVirtualTryOn(personImage, clothingImage);
            setResultUrl(url);
        } catch (err: any) {
            setError(err.message || "Ocorreu um erro ao gerar a pré-visualização.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleAction = async (action: 'save' | 'share') => {
        if (!resultUrl) return;
        try {
            const response = await fetch(resultUrl);
            const blob = await response.blob();
            const fileName = "provador_virtual_publixy.png";
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = fileName; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: 'image/png' });
                await navigator.share({ title: 'Provador Virtual com Publixy', files: [file] });
            } else { alert('A partilha não é suportada neste navegador.'); }
        } catch (error) { console.error(`Erro ao ${action} a imagem:`, error); }
    };
    
    const UploadBox: React.FC<{
        title: string;
        image: ImageUpload | null;
        onUploadClick: () => void;
    }> = ({ title, image, onUploadClick }) => (
        <div className="text-center space-y-2">
            <h3 className="font-semibold text-[var(--text-headings)]">{title}</h3>
            <div
                onClick={onUploadClick}
                className="w-full h-64 bg-gray-100 dark:bg-black/20 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300 dark:border-slate-700 cursor-pointer hover:bg-gray-200 dark:hover:bg-black/30"
            >
                {image ? (
                    <img src={image.previewUrl} alt="Pré-visualização" className="max-h-full max-w-full object-contain" />
                ) : (
                    <div className="text-gray-500">
                        <i className="fas fa-upload text-3xl"></i>
                        <p className="mt-2 text-sm">Carregar Imagem</p>
                    </div>
                )}
            </div>
        </div>
    );

    const tutorialSteps = [
        { icon: 'fa-user', title: 'Carregue sua Foto', description: 'Faça o upload de uma foto sua de corpo inteiro ou da cintura para cima.' },
        { icon: 'fa-tshirt', title: 'Carregue a Roupa', description: 'Faça o upload de uma foto da peça de roupa com um fundo simples.' },
        { icon: 'fa-magic-wand-sparkles', title: 'Veja a Mágica', description: 'Clique para gerar e veja como a roupa ficaria em si.' }
    ];

    return (
        <section className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Provador Virtual com IA</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Envie uma foto sua e uma da roupa para ver como fica em si.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Usar o Provador Virtual" />

            <div className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-pink-500 space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <UploadBox title="1. Foto da Pessoa" image={personImage} onUploadClick={() => personInputRef.current?.click()} />
                    <UploadBox title="2. Foto da Roupa" image={clothingImage} onUploadClick={() => clothingInputRef.current?.click()} />
                    <input type="file" ref={personInputRef} accept="image/*" onChange={(e) => handleImageUpload(e, 'person')} className="hidden" />
                    <input type="file" ref={clothingInputRef} accept="image/*" onChange={(e) => handleImageUpload(e, 'clothing')} className="hidden" />
                </div>
                <div className="text-center">
                    <button onClick={handleSubmit} className="btn-primary" disabled={isLoading || !personImage || !clothingImage}>
                        {isLoading ? <span className="loading-dots">A Gerar</span> : <><i className="fas fa-magic-wand-sparkles mr-2"></i>Gerar Pré-visualização</>}
                    </button>
                </div>
            </div>

            <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0">
                {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A vestir a roupa...</div><p className="text-sm mt-2">Isto pode demorar um momento.</p></div>}
                {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                {resultUrl ? (
                    <>
                        <img src={resultUrl} alt="Resultado do provador virtual" className="max-w-full max-h-[500px] rounded-lg shadow-md" />
                        <div className="flex items-center space-x-2 mt-4">
                            <button onClick={() => handleAction('save')} className="btn-secondary text-sm">Salvar</button>
                            <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm">Partilhar</button>
                        </div>
                    </>
                ) : ( !isLoading && !error &&
                    <div className="text-center text-gray-500 dark:text-gray-400">
                       <i className="fas fa-tshirt fa-3x mb-4"></i>
                       <p>O resultado aparecerá aqui.</p>
                    </div>
                )}
            </div>
        </section>
    );
};

export default VirtualTryOnPage;