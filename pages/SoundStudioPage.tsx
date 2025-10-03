import React, { useState } from 'react';
import { generateVoiceoverScript, generateMusicDescription, generateFormExample } from '../../services/geminiService';
import HowToUse from '../../components/HowToUse';
import { Type } from '@google/genai';
import FormButtonGroup from '../../components/FormButtonGroup';

type ActiveTool = 'voiceover' | 'music' | 'sfx';

const TabButton: React.FC<{ icon: string; label: string; isActive: boolean; onClick: () => void; }> = ({ icon, label, isActive, onClick }) => (
    <button
        onClick={onClick}
        className={`flex-1 p-4 rounded-t-lg font-bold text-lg flex items-center justify-center gap-3 transition-all duration-300 border-b-4 ${
            isActive
                ? 'bg-purple-500/10 border-purple-500 text-white'
                : 'border-transparent text-slate-400 hover:bg-white/5 hover:text-white'
        }`}
    >
        <i className={`fas ${icon}`}></i>
        <span>{label}</span>
    </button>
);

const VoiceoverTool: React.FC = () => {
    const [text, setText] = useState('Bem-vindo à Publixy, a sua plataforma de marketing com IA. Crie conteúdo incrível em segundos.');
    const [voiceStyle, setVoiceStyle] = useState('Profissional e amigável');
    const [isLoading, setIsLoading] = useState(false);
    const [generatedScript, setGeneratedScript] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [exampleLoading, setExampleLoading] = useState(false);

    const handleFillExample = async () => {
        setExampleLoading(true);
        const prompt = "Gere um texto de exemplo curto e criativo para uma narração de um vídeo promocional de um novo aplicativo de viagens.";
        const schema = { type: Type.OBJECT, properties: { text: { type: Type.STRING } } };
        try {
            const exampleData = await generateFormExample(prompt, schema);
            setText(exampleData.text);
        } catch (err) { setError("Não foi possível gerar um exemplo."); } finally { setExampleLoading(false); }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true); setError(null); setGeneratedScript(null);
        try {
            const script = await generateVoiceoverScript(text, voiceStyle);
            setGeneratedScript(script);
        } catch (err: any) { setError(err.message || 'Ocorreu um erro.'); } finally { setIsLoading(false); }
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="voice-text" className="block text-sm font-medium text-slate-300 mb-1">Texto para Narração</label>
                    <textarea id="voice-text" value={text} onChange={(e) => setText(e.target.value)} rows={6} className="w-full form-textarea p-3" required />
                </div>
                <div>
                    <label htmlFor="voice-style" className="block text-sm font-medium text-slate-300 mb-1">Estilo da Voz</label>
                    <select id="voice-style" value={voiceStyle} onChange={(e) => setVoiceStyle(e.target.value)} className="w-full form-select p-3">
                        <option>Profissional e amigável</option>
                        <option>Entusiasmado e energético</option>
                        <option>Calmo e relaxante</option>
                        <option>Sério e informativo</option>
                        <option>Divertido e casual</option>
                    </select>
                </div>
                <FormButtonGroup onFillExample={handleFillExample} isExampleLoading={exampleLoading} isSubmitting={isLoading} submitText="Gerar Locução" submitIcon="fa-microphone-alt" />
            </form>
            <div className="bg-black/20 p-6 rounded-lg border border-white/10 flex flex-col justify-between">
                <div>
                    <h3 className="text-xl font-bold text-white mb-4">Resultado</h3>
                    {isLoading && (
                        <div className="flex flex-col items-center justify-center text-center text-slate-400 py-10">
                            <div className="spinner mb-4"></div>
                            <p className="text-lg font-semibold">A gerar pré-visualização...</p>
                        </div>
                    )}
                    {error && <div className="text-center text-red-400"><p>{error}</p></div>}
                    {generatedScript && <div className="bg-slate-900/50 p-4 rounded-md border border-slate-700 text-slate-300 text-sm whitespace-pre-wrap">{generatedScript}</div>}
                    {!isLoading && !error && !generatedScript && <div className="text-center text-slate-500 py-10"><i className="fas fa-microphone-alt fa-3x mb-4"></i><p>O seu áudio e guião aparecerão aqui.</p></div>}
                </div>
                <div className="mt-4 p-4 bg-yellow-900/30 border border-yellow-500/30 rounded-lg text-center"><p className="text-yellow-300 text-sm"><i className="fas fa-wrench mr-2"></i>A geração de ficheiros de áudio (.mp3) será lançada em breve!</p></div>
            </div>
        </div>
    );
};

const MusicTool: React.FC = () => {
    const [formData, setFormData] = useState({ genre: 'Eletrónica Lo-fi', mood: 'Focado e produtivo', instruments: 'Sintetizadores suaves, batida de hip-hop' });
    const [isLoading, setIsLoading] = useState(false);
    const [exampleLoading, setExampleLoading] = useState(false);
    const [musicDescription, setMusicDescription] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, [e.target.name]: e.target.value });
    
    const handleFillExample = async () => {
        setExampleLoading(true);
        const prompt = "Gere um exemplo criativo para uma música de fundo para um vídeo de viagens de aventura.";
        const schema = { type: Type.OBJECT, properties: { genre: { type: Type.STRING }, mood: { type: Type.STRING }, instruments: { type: Type.STRING } } };
        try {
            const exampleData = await generateFormExample(prompt, schema); setFormData(exampleData);
        } catch (err) { setError("Não foi possível gerar um exemplo."); } finally { setExampleLoading(false); }
    };
    
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true); setError(null); setMusicDescription(null);
        try {
            const description = await generateMusicDescription(formData.mood, formData.genre, formData.instruments); setMusicDescription(description);
        } catch (err: any) { setError(err.message || 'Ocorreu um erro.'); } finally { setIsLoading(false); }
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <form onSubmit={handleSubmit} className="space-y-6">
                 <div><label htmlFor="genre" className="block text-sm font-medium text-slate-300 mb-1">Gênero Musical</label><input type="text" name="genre" value={formData.genre} onChange={handleChange} className="w-full form-input p-3" required /></div>
                 <div><label htmlFor="mood" className="block text-sm font-medium text-slate-300 mb-1">Sentimento / Humor</label><input type="text" name="mood" value={formData.mood} onChange={handleChange} className="w-full form-input p-3" required /></div>
                 <div><label htmlFor="instruments" className="block text-sm font-medium text-slate-300 mb-1">Instrumentos</label><input type="text" name="instruments" value={formData.instruments} onChange={handleChange} className="w-full form-input p-3" required /></div>
                 <FormButtonGroup onFillExample={handleFillExample} isExampleLoading={exampleLoading} isSubmitting={isLoading} submitText="Gerar Música" submitIcon="fa-music" />
            </form>
            <div className="bg-black/20 p-6 rounded-lg border border-white/10 flex flex-col justify-between">
                 <div>
                    <h3 className="text-xl font-bold text-white mb-4">Resultado</h3>
                    {isLoading && (
                        <div className="flex flex-col items-center justify-center text-center text-slate-400 py-10">
                            <div className="spinner mb-4"></div>
                            <p className="text-lg font-semibold">A compor a sua faixa...</p>
                        </div>
                    )}
                    {error && <div className="text-center text-red-400"><p>{error}</p></div>}
                    {musicDescription && <div className="bg-slate-900/50 p-4 rounded-md border border-slate-700 text-slate-300 text-sm whitespace-pre-wrap">{musicDescription}</div>}
                    {!isLoading && !error && !musicDescription && <div className="text-center text-slate-500 py-10"><i className="fas fa-music fa-3x mb-4"></i><p>A descrição da sua música aparecerá aqui.</p></div>}
                </div>
                 <div className="mt-4 p-4 bg-yellow-900/30 border border-yellow-500/30 rounded-lg text-center"><p className="text-yellow-300 text-sm"><i className="fas fa-wrench mr-2"></i>A geração de ficheiros de áudio (.mp3) será lançada em breve!</p></div>
            </div>
        </div>
    );
};

