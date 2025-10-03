import React, { useState } from 'react';
import { performAiSearch, generateFormExample } from '../services/geminiService';
import { AISearchResult } from '../types';
import HowToUse from '../components/HowToUse';
import { Type } from '@google/genai';
import FormField from '../components/FormField';
import FormButtonGroup from '../components/FormButtonGroup';

const GoogleSearchAssistantPage: React.FC = () => {
    const [prompt, setPrompt] = useState('Quais são as últimas tendências de marketing digital para este ano?');
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [result, setResult] = useState<AISearchResult | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleFillExample = async () => {
        setExampleLoading(true);
        setError(null);
        const examplePrompt = "Gere uma pergunta de exemplo para um assistente de pesquisa sobre 'o futuro da inteligência artificial no e-commerce'.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                prompt: { type: Type.STRING, description: "Uma pergunta interessante e atual." },
            },
        };
        try {
            const exampleData = await generateFormExample(examplePrompt, schema);
            setPrompt(exampleData.prompt);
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
        setResult(null);
        try {
            const searchResult = await performAiSearch(prompt);
            setResult(searchResult);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao realizar a pesquisa.');
        } finally {
            setIsLoading(false);
        }
    };

    const tutorialSteps = [
        { icon: 'fa-question-circle', title: 'Faça uma Pergunta', description: 'Escreva qualquer pergunta ou tópico que você queira pesquisar.' },
        { icon: 'fa-magic-wand-sparkles', title: 'Pesquise com IA', description: 'A IA irá pesquisar na web em tempo real para encontrar as informações mais relevantes.' },
        { icon: 'fa-check-circle', title: 'Receba Respostas e Fontes', description: 'Obtenha uma resposta completa, juntamente com os links das fontes utilizadas.' }
    ];

    return (
        <section className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Assistente de Pesquisa IA</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Respostas atualizadas e com fontes, com o poder da Pesquisa Google.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Usar o Assistente de Pesquisa" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-blue-500 space-y-6">
                    <FormField
                        name="prompt"
                        label="O que você quer saber?"
                        icon="fa-search"
                        iconColor="text-blue-500"
                        type="textarea"
                        rows={5}
                        value={prompt}
                        onChange={(e) => setPrompt(e.target.value)}
                    />
                   
                    <FormButtonGroup
                        onFillExample={handleFillExample}
                        isExampleLoading={exampleLoading}
                        isSubmitting={isLoading}
                        submitText="Pesquisar com IA"
                        submitIcon="fa-search"
                    />
                </form>

                <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col min-h-[500px] lg:min-h-0">
                    {isLoading && (
                        <div className="flex flex-col items-center justify-center text-center text-[var(--text-secondary)] flex-grow animate-fadeIn">
                            <div className="spinner mb-4"></div>
                            <p className="text-lg font-semibold text-[var(--text-headings)]">A pesquisar na web...</p>
                        </div>
                    )}
                    {error && <div className="flex-grow flex items-center justify-center text-red-500 text-center"><p>Ocorreu um erro: {error}</p></div>}
                    {result ? (
                        <div className="flex-grow flex flex-col w-full animate-fadeIn">
                            <div className="relative flex-grow p-4 bg-white dark:bg-slate-800 rounded-md shadow-inner overflow-y-auto">
                                <p className="text-base text-[var(--text-primary)] whitespace-pre-wrap">{result.text}</p>
                                
                                {result.sources && result.sources.length > 0 && (
                                    <div className="mt-6 pt-4 border-t border-gray-200 dark:border-slate-700">
                                        <h4 className="text-sm font-bold text-[var(--text-headings)] mb-2">Fontes</h4>
                                        <ul className="space-y-2">
                                            {result.sources.map((source, index) => (
                                                <li key={index} className="text-xs">
                                                    <a href={source.uri} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline break-all">
                                                        <i className="fas fa-globe-americas flex-shrink-0"></i>
                                                        <span className="truncate">{source.title || source.uri}</span>
                                                    </a>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                )}
                            </div>
                        </div>
                    ) : ( !isLoading && !error &&
                        <div className="flex-grow flex items-center justify-center text-center text-gray-500 dark:text-gray-400">
                           <div className="flex flex-col items-center">
                             <i className="fab fa-google fa-3x mb-4"></i>
                             <p>Os resultados da sua pesquisa aparecerão aqui.</p>
                           </div>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
};

export default GoogleSearchAssistantPage;