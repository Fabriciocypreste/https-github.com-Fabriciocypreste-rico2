import React, { useState, useRef } from 'react';
import { editImage } from '../../services/geminiService';
import HowToUse from '../../components/HowToUse';

interface ImageUpload {
    base64: string;
    mimeType: string;
    previewUrl: string;
}

const designStyles = [
    "Moderno", "Minimalista", "Industrial", "Escandinavo", "Rústico", 
    "Boêmio", "Costeiro", "Art Déco", "Contemporâneo", "Tradicional", 
    "Zen Japonês", "Vintage", "Tropical", "Futurista", "Gótico"
];

const InteriorDesignerPage: React.FC = () => {
    const [roomImage, setRoomImage] = useState<ImageUpload | null>(null);
    const [selectedStyle, setSelectedStyle] = useState<string>(designStyles[0]);
    const [isLoading, setIsLoading] = useState(false);
    const [resultUrl, setResultUrl] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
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
                setRoomImage(fileData);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async () => {
        if (!roomImage) {
            setError("Por favor, carregue uma imagem do seu espaço.");
            return;
        }
        setIsLoading(true);
        setError(null);
        setResultUrl(null);

        const prompt = `Aja como um designer de interiores especialista. Redecore o ambiente da imagem fornecida no estilo de design '${selectedStyle}'. É crucial que a estrutura arquitetônica do cômodo (paredes, janelas, portas, teto, piso) seja preservada. Altere apenas os móveis, a paleta de cores, a iluminação e os objetos de decoração para refletir o novo estilo de forma fotorrealista.`;

        try {
            const url = await editImage(prompt, roomImage.base64, roomImage.mimeType);
            setResultUrl(url);
        } catch (err: any) {
            setError(err.message || "Ocorreu um erro ao redesenhar o espaço.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleAction = async (action: 'save' | 'share') => {
        if (!resultUrl) return;
        try {
            const response = await fetch(resultUrl);
            const blob = await response.blob();
            const fileName = "design_interior_publixy.png";
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url; a.download = fileName; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: 'image/png' });
                await navigator.share({ title: 'Design de Interiores Gerado com Publixy', files: [file] });
            } else { alert('A partilha não é suportada neste navegador.'); }
        } catch (error) { console.error(`Erro ao ${action} a imagem:`, error); }
    };

    const tutorialSteps = [
        { icon: 'fa-upload', title: 'Carregue a Foto', description: 'Faça o upload de uma foto do seu espaço (quarto, sala, etc.).' },
        { icon: 'fa-list-alt', title: 'Escolha um Estilo', description: 'Selecione um dos estilos de design da lista.' },
        { icon: 'fa-magic-wand-sparkles', title: 'Veja a Transformação', description: 'Clique para gerar e veja a IA reinventar o seu espaço.' }
    ];

    const UploadBox: React.FC<{
        title: string;
        image: ImageUpload | null;
        onUploadClick: () => void;
    }> = ({ title, image, onUploadClick }) => (
        <div className="space-y-2">
            <h3 className="font-semibold text-sm text-center text-[var(--text-secondary)]">{title}</h3>
            <div
                onClick={onUploadClick}
                className="w-full h-64 bg-gray-100 dark:bg-black/20 rounded-lg flex items-center justify-center border-2 border-dashed border-gray-300 dark:border-slate-700 cursor-pointer hover:bg-gray-200 dark:hover:bg-black/30 transition-colors"
            >
                {image ? (
                    <img src={image.previewUrl} alt="Pré-visualização do espaço" className="max-h-full max-w-full object-contain p-2" />
                ) : (
                    <div className="text-gray-500 text-center">
                        <i className="fas fa-upload text-3xl"></i>
                        <p className="mt-2 text-sm">Carregar Imagem</p>
                    </div>
                )}
            </div>
        </div>
    );

    return (
        <section className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Designer de Interiores com IA</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Reinvente qualquer espaço. Envie uma foto e escolha um novo estilo.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Redesenhar seu Espaço" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <div className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-orange-500 space-y-6">
                    <UploadBox title="1. Carregue a Foto do seu Espaço" image={roomImage} onUploadClick={() => fileInputRef.current?.click()} />
                    <input type="file" ref={fileInputRef} accept="image/*" onChange={handleImageUpload} className="hidden" />
                    <p className="text-xs text-center text-[var(--text-secondary)] -mt-2">Dica: Você também pode carregar um esboço ou planta baixa para transformá-lo num design fotorrealista.</p>
                    
                    <div className="space-y-2">
                        <label htmlFor="designStyle" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]">
                            <i className="fas fa-palette w-6 text-center text-lg mr-2 text-orange-500"></i>
                            2. Escolha o Estilo de Design
                        </label>
                        <select
                            id="designStyle"
                            value={selectedStyle}
                            onChange={(e) => setSelectedStyle(e.target.value)}
                            className="w-full form-select p-3 text-base"
                        >
                            {designStyles.map(style => (
                                <option key={style} value={style}>{style}</option>
                            ))}
                        </select>
                    </div>
                    
                    <button onClick={handleSubmit} className="w-full btn-primary !mt-8" disabled={isLoading || !roomImage}>
                        {isLoading ? <span className="loading-dots">A Redesenhar</span> : <><i className="fas fa-magic-wand-sparkles mr-2"></i>Redesenhar Espaço</>}
                    </button>
                </div>

                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0">
                    {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A IA está redesenhando...</div><p className="text-sm mt-2">Isto pode demorar um momento.</p></div>}
                    {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                    {resultUrl ? (
                        <div className="text-center">
                            <img src={resultUrl} alt="Espaço redesenhado" className="max-w-full max-h-[500px] rounded-lg shadow-md" />
                            <div className="flex items-center space-x-2 mt-4">
                                <button onClick={() => handleAction('save')} className="btn-secondary text-sm">Salvar</button>
                                <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm">Partilhar</button>
                            </div>
                        </div>
                    ) : ( !isLoading && !error &&
                        <div className="text-center text-gray-500 dark:text-gray-400">
                           <i className="fas fa-couch fa-3x mb-4"></i>
                           <p>O seu espaço redesenhado aparecerá aqui.</p>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default InteriorDesignerPage;