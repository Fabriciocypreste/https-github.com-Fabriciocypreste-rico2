import React, { useState } from 'react';
import { generateGameConcept, generateImage, generateFormExample, generateTextSuggestion } from '../services/geminiService';
import HowToUse from '../components/HowToUse';
import { GameConcept } from '../types';
import { Type } from '@google/genai';
import FormField from '../components/FormField';
import FormButtonGroup from '../components/FormButtonGroup';
import BackButton from '../components/BackButton';

const GameGeneratorPage: React.FC = () => {
    const [formData, setFormData] = useState({
        theme: 'Aventura na Selva com Animais Falantes',
        ageGroup: '5-8',
        players: '2-4',
        gameType: 'Jogo de Tabuleiro',
    });
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [gameConcept, setGameConcept] = useState<GameConcept | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [aiLoadingFields, setAiLoadingFields] = useState<Partial<Record<keyof typeof formData, boolean>>>({});

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleAIAssist = async (fieldName: keyof typeof formData, fieldLabel: string) => {
        setAiLoadingFields(prev => ({ ...prev, [fieldName]: true }));
        try {
            const contextPrompt = `para um jogo infantil do tipo ${formData.gameType}.`;
            const suggestionPrompt = `Gere um exemplo criativo e conciso para o campo de formulário "${fieldLabel}". O contexto é: ${contextPrompt}. A resposta deve ser apenas o texto para o campo, sem aspas.`;
            const suggestion = await generateTextSuggestion(suggestionPrompt);
            setFormData(prev => ({ ...prev, [fieldName]: suggestion.trim().replace(/^"|"$/g, '') }));
        } catch (err) {
            console.error(`AI assist failed for ${String(fieldName)}:`, err);
            setError(`Falha ao gerar sugestão para ${fieldLabel}.`);
        } finally {
            setAiLoadingFields(prev => ({ ...prev, [fieldName]: false }));
        }
    };
    
    const handleFillExample = async () => {
        setExampleLoading(true);
        const prompt = "Gere uma ideia para um jogo de tabuleiro infantil sobre 'piratas em busca de um tesouro'.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                theme: { type: Type.STRING },
                ageGroup: { type: Type.STRING },
                players: { type: Type.STRING },
                gameType: { type: Type.STRING },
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
        setGameConcept(null);
        try {
            const concept = await generateGameConcept(formData);
            const imageUrl = await generateImage(concept.visual_prompt, '1:1', undefined, undefined, ', estilo de ilustração infantil, cores vibrantes, fofo');
            setGameConcept({ ...concept, imageUrl });
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro ao gerar o jogo.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const tutorialSteps = [
        { icon: 'fa-pencil-alt', title: 'Descreva sua Ideia', description: 'Insira o tema do jogo, a faixa etária e o número de jogadores.' },
        { icon: 'fa-magic-wand-sparkles', title: 'Gere o Jogo', description: 'A IA vai criar o nome, objetivo, regras e uma ilustração para o seu jogo.' },
        { icon: 'fa-dice', title: 'Divirta-se!', description: 'Use o conceito para criar seu próprio jogo de tabuleiro ou brincadeira.' }
    ];

    return (
        <div>
            <BackButton />
            <section className="space-y-12">
                <div className="text-center">
                    <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Jogos Infantis</h2>
                    <p className="mt-4 text-[var(--text-secondary)]">Crie conceitos de jogos de tabuleiro e brincadeiras para crianças.</p>
                </div>

                <HowToUse steps={tutorialSteps} title="Como Criar um Jogo" />

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                    <form onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-red-500 space-y-6">
                        <FormField 
                            name="theme" 
                            label="Tema do Jogo" 
                            icon="fa-lightbulb" 
                            iconColor="text-red-500" 
                            type="textarea"
                            rows={3}
                            value={formData.theme} 
                            onChange={handleChange} 
                            onAIAssist={() => handleAIAssist('theme', 'Tema do Jogo')} 
                            isAILoading={aiLoadingFields.theme}
                        />
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                             <FormField
                                name="gameType"
                                label="Tipo de Jogo"
                                icon="fa-dice-d6"
                                iconColor="text-red-500"
                                type="select"
                                value={formData.gameType}
                                onChange={handleChange}
                                options={['Jogo de Tabuleiro', 'Jogo de Cartas', 'Brincadeira ao Ar Livre', 'Jogo de Mímica']}
                            />
                             <FormField 
                                name="ageGroup" 
                                label="Faixa Etária (anos)" 
                                icon="fa-child" 
                                iconColor="text-red-500" 
                                value={formData.ageGroup} 
                                onChange={handleChange} 
                                placeholder="Ex: 5-8"
                                onAIAssist={() => handleAIAssist('ageGroup', 'Faixa Etária')} 
                                isAILoading={aiLoadingFields.ageGroup}
                            />
                        </div>
                         <FormField 
                            name="players" 
                            label="Nº de Jogadores" 
                            icon="fa-users" 
                            iconColor="text-red-500" 
                            value={formData.players} 
                            onChange={handleChange} 
                            placeholder="Ex: 2-4"
                            onAIAssist={() => handleAIAssist('players', 'Nº de Jogadores')} 
                            isAILoading={aiLoadingFields.players}
                        />
                        <FormButtonGroup onFillExample={handleFillExample} isExampleLoading={exampleLoading} isSubmitting={isLoading} submitText="Gerar Jogo" submitIcon="fa-magic-wand-sparkles" />
                    </form>
                    <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0">
                        {isLoading && <div className="text-center text-gray-500 dark:text-gray-400"><div className="loading-dots text-2xl">A inventar um jogo...</div></div>}
                        {error && <div className="text-center text-red-500"><p>Ocorreu um erro: {error}</p></div>}
                        {gameConcept ? (
                            <div className="w-full text-left bg-white/75 dark:bg-slate-900/50 p-6 rounded-lg animate-fadeInUp">
                                <h3 className="text-2xl font-bold text-center text-purple-600 dark:text-purple-400 mb-4">{gameConcept.name}</h3>
                                {gameConcept.imageUrl && <img src={gameConcept.imageUrl} alt={`Ilustração para ${gameConcept.name}`} className="w-full h-48 object-cover rounded-md mb-4" />}
                                
                                <div className="space-y-4 text-sm">
                                    <div>
                                        <h4 className="font-bold text-[var(--text-headings)]">História:</h4>
                                        <p className="text-[var(--text-secondary)] italic">{gameConcept.backstory}</p>
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-[var(--text-headings)]">Objetivo:</h4>
                                        <p className="text-[var(--text-secondary)]">{gameConcept.objective}</p>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <h4 className="font-bold text-[var(--text-headings)]">Componentes:</h4>
                                            <ul className="list-disc list-inside text-[var(--text-secondary)] whitespace-pre-line">
                                                {gameConcept.components.split('\n').map((item, i) => item.trim() && <li key={i}>{item.trim()}</li>)}
                                            </ul>
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-[var(--text-headings)]">Regras:</h4>
                                            <ul className="list-disc list-inside text-[var(--text-secondary)] whitespace-pre-line">
                                                {gameConcept.rules.split('\n').map((rule, i) => rule.trim() && <li key={i}>{rule.trim()}</li>)}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ) : ( !isLoading && !error &&
                            <div className="text-center text-gray-500 dark:text-gray-400">
                               <i className="fas fa-gamepad fa-3x mb-4"></i>
                               <p>O conceito do seu jogo aparecerá aqui.</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default GameGeneratorPage;