import React, { useState, useEffect } from 'react';
import { getChatResponse } from '../services/geminiService';
// FIX: Changed import to a relative path.
import { ChatMessage } from '../types';

const loadingMessages = [
    'Lixy está a escrever...',
    'Processando sua solicitação...',
    'A consultar os meus circuitos...',
    'Só um momento...',
    'A preparar uma resposta incrível...'
];


const ChatWidget: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState<ChatMessage[]>([]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [loadingMessage, setLoadingMessage] = useState('');

    useEffect(() => {
        setMessages([{ role: 'model', parts: [{ text: 'Olá! Eu sou a Lixy, sua assistente IA da Publixy. Como posso ajudar a impulsionar seu marketing hoje?' }] }]);
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage: ChatMessage = { role: 'user', parts: [{ text: input }] };
        const newMessages = [...messages, userMessage];
        setMessages(newMessages);
        setInput('');
        setIsLoading(true);

        const lowerInput = input.toLowerCase();
        if (lowerInput.includes('imagem') || lowerInput.includes('gere') || lowerInput.includes('crie') || lowerInput.includes('desenhe')) {
            setLoadingMessage('A gerar a sua criação...');
        } else {
            setLoadingMessage(loadingMessages[Math.floor(Math.random() * loadingMessages.length)]);
        }


        try {
            const response = await getChatResponse(newMessages, input);
            const botMessage: ChatMessage = { role: 'model', parts: [{ text: response.text }], imageUrl: response.imageUrl };
            setMessages(prev => [...prev, botMessage]);
        } catch (error) {
            console.error(error);
            const errorMessage: ChatMessage = { role: 'model', parts: [{ text: 'Desculpe, ocorreu um erro ao contactar a IA.' }] };
            setMessages(prev => [...prev, errorMessage]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div id="chat-widget-container" className="fixed bottom-5 right-5 z-50">
            {!isOpen && (
                <div 
                    onClick={() => setIsOpen(true)}
                    className="relative cursor-pointer group transition-transform hover:scale-105"
                    role="button"
                    aria-label="Abrir chat com Lixy"
                >
                    <div className="w-28 h-64">
                        <img
                            src="https://rmjconcept.com/lixy.png"
                            alt="Mascote Lixy, assistente virtual"
                            className="w-full h-full object-contain animate-mascot-float drop-shadow-lg"
                        />
                    </div>
                    <div className="absolute bottom-2 w-full flex justify-center animate-mascot-float" style={{ animationDelay: '0.15s' }}>
                        <p className="text-white font-bold whitespace-nowrap text-sm bg-pink-500 py-2 px-4 rounded-full shadow-lg inline-block">
                            Fale com a Lixy!
                        </p>
                    </div>
                </div>
            )}

            {isOpen && (
                <div id="chat-window" className="absolute bottom-20 right-0 w-80 bg-white/90 dark:bg-[#1C163A]/90 backdrop-blur-md rounded-2xl shadow-2xl border border-black/10 dark:border-white/10 flex flex-col overflow-hidden animate-fadeInUp">
                    <div className="bg-gradient-to-r from-purple-600 to-fuchsia-600 p-4 flex justify-between items-center">
                         <div className="flex items-center gap-2">
                             <img src="https://rmjconcept.com/lixy.png" alt="Mascote Lixy" className="w-10 h-10 object-contain" />
                             <h3 className="text-white font-bold">Fale com a Lixy</h3>
                        </div>
                        <button id="chat-close-btn" onClick={() => setIsOpen(false)} className="text-purple-200 hover:text-white text-2xl leading-none">&times;</button>
                    </div>
                    <div id="chat-messages" className="flex-grow p-4 space-y-4 overflow-y-auto h-80">
                        {messages.map((msg, index) => (
                            <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <div className={`max-w-xs ${msg.role === 'user' ? 'bg-purple-600 text-white rounded-br-lg' : 'bg-gray-200 dark:bg-slate-700 text-gray-800 dark:text-gray-200 rounded-bl-lg'} rounded-2xl`}>
                                    <p className="text-sm p-3">{msg.parts[0].text}</p>
                                     {msg.imageUrl && (
                                        <div className="p-2">
                                            <img src={msg.imageUrl} alt="Conteúdo gerado por IA" className="max-w-full rounded-md" />
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                         {isLoading && (
                             <div className="flex justify-start">
                                 <div className="max-w-xs text-sm p-3 rounded-2xl bg-gray-200 dark:bg-slate-700 text-gray-800 dark:text-gray-200 rounded-bl-lg flex items-center gap-3">
                                    <svg className="animate-spin h-5 w-5 text-purple-500" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                       <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                       <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                   <span>{loadingMessage}</span>
                                </div>
                             </div>
                         )}
                    </div>
                    <form id="chat-form" className="p-4 border-t border-black/10 dark:border-white/10" onSubmit={handleSubmit}>
                        <input
                            id="chat-input"
                            type="text"
                            placeholder="Escreva a sua mensagem..."
                            className="w-full form-input p-2 rounded-md text-sm"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            disabled={isLoading}
                        />
                    </form>
                </div>
            )}
        </div>
    );
};

export default ChatWidget;