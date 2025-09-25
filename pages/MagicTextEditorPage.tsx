import React, { useState } from 'react';
import { generateMagicText, generateFormExample } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';

const contentTypes = [
    "Ideias (Brainstorm)",
    "Esboço de Post de Blog",
    "Legendas para Redes Sociais",
    "Lista Simples (5 itens)",
    "Parágrafo sobre o tema",
    "E-mail curto",
    "Tweet"
];

const MagicTextEditorPage: React.FC = () => {
    const [prompt, setPrompt] = useState('Dicas para melhorar a produtividade no trabalho remoto');
    const [contentType, setContentType] = useState(contentTypes[0]);
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [generatedText, setGeneratedText] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleFillExample = async () => {
        setExampleLoading(true);
        setError(null);
        const examplePrompt = "Gere um prompt de exemplo para o tipo de conteúdo: 'Legendas para Redes Sociais' sobre o lançamento de um novo café especial.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                prompt: { type: Type.STRING, description: "Um prompt criativo e curto." },
            },
        };
        try {
            const exampleData = await generateFormExample(examplePrompt, schema);
            setPrompt(exampleData.prompt);
            setContentType("Legendas para Redes Sociais");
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
        setGeneratedText(null);
        try {
            const result = await generateMagicText(prompt, contentType);
            setGeneratedText(result);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar o texto.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const handleCopy = () => {
        if (!generatedText) return;
        navigator.clipboard.writeText(generatedText)
            .then(() => alert('Texto copiado para a área de transferência!'))
            .catch(err => console.error('Falha ao copiar:', err));
    };

    const tutorialSteps = [
        { icon: 'fa-pencil-alt', title: 'Escreva um Prompt', description: 'Comece com uma ideia, tópico ou pergunta para a IA.' },
        { icon: 'fa-list-ul', title: 'Escolha o Formato', description: 'Selecione o tipo de conteúdo que você precisa, como um esboço de blog ou legendas.' },
        { icon: 'fa-magic', title: 'Gere o Texto', description: 'Clique para gerar e veja o texto aparecer em segundos, pronto para ser usado.' }
    ];

    return (
        <section className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Editor de Texto Mágico</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Gere rascunhos, ideias, legendas e muito mais a partir de um simples prompt.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Usar o Editor Mágico" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-purple-500 space-y-6">
                    <div className="space-y-2">
                        <label htmlFor="prompt" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-pencil-alt w-6 text-center text-lg mr-2 text-purple-500"></i>1. Sobre o que você quer escrever?</label>
                        <textarea id="prompt" value={prompt} onChange={(e) => setPrompt(e.target.value)} rows={5} className="w-full form-textarea p-3 text-base" required />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="contentType" className="flex items-center text-sm font-semibold text-[var(--text-secondary)]"><i className="fas fa-list-ul w-6 text-center text-lg mr-2 text-purple-500"></i>2. Qual tipo de conteúdo você precisa?</label>
                        <select id="contentType" value={contentType} onChange={(e) => setContentType(e.target.value)} className="w-full form-select p-3 text-base">
                            {contentTypes.map(type => <option key={type} value={type}>{type}</option>)}
                        </select>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4 !mt-8">
                        <button type="button" onClick={handleFillExample} className="w-full btn-secondary flex-1" disabled={exampleLoading || isLoading}>
                            {exampleLoading ? <span className="loading-dots">A Ajudar</span> : <><i className="fas fa-lightbulb mr-2"></i>Preencher Exemplo</>}
                        </button>
                        <button type="submit" className="w-full btn-primary flex-1" disabled={isLoading}>
                            {isLoading ? <span className="loading-dots">A Gerar</span> : <><i className="fas fa-magic mr-2"></i>Gerar Texto Mágico</>}
                        </button>
                    </div>
                </form>

                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col min-h-[500px] lg:min-h-0">
                    {isLoading && <div className="flex-grow flex items-center justify-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A IA está a escrever...</div></div>}
                    {error && <div className="flex-grow flex items-center justify-center text-red-500 text-center"><p>Ocorreu um erro: {error}</p></div>}
                    {generatedText ? (
                        <div className="flex-grow flex flex-col w-full">
                            <div className="relative flex-grow">
                                <textarea
                                    readOnly
                                    value={generatedText}
                                    className="w-full h-full p-4 form-textarea bg-white dark:bg-slate-800 text-base"
                                    rows={15}
                                />
                                <button onClick={handleCopy} className="absolute top-2 right-2 btn-secondary !p-2 !text-xs" title="Copiar Texto">
                                    <i className="fas fa-copy"></i>
                                </button>
                            </div>
                        </div>
                    ) : ( !isLoading && !error &&
                        <div className="flex-grow flex items-center justify-center text-center text-gray-500 dark:text-gray-400">
                           <div className="flex flex-col items-center">
                             <i className="fas fa-magic fa-3x mb-4"></i>
                             <p>O seu texto mágico aparecerá aqui.</p>
                           </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default MagicTextEditorPage;