import React, { useState } from 'react';
import { generateMusicDescription, generateFormExample } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import BackButton from '../components/BackButton';

const AIMusicGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        genre: 'Eletrónica Lo-fi',
        mood: 'Focado e produtivo',
        instruments: 'Sintetizadores suaves, batida de hip-hop e piano elétrico',
    });
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [musicDescription, setMusicDescription] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFillExample = async () => {
        setExampleLoading(true);
        const prompt = "Gere um exemplo criativo para uma música de fundo para um vídeo de viagens de aventura.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                genre: { type: Type.STRING },
                mood: { type: Type.STRING },
                instruments: { type: Type.STRING },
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
        setMusicDescription(null);

        try {
            const description = await generateMusicDescription(formData.mood, formData.genre, formData.instruments);
            setMusicDescription(description);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar a descrição da música.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleCopy = () => {
        if (musicDescription) {
            navigator.clipboard.writeText(musicDescription);
        }
    };

    const tutorialSteps = [
        { icon: 'fa-music', title: 'Defina o Estilo', description: 'Descreva o gênero, sentimento e instrumentos para a sua música.' },
        { icon: 'fa-magic-wand-sparkles', title: 'Gere a Descrição', description: 'A IA criará um prompt detalhado para gerar a música.' },
        { icon: 'fa-copy', title: 'Use a Descrição', description: 'Copie a descrição. A geração de áudio MP3 será lançada em breve.' }
    ];

    return (
        <div>
            <BackButton />
            <section id="ai-music-page" className="space-y-12">
                <div className="text-center">
                    <h2 className="text-4xl font-bold text-gray-900">Gerador de Música com IA</h2>
                    <p className="mt-4 text-gray-600">Crie trilhas sonoras originais e livres de royalties para o seu conteúdo.</p>
                </div>

                <HowToUse steps={tutorialSteps} title="Como Gerar Músicas" />

                <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white p-8 rounded-lg shadow-md border border-gray-200">
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label htmlFor="genre" className="block text-sm font-medium text-gray-700 mb-1">Gênero Musical</label>
                                <input type="text" name="genre" value={formData.genre} onChange={handleChange} className="w-full light-input p-2" required />
                            </div>
                            <div>
                                <label htmlFor="mood" className="block text-sm font-medium text-gray-700 mb-1">Sentimento / Humor</label>
                                <input type="text" name="mood" value={formData.mood} onChange={handleChange} className="w-full light-input p-2" required />
                            </div>
                            <div>
                                <label htmlFor="instruments" className="block text-sm font-medium text-gray-700 mb-1">Instrumentos</label>
                                <input type="text" name="instruments" value={formData.instruments} onChange={handleChange} className="w-full light-input p-2" required />
                            </div>
                             <div className="flex flex-col sm:flex-row gap-4 !mt-8">
                                <button type="button" onClick={handleFillExample} className="w-full btn-secondary flex-1" disabled={exampleLoading || isLoading}>
                                    {exampleLoading ? <span className="loading-dots">A Ajudar</span> : <><i className="fas fa-lightbulb mr-2"></i>Preencher Exemplo</>}
                                </button>
                                <button type="submit" className="w-full btn-primary flex-1" disabled={isLoading}>
                                    {isLoading ? <span className="loading-dots">A Gerar</span> : 'Gerar Música'}
                                </button>
                            </div>
                        </form>
                    </div>
                    <div className="bg-gray-100 p-6 rounded-lg border border-gray-200 flex flex-col justify-between">
                        <div>
                            <h3 className="text-xl font-bold text-gray-800 mb-4">Resultado</h3>
                            {isLoading && <div className="text-center text-gray-500"><p className="loading-dots">A compor a sua faixa</p></div>}
                            {error && <div className="text-center text-red-500"><p>{error}</p></div>}
                            
                            {musicDescription && (
                                 <div className="bg-white p-4 rounded-md border border-gray-200">
                                    <div className="flex justify-between items-center mb-2">
                                        <p className="text-sm font-semibold text-gray-500">DESCRIÇÃO DA MÚSICA</p>
                                        <button onClick={handleCopy} className="text-gray-400 hover:text-gray-800" title="Copiar Descrição"><i className="fas fa-copy"></i></button>
                                    </div>
                                    <p className="text-gray-700 text-sm whitespace-pre-wrap">{musicDescription}</p>
                                </div>
                            )}

                            {!isLoading && !error && !musicDescription && (
                                <div className="text-center text-gray-500 py-10">
                                    <i className="fas fa-music fa-3x mb-4"></i>
                                    <p>A descrição da sua música aparecerá aqui.</p>
                                </div>
                            )}
                        </div>
                         <div className="mt-4 p-4 bg-yellow-100 border border-yellow-300 rounded-lg text-center">
                            <p className="text-yellow-800 text-sm"><i className="fas fa-wrench mr-2"></i>A geração de ficheiros de áudio (.mp3) está em desenvolvimento e será lançada em breve!</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AIMusicGeneratorPage;
