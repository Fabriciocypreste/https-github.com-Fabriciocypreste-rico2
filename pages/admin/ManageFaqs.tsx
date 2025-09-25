import React, { useState, useEffect } from 'react';
import { FaqItem } from '../../types';
import { getFaqs, upsertFaq, deleteFaq } from '../../services/firebaseService';

const ManageFaqs: React.FC = () => {
    const [faqs, setFaqs] = useState<FaqItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentFaq, setCurrentFaq] = useState<FaqItem | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchFaqs();
    }, []);

    const fetchFaqs = async () => {
        setError(null);
        try {
            setIsLoading(true);
            const data = await getFaqs();
            setFaqs(data);
        } catch (error) {
            console.error("Error fetching FAQs:", error);
            setError("Não foi possível carregar as FAQs. Verifique a consola para mais detalhes.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleEdit = (faq: FaqItem) => {
        setCurrentFaq(faq);
        setIsModalOpen(true);
    };

    const handleAddNew = () => {
        setCurrentFaq(null);
        setIsModalOpen(true);
    };

    const handleDelete = async (id: number | string) => {
        if (window.confirm("Tem a certeza que quer apagar esta pergunta?")) {
            try {
                await deleteFaq(id);
                fetchFaqs();
            } catch (error) {
                console.error("Failed to delete FAQ:", error);
                alert("Erro ao apagar a pergunta.");
            }
        }
    };

    const handleSave = async (faqData: FaqItem) => {
        try {
            await upsertFaq(faqData);
            fetchFaqs();
            setIsModalOpen(false);
        } catch (error) {
            console.error("Failed to save FAQ:", error);
            alert("Erro ao guardar a pergunta.");
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-[var(--text-headings)]">Gerir FAQ</h2>
                <button onClick={handleAddNew} className="btn-primary">Adicionar Nova Pergunta</button>
            </div>

            {isLoading ? <p>A carregar...</p> : error ? <div className="text-red-500 bg-red-100 dark:bg-red-900/50 p-4 rounded-lg">{error}</div> : (
                <div className="space-y-4">
                    {faqs.map(faq => (
                        <div key={faq.id} className="bg-[var(--bg-secondary)] p-4 rounded-lg shadow-md border border-[var(--border-primary)]">
                            <div className="flex justify-between items-start">
                                <div>
                                    <h3 className="font-bold">{faq.question}</h3>
                                    <p className="text-sm text-[var(--text-secondary)] mt-1">{faq.answer}</p>
                                </div>
                                <div className="flex flex-shrink-0 ml-4">
                                    <button onClick={() => handleEdit(faq)} className="font-medium text-purple-600 dark:text-purple-500 hover:underline mr-4">Editar</button>
                                    <button onClick={() => handleDelete(faq.id!)} className="font-medium text-red-600 dark:text-red-500 hover:underline">Apagar</button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {isModalOpen && (
                <FaqFormModal
                    faq={currentFaq}
                    onClose={() => setIsModalOpen(false)}
                    onSave={handleSave}
                />
            )}
        </div>
    );
};

// Modal Form Component
interface FaqFormModalProps {
    faq: FaqItem | null;
    onClose: () => void;
    onSave: (faq: FaqItem) => void;
}

const FaqFormModal: React.FC<FaqFormModalProps> = ({ faq, onClose, onSave }) => {
    const [formData, setFormData] = useState<FaqItem>(faq || { question: '', answer: '' });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-[var(--bg-secondary)] p-8 rounded-lg shadow-xl w-full max-w-lg">
                <h3 className="text-2xl font-bold mb-6">{faq ? 'Editar' : 'Adicionar'} Pergunta</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Pergunta</label>
                        <input name="question" value={formData.question} onChange={handleChange} className="w-full form-input" required />
                    </div>
                     <div>
                        <label className="block text-sm font-medium mb-1">Resposta</label>
                        <textarea name="answer" value={formData.answer} onChange={handleChange} className="w-full form-textarea" rows={4} required />
                    </div>
                    <div className="flex justify-end gap-4 pt-4">
                        <button type="button" onClick={onClose} className="btn-secondary">Cancelar</button>
                        <button type="submit" className="btn-primary">Guardar</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ManageFaqs;