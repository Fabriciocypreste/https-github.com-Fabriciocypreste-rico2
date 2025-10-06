import React, { useState, useRef } from 'react';
import { generatePostSuggestions, generateFormExample, generateTextSuggestion } from '../services/geminiService';
// FIX: Changed import to a relative path.
import { PostSuggestion, ImageUpload } from '../types';
import HowToUse from '../components/HowToUse';
import ImageBrandingOptions from '../components/ImageBrandingOptions';
import { Type } from '@google/genai';
import FormField from '../components/FormField';
import FormButtonGroup from '../components/FormButtonGroup';

const PostSuggestionGeneratorPage: React.FC = () => {
    const [subject, setSubject] = useState('Marketing digital para iniciantes');
    const [numberOfPosts, setNumberOfPosts] = useState(3);
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [suggestions, setSuggestions] = useState<PostSuggestion[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [referenceImage, setReferenceImage] = useState<ImageUpload | null>(null);
    const [logoImage, setLogoImage] = useState<ImageUpload | null>(null);
    const [isAiLoading, setIsAiLoading] = useState(false);

    const handleAIAssist = async () => {
        setIsAiLoading(true);
        try {
            const suggestionPrompt = `Gere uma ideia criativa de assunto para uma série de posts em redes sociais. Seja conciso e inspirador.`;
            const suggestion = await generateTextSuggestion(suggestionPrompt, referenceImage ?? undefined, logoImage ?? undefined);
            setSubject(suggestion.trim().replace(/^"|"$/g, ''));
        } catch (err) {
            console.error(`AI assist failed for subject:`, err);
            setError(`Falha ao gerar sugestão de assunto.`);
        } finally {
            setIsAiLoading(false);
        }
    };

    const handleFillExample = async () => {
        setExampleLoading(true);
        const prompt = "Gere um assunto de exemplo para sugestões de posts sobre 'viagens de mochila pela América do Sul'.";
        const schema = {
            type: Type.OBJECT,
            properties: {
                subject: { type: Type.STRING },
            },
        };
        try {
            const exampleData = await generateFormExample(prompt, schema, referenceImage ?? undefined, undefined, logoImage ?? undefined);
            setSubject(exampleData.subject);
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
        setSuggestions([]);

        try {
            const results = await generatePostSuggestions(subject, numberOfPosts, referenceImage ?? undefined);
            setSuggestions(results);
        } catch (err: any) {
            setError(err.message || 'Ocorreu um erro desconhecido.');
        } finally {
            setIsLoading(false);
        }
    };

    const handleCopy = (text: string) => {
        navigator.clipboard.writeText(text);
    };

    const tutorialSteps = [
        { icon: 'fa-lightbulb', title: 'Defina o Assunto', description: 'Escreva sobre qual tema você deseja sugestões de posts.' },
        { icon: 'fa-list-ol', title: 'Escolha a Quantidade', description: 'Selecione quantos posts diferentes a IA deve criar para você.' },
        { icon: 'fa-copy', title: 'Copie e Use', description: 'Receba títulos, conteúdos e hashtags. Copie e cole nas suas redes sociais.' }
    ];

    return (
        <section id="post-suggestion-generator-page" className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-[var(--text-headings)]">Gerador de Sugestões de Posts</h2>
                <p className="mt-4 text-[var(--text-secondary)]">Receba ideias de posts, com título, conteúdo e hashtags, prontas para usar.</p>
            </div>

            <HowToUse steps={tutorialSteps} title="Como Gerar Sugestões" />

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                <form id="post-suggestion-form" onSubmit={handleSubmit} className="bg-white/75 dark:bg-slate-900/50 p-8 rounded-2xl shadow-xl border-t-4 border-amber-500 space-y-6">
                    <FormField
                        name="subject"
                        label="Assunto Principal"
                        icon="fa-lightbulb"
                        iconColor="text-amber-500"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        placeholder="Ex: Marketing digital para iniciantes"
                        onAIAssist={handleAIAssist}
                        isAILoading={isAiLoading}
                    />
                    <FormField
                        name="numberOfPosts"
                        label="Número de Sugestões (1-5)"
                        icon="fa-list-ol"
                        iconColor="text-amber-500"
                        type="number"
                        min={1}
                        max={5}
                        value={numberOfPosts}
                        onChange={(e) => setNumberOfPosts(parseInt(e.target.value, 10))}
                    />

                    <ImageBrandingOptions
                        onReferenceImageChange={setReferenceImage}
                        onLogoImageChange={setLogoImage}
                    />
                    
                    <FormButtonGroup
                        onFillExample={handleFillExample}
                        isExampleLoading={exampleLoading}
                        isSubmitting={isLoading}
                        submitText="Gerar Sugestões"
                        submitIcon="fa-magic-wand-sparkles"
                    />
                </form>
                <div id="post-suggestions-container" className="space-y-6">
                    {isLoading && (
                        <div className="flex flex-col items-center justify-center text-center text-[var(--text-secondary)] min-h-[500px] lg:min-h-full animate-fadeIn">
                            <div className="spinner mb-4"></div>
                            <p className="text-lg font-semibold text-[var(--text-headings)]">A gerar sugestões...</p>
                            <p className="mt-2 text-sm">A IA está a pensar em boas ideias para si.</p>
                        </div>
                    )}
                    {error && (
                        <div className="text-center text-red-500 pt-16">
                            <i className="fas fa-exclamation-triangle fa-3x mb-4"></i>
                            <p>Ocorreu um erro: {error}</p>
                        </div>
                    )}
                    {!isLoading && !error && suggestions.length === 0 && (
                        <div className="bg-gray-100 dark:bg-black/20 p-4 rounded-lg flex flex-col items-center justify-center min-h-[500px] lg:min-h-0 text-center text-gray-500 dark:text-gray-400">
                            <i className="fas fa-inbox fa-3x mb-4"></i>
                            <p>As suas sugestões de posts aparecerão aqui.</p>
                        </div>
                    )}
                    {suggestions.map((post, index) => (
                        <div key={index} className="animate-fadeInUp" style={{ animationDelay: `${index * 150}ms` }}>
                            <div className="bg-white/75 dark:bg-slate-900/50 p-6 rounded-lg border border-gray-200/80 dark:border-slate-800 shadow-sm">
                                <h4 className="text-lg font-bold text-purple-700 dark:text-purple-400 mb-2">Sugestão {index + 1}: {post.title}</h4>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-500 dark:text-gray-500 mb-1">CONTEÚDO</label>
                                        <div className="relative">
                                            <p className="form-input p-2 text-sm whitespace-pre-wrap bg-gray-50 dark:bg-black/20">{post.content}</p>
                                            <button onClick={() => handleCopy(post.content)} className="absolute top-2 right-2 text-gray-400 hover:text-gray-800 dark:hover:text-white" title="Copiar conteúdo"><i className="fas fa-copy"></i></button>
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-xs font-semibold text-gray-500 dark:text-gray-500 mb-1">HASHTAGS</label>
                                        <div className="relative">
                                            <p className="form-input p-2 text-sm text-cyan-700 dark:text-cyan-400 italic bg-gray-50 dark:bg-black/20">{post.hashtags}</p>
                                            <button onClick={() => handleCopy(post.hashtags)} className="absolute top-2 right-2 text-gray-400 hover:text-gray-800 dark:hover:text-white" title="Copiar hashtags"><i className="fas fa-copy"></i></button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default PostSuggestionGeneratorPage;
