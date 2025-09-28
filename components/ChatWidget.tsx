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
        setLoadingMessage(loadingMessages[Math.floor(Math.random() * loadingMessages.length)]);


        try {
            const responseText = await getChatResponse(newMessages, input);
            const botMessage: ChatMessage = { role: 'model', parts: [{ text: responseText }] };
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
                <button
                    id="chat-open-btn"
                    onClick={() => setIsOpen(true)}
                    className="bg-purple-600 text-white rounded-full w-16 h-16 flex items-center justify-center shadow-lg hover:bg-purple-700 transition-transform hover:scale-110"
                >
                    <i className="fas fa-robot text-2xl"></i>
                </button>
            )}

            {isOpen && (
                <div id="chat-window" className="absolute bottom-20 right-0 w-80 bg-white/90 dark:bg-[#1C163A]/90 backdrop-blur-md rounded-2xl shadow-2xl border border-black/10 dark:border-white/10 flex flex-col overflow-hidden">
                    <div className="bg-gradient-to-r from-purple-600 to-fuchsia-600 p-4 flex justify-between items-center">
                         <div className="flex items-center gap-3">
                             <i className="fas fa-robot text-xl text-white"></i>
                             <h3 className="text-white font-bold">Lixy, sua Assistente Virtual</h3>
                        </div>
                        <button id="chat-close-btn" onClick={() => setIsOpen(false)} className="text-purple-200 hover:text-white text-2xl leading-none">&times;</button>
                    </div>
                    <div id="chat-messages" className="flex-grow p-4 space-y-4 overflow-y-auto h-80">
                        {messages.map((msg, index) => (
                            <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                                <p className={`max-w-xs text-sm p-3 rounded-2xl ${msg.role === 'user' ? 'bg-purple-600 text-white rounded-br-lg' : 'bg-gray-200 dark:bg-slate-700 text-gray-800 dark:text-gray-200 rounded-bl-lg'}`}>{msg.parts[0].text}</p>
                            </div>
                        ))}
                         {isLoading && (
                             <div className="flex justify-start">
                                 <p className="max-w-xs text-sm p-3 rounded-2xl bg-gray-200 dark:bg-slate-700 text-gray-800 dark:text-gray-200 rounded-bl-lg">
                                    <span className="loading-dots">{loadingMessage}</span>
                                 </p>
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