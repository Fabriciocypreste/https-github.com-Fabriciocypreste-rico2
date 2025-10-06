import React, { useState } from 'react';
import { productTypes } from '../constants';
import { ImageUpload } from '../types';
import ProductTypeSelector from '../components/ProductTypeSelector';
import MascotBriefingForm from '../components/briefing-forms/MascotBriefingForm';
import LogoBriefingForm from '../components/briefing-forms/LogoBriefingForm';
import MockupBriefingForm from '../components/briefing-forms/MockupBriefingForm';
import { generateImage, generateMockupImage, generateTextSuggestion, urlToImageUpload } from '../services/geminiService';

const MasterPromptGeneratorPage: React.FC = () => {
    const [simpleBriefingData, setSimpleBriefingData] = useState<any>({});
    const [selectedProduct, setSelectedProduct] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [imageUrl, setImageUrl] = useState<string | null>(null);
    const [aiLoadingFields, setAiLoadingFields] = useState<Record<string, boolean>>({});

    const handleAIAssist = async (fieldName: string, fieldLabel: string) => {
        setAiLoadingFields(prev => ({ ...prev, [fieldName]: true }));
        setError(null);
        try {
            const suggestion = await generateTextSuggestion(`Gere uma sugestão criativa e concisa para o campo "${fieldLabel}"`);
            setSimpleBriefingData(prev => ({ ...prev, [fieldName]: suggestion.trim().replace(/^"|"$/g, '') }));
        } catch (err: any) {
            setError(err.message || `Falha ao gerar sugestão para ${fieldLabel}.`);
        } finally {
            setAiLoadingFields(prev => ({ ...prev, [fieldName]: false }));
        }
    };

    const handleGenerate = async () => {
        setIsLoading(true);
        setError(null);
        setImageUrl(null);

        try {
            let finalPrompt: string;
            let url: string;

            switch (selectedProduct) {
                case 'mascot':
                    finalPrompt = `Crie um mascote no estilo ${simpleBriefingData.style}. O mascote é um(a) ${simpleBriefingData.animal} com as cores ${simpleBriefingData.colors} e ${simpleBriefingData.accessories}. O fundo deve ser simples e branco para fácil recorte. Estilo de desenho animado, vetorial, amigável.`;
                    url = await generateImage(finalPrompt, '1:1');
                    setImageUrl(url);
                    break;
                
                case 'logo':
                    finalPrompt = `Crie um logótipo vetorial, minimalista e moderno para a empresa "${simpleBriefingData.companyName}" do ramo de ${simpleBriefingData.industry}. Estilo: ${simpleBriefingData.style}. Cor principal: ${simpleBriefingData.primaryColor}. Ícone: ${simpleBriefingData.icon}. O logótipo deve ter um fundo branco para fácil recorte.`;
                    url = await generateImage(finalPrompt, '1:1');
                    setImageUrl(url);
                    break;

                case 'mockup':
                    if (!simpleBriefingData.logoUrl) {
                        throw new Error("Por favor, forneça um URL do logótipo para aplicar no mockup.");
                    }
                    const logoForMockup = await urlToImageUpload(simpleBriefingData.logoUrl);
                    if (!logoForMockup) {
                        throw new Error("Não foi possível carregar a imagem do URL do logótipo. Verifique se o URL está correto e acessível.");
                    }
                    finalPrompt = `Um mockup de ${simpleBriefingData.productType} ${simpleBriefingData.scene}`;
                    url = await generateMockupImage(finalPrompt, logoForMockup);
                    setImageUrl(url);
                    break;

                default:
                    throw new Error(`A geração para "${selectedProduct}" ainda não está implementada.`);
            }
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro desconhecido durante a geração.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleAction = async (action: 'save' | 'share') => {
        if (!imageUrl) return;
        try {
            const response = await fetch(imageUrl);
            const blob = await response.blob();
            const fileName = `${selectedProduct}_publixy.png`;
            if (action === 'save') {
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a'); a.href = url; a.download = fileName; document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
            } else if (action === 'share' && navigator.share) {
                const file = new File([blob], fileName, { type: blob.type });
                await navigator.share({ title: 'Arte Gerada com Publixy', files: [file] });
            } else { alert('A partilha não é suportada neste navegador.'); }
        } catch (error) { console.error(`Erro ao ${action} a imagem:`, error); }
    };
    
    const handleSelectProduct = (product: string) => {
        const productInfo = productTypes.find(p => p.id === product);
        if (['website', 'landing_page'].includes(product)) {
            alert(`A geração de '${productInfo?.name}' está disponível em sua própria página dedicada no menu "Todas as Ferramentas".`);
            return;
        }

        setSelectedProduct(product);
        setSimpleBriefingData({});
        setImageUrl(null);
        setError(null);
    };
    
    const renderBriefingForm = () => {
        const commonProps = {
            data: simpleBriefingData,
            onChange: setSimpleBriefingData,
            onAIAssist: handleAIAssist,
            aiLoadingFields: aiLoadingFields,
        };
        switch(selectedProduct) {
            case 'mascot': return <MascotBriefingForm {...commonProps} />;
            case 'logo': return <LogoBriefingForm {...commonProps} />;
            case 'mockup': return <MockupBriefingForm {...commonProps} />;
            default:
                return (
                    <div className="text-center text-slate-400 p-8 bg-slate-800/50 rounded-lg">
                        <p>O formulário de briefing para '{selectedProduct}' ainda não está disponível neste Hub.</p>
                        <p>Por enquanto, esta ferramenta está otimizada para Mascote, Logotipo e Mockup.</p>
                    </div>
                );
        }
    };

    return (
        <section className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Hub de Geradores</h2>
                {!selectedProduct && (
                    <p className="mt-4 text-[var(--text-secondary)] max-w-2xl mx-auto">
                        Selecione o que deseja criar. Preencha um briefing rápido e deixe a IA fazer a mágica.
                    </p>
                )}
            </div>
            
            {!selectedProduct ? (
                <ProductTypeSelector onSelect={handleSelectProduct} />
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                    {/* Left Column: Form */}
                    <div className="bg-slate-900/50 p-6 sm:p-8 rounded-2xl shadow-xl border border-white/10 animate-fadeIn">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-xl font-bold text-white capitalize">Briefing para: {selectedProduct.replace(/_/g, ' ')}</h3>
                            <button onClick={() => setSelectedProduct(null)} className="text-sm text-purple-400 hover:text-purple-300"><i className="fas fa-arrow-left mr-2"></i> Alterar</button>
                        </div>
                        {renderBriefingForm()}
                        <div className="text-center mt-8 pt-6 border-t border-slate-700">
                            <button onClick={handleGenerate} className="btn-primary" disabled={isLoading}>{isLoading ? <span className="loading-dots">A Gerar</span> : <><i className="fas fa-magic-wand-sparkles mr-2"></i> Gerar Arte</>}</button>
                        </div>
                    </div>

                    {/* Right Column: Result */}
                    <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0 animate-fadeIn">
                        {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="spinner mb-4"></div><p>A criar a sua arte...</p></div>}
                        {error && <div className="text-center text-red-500 p-4 bg-red-500/10 rounded-lg"><p className="font-bold">Ocorreu um erro:</p><p className="text-sm">{error}</p></div>}
                        {imageUrl ? (
                            <>
                                <img src={imageUrl} alt="Arte gerada" className="max-w-full max-h-[500px] rounded-lg shadow-md" />
                                <div className="flex items-center space-x-2 mt-4">
                                    <button onClick={() => handleAction('save')} className="btn-secondary text-sm"><i className="fas fa-save mr-2"></i>Salvar</button>
                                    <button onClick={() => handleAction('share')} className="bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded-md text-sm"><i className="fas fa-share-alt mr-2"></i>Partilhar</button>
                                </div>
                            </>
                        ) : ( !isLoading && !error &&
                            <div className="text-center text-gray-500 dark:text-gray-400">
                               <i className="fas fa-image fa-3x mb-4"></i>
                               <p>O resultado da sua criação aparecerá aqui.</p>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </section>
    );
};

export default MasterPromptGeneratorPage;