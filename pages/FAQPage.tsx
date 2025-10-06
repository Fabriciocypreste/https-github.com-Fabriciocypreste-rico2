import React, { useState, useEffect } from 'react';
import { FaqItem } from '../types';
import { getFaqs } from '../services/firebaseService';

const FAQPage: React.FC = () => {
    const [faqs, setFaqs] = useState<FaqItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    useEffect(() => {
        const fetchFaqs = async () => {
            setIsLoading(true);
            try {
                const data = await getFaqs();
                setFaqs(data);
            } catch (err: any) {
                setError(err.message || "Não foi possível carregar as perguntas.");
            } finally {
                setIsLoading(false);
            }
        };
        fetchFaqs();
    }, []);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const half = Math.ceil(faqs.length / 2);
    const firstHalf = faqs.slice(0, half);
    const secondHalf = faqs.slice(half);

    return (
        <section id="faq-page" className="space-y-16 py-8 sm:py-12">
            <div className="text-center max-w-3xl mx-auto">
                <h1 className="text-4xl sm:text-5xl font-extrabold text-[var(--text-headings)]">Como podemos ajudar?</h1>
                <p className="mt-4 text-lg text-[var(--text-secondary)]">
                    Encontre respostas rápidas para as suas perguntas. Se não encontrar o que procura, a nossa equipa de suporte está sempre disponível.
                </p>
                <div className="mt-8 relative">
                    <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-purple-200"></i>
                    <input type="search" placeholder="Pesquise por uma pergunta..." className="w-full form-input p-4 pl-12 text-lg search-input-main" />
                </div>
            </div>

            {isLoading ? (
                <div className="text-center text-lg text-[var(--text-secondary)]">A carregar perguntas...</div>
            ) : error ? (
                <div className="text-center text-lg text-red-500">{error}</div>
            ) : (
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                    <div className="space-y-4">
                        {firstHalf.map((item, index) => (
                            <FaqItemComponent
                                key={item.id || index}
                                item={item}
                                isOpen={openIndex === index}
                                onClick={() => toggleFAQ(index)}
                            />
                        ))}
                    </div>
                     <div className="space-y-4">
                         {secondHalf.map((item, index) => {
                            const actualIndex = index + half;
                            return (
                                 <FaqItemComponent
                                    key={item.id || actualIndex}
                                    item={item}
                                    isOpen={openIndex === actualIndex}
                                    onClick={() => toggleFAQ(actualIndex)}
                                />
                            )
                         })}
                    </div>
                </div>
            )}
        </section>
    );
};


interface FaqItemComponentProps {
    item: FaqItem;
    isOpen: boolean;
    onClick: () => void;
}

const FaqItemComponent: React.FC<FaqItemComponentProps> = ({ item, isOpen, onClick }) => {
    return (
         <div className="bg-white/5 dark:bg-slate-900/30 backdrop-blur-xl rounded-xl border border-white/10 shadow-lg overflow-hidden">
            <button
                onClick={onClick}
                className="w-full flex justify-between items-center text-left p-6 font-semibold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-500"
                aria-expanded={isOpen}
            >
                <span className="flex-1 pr-4">{item.question}</span>
                <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${isOpen ? 'bg-purple-500' : 'bg-slate-700'}`}>
                    <i className={`fas fa-chevron-down text-white text-xs transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}></i>
                </div>
            </button>
            <div
                className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
            >
                <div className="overflow-hidden">
                    <div className="px-6 pb-6 text-slate-300">
                        <p className="whitespace-pre-line border-l-2 border-purple-500 pl-4">{item.answer}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};


export default FAQPage;