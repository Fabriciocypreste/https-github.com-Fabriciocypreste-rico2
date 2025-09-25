import React, { useState } from 'react';
import { generateVoiceoverScript, generateFormExample } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import BackButton from '../components/BackButton';

const AIVoiceoverGeneratorPage: React.FC = () => {
    const [text, setText] = useState('Bem-vindo à Publixy, a sua plataforma de marketing com IA. Crie conteúdo incrível em segundos.');
    const [voiceStyle, setVoiceStyle] = useState('Profissional e amigável');
    const [isLoading, setIsLoading] = useState(false);
    const [generatedScript, setGeneratedScript] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [exampleLoading, setExampleLoading] = useState(false);

    const handleFillExample = async () => {
        setExampleLoading(true);
        const prompt = "Gere um texto de exemplo curto e criativo para uma narração de um vídeo promocional de um novo aplicativo de viagens.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                text: { type: Type.STRING, description: "Um texto para narração com cerca de 2 frases." },
            },
        };
        try {
            const exampleData = await generateFormExample(prompt, schema);
            setText(exampleData.text);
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
        setGeneratedScript(null);

        try {
            const script = await generateVoiceoverScript(text, voiceStyle);
            setGeneratedScript(script);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar o guião.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleCopy = () => {
        if(generatedScript) {
            navigator.clipboard.writeText(generatedScript);
        }
    };

    const tutorialSteps = [
        { icon: 'fa-keyboard', title: 'Escreva o Texto', description: 'Cole ou escreva o texto que você deseja transformar em locução.' },
        { icon: 'fa-microphone-alt', title: 'Escolha o Estilo', description: "Selecione o tom de voz desejado para a narração, como 'profissional' ou 'casual'." },
        { icon: 'fa-copy', title: 'Gere e Copie', description: 'Obtenha o guião formatado. A geração de áudio MP3 será lançada em breve.' }
    ];

    return (
        <div>
            <BackButton />
            <section id="ai-voiceover-page" className="space-y-12">
                <div className="text-center">
                    <h2 className="text-4xl font-bold text-gray-900">Gerador de Voz com IA</h2>
                    <p className="mt-4 text-gray-600">Crie narrações e locuções com som natural para os seus vídeos.</p>
                </div>

                <HowToUse steps={tutorialSteps} title="Como Gerar uma Locução" />

                <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-white p-8 rounded-lg shadow-md border border-gray-200">
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label htmlFor="voice-text" className="block text-sm font-medium text-gray-700 mb-1">Texto para Narração</label>
                                <textarea id="voice-text" value={text} onChange={(e) => setText(e.target.value)} rows={6} className="w-full light-textarea p-2" required />
                            </div>
                            <div>
                                <label htmlFor="voice-style" className="block text-sm font-medium text-gray-700 mb-1">Estilo da Voz</label>
                                <select id="voice-style" value={voiceStyle} onChange={(e) => setVoiceStyle(e.target.value)} className="w-full light-select p-2">
                                    <option>Profissional e amigável</option>
                                    <option>Entusiasmado e energético</option>
                                    <option>Calmo e relaxante</option>
                                    <option>Sério e informativo</option>
                                    <option>Divertido e casual</option>
                                </select>
                            </div>
                            <div className="flex flex-col sm:flex-row gap-4 !mt-6">
                                <button type="button" onClick={handleFillExample} className="w-full btn-secondary flex-1" disabled={exampleLoading || isLoading}>
                                    {exampleLoading ? <span className="loading-dots">A Ajudar</span> : <><i className="fas fa-lightbulb mr-2"></i>Preencher Exemplo</>}
                                </button>
                                <button type="submit" className="w-full btn-primary flex-1" disabled={isLoading}>
                                    {isLoading ? <span className="loading-dots">A Gerar</span> : 'Gerar Áudio'}
                                </button>
                            </div>
                        </form>
                    </div>
                    <div className="bg-gray-100 p-6 rounded-lg border border-gray-200 flex flex-col justify-between">
                         <div>
                            <h3 className="text-xl font-bold text-gray-800 mb-4">Resultado</h3>
                            {isLoading && <div className="text-center text-gray-500"><p className="loading-dots">A gerar pré-visualização de áudio</p></div>}
                            {error && <div className="text-center text-red-500"><p>{error}</p></div>}
                            
                            {generatedScript && (
                                <div className="bg-white p-4 rounded-md border border-gray-200">
                                    <div className="flex justify-between items-center mb-2">
                                        <p className="text-sm font-semibold text-gray-500">GUIÃO GERADO</p>
                                        <button onClick={handleCopy} className="text-gray-400 hover:text-gray-800" title="Copiar Guião"><i className="fas fa-copy"></i></button>
                                    </div>
                                    <p className="text-gray-700 text-sm whitespace-pre-wrap">{generatedScript}</p>
                                </div>
                            )}
                            
                            {!isLoading && !error && !generatedScript && (
                                 <div className="text-center text-gray-500 py-10">
                                    <i className="fas fa-microphone-alt fa-3x mb-4"></i>
                                    <p>O seu áudio e guião aparecerão aqui.</p>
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

export default AIVoiceoverGeneratorPage;