const SoundEffectsTool: React.FC = () => {
    const [prompt, setPrompt] = useState('Passos numa floresta com folhas a estalar');
    const [isLoading, setIsLoading] = useState(false);
    const [sfxDescription, setSfxDescription] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    
    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true); setError(null); setSfxDescription(null);
        try {
            const description = await generateMusicDescription('realista', 'efeito sonoro', prompt); setSfxDescription(description);
        } catch (err: any) { setError(err.message || 'Ocorreu um erro.'); } finally { setIsLoading(false); }
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <form onSubmit={handleSubmit} className="space-y-6">
                 <div>
                    <label htmlFor="sfx-prompt" className="block text-sm font-medium text-slate-300 mb-1">Descreva o Efeito Sonoro (SFX)</label>
                    <textarea id="sfx-prompt" value={prompt} onChange={(e) => setPrompt(e.target.value)} rows={6} className="w-full form-textarea p-3" required />
                </div>
                <button type="submit" className="w-full btn-primary" disabled={isLoading}>
                    {isLoading ? (
                        <span className="flex items-center justify-center gap-2">
                            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                            </svg>
                            <span>A Gerar...</span>
                        </span>
                    ) : 'Gerar Efeito Sonoro'}
                </button>
            </form>
            <div className="bg-black/20 p-6 rounded-lg border border-white/10 flex flex-col justify-between">
                 <div>
                    <h3 className="text-xl font-bold text-white mb-4">Resultado</h3>
                    {isLoading && (
                        <div className="flex flex-col items-center justify-center text-center text-slate-400 py-10">
                            <div className="spinner mb-4"></div>
                            <p className="text-lg font-semibold">A criar o seu som...</p>
                        </div>
                    )}
                    {error && <div className="text-center text-red-400"><p>{error}</p></div>}
                    {sfxDescription && <div className="bg-slate-900/50 p-4 rounded-md border border-slate-700 text-slate-300 text-sm whitespace-pre-wrap">{sfxDescription}</div>}
                    {!isLoading && !error && !sfxDescription && <div className="text-center text-slate-500 py-10"><i className="fas fa-volume-up fa-3x mb-4"></i><p>A descrição do seu efeito sonoro aparecerá aqui.</p></div>}
                </div>
                 <div className="mt-4 p-4 bg-yellow-900/30 border border-yellow-500/30 rounded-lg text-center"><p className="text-yellow-300 text-sm"><i className="fas fa-wrench mr-2"></i>A geração de ficheiros de áudio (.mp3) será lançada em breve!</p></div>
            </div>
        </div>
    );
};


const SoundStudioPage: React.FC = () => {
    const [activeTool, setActiveTool] = useState<ActiveTool>('voiceover');

    const renderActiveTool = () => {
        switch (activeTool) {
            case 'voiceover': return <VoiceoverTool />;
            case 'music': return <MusicTool />;
            case 'sfx': return <SoundEffectsTool />;
            default: return null;
        }
    };

    return (
        <section className="space-y-12">
            <div className="text-center">
                <h2 className="text-4xl font-bold text-white">Studio do Som</h2>
                <p className="mt-4 text-slate-400">O seu centro de produção de áudio com Inteligência Artificial.</p>
            </div>
            
            <div className="max-w-6xl mx-auto bg-slate-900/50 backdrop-blur-md border border-white/10 rounded-2xl shadow-2xl shadow-black/20">
                <div className="flex">
                    <TabButton icon="fa-microphone-alt" label="Locução" isActive={activeTool === 'voiceover'} onClick={() => setActiveTool('voiceover')} />
                    <TabButton icon="fa-music" label="Música" isActive={activeTool === 'music'} onClick={() => setActiveTool('music')} />
                    <TabButton icon="fa-volume-up" label="Efeitos Sonoros" isActive={activeTool === 'sfx'} onClick={() => setActiveTool('sfx')} />
                </div>
                <div className="p-8">
                    {renderActiveTool()}
                </div>
            </div>
        </section>
    );
};

export default SoundStudioPage;