import React, { useState, useEffect } from 'react';
import { FaqItem } from '../../types';
import { getFaqs, addFaq, updateFaq, deleteFaq } from '../../services/firebaseService';

const ManageFaqs: React.FC = () => {
    const [faqs, setFaqs] = useState<FaqItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingFaq, setEditingFaq] = useState<Partial<FaqItem> | null>(null);

    const fetchFaqs = async () => {
        setIsLoading(true);
        try {
            const data = await getFaqs();
            setFaqs(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchFaqs();
    }, []);

    const openModalForNew = () => {
        setEditingFaq({});
        setIsModalOpen(true);
    };

    const openModalForEdit = (faq: FaqItem) => {
        setEditingFaq(faq);
        setIsModalOpen(true);
    };

    const handleSave = async () => {
        if (!editingFaq || !editingFaq.question || !editingFaq.answer) {
            alert("Pergunta e resposta são obrigatórias.");
            return;
        }
    
        try {
            if (editingFaq.id) {
                const { id, ...updates } = editingFaq;
                await updateFaq(id.toString(), updates);
            } else {
                const { id, ...newFaq } = editingFaq;
                await addFaq(newFaq as Omit<FaqItem, 'id'>);
            }
            setIsModalOpen(false);
            setEditingFaq(null);
            fetchFaqs();
        } catch (err: any) {
            alert(`Erro ao salvar: ${err.message}`);
        }
    };
    
    const handleDelete = async (id: string | number) => {
        if (window.confirm("Tem a certeza que quer eliminar esta FAQ?")) {
            try {
                await deleteFaq(id.toString());
                fetchFaqs();
            } catch (err: any) {
                alert(`Erro ao eliminar: ${err.message}`);
            }
        }
    };

    const handleModalChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setEditingFaq(prev => prev ? { ...prev, [name]: value } : null);
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Gerir FAQs</h1>
                <button onClick={openModalForNew} className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700">Adicionar FAQ</button>
            </div>

            {isLoading && <p>A carregar FAQs...</p>}
            {error && <p className="text-red-400">{error}</p>}

            <div className="bg-slate-800 rounded-lg shadow">
                <table className="w-full text-left">
                    <thead className="border-b border-slate-700">
                        <tr>
                            <th className="p-4">Pergunta</th>
                            <th className="p-4">Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {faqs.map(faq => (
                            <tr key={faq.id} className="border-b border-slate-700 last:border-b-0">
                                <td className="p-4">{faq.question}</td>
                                <td className="p-4 space-x-2">
                                    <button onClick={() => openModalForEdit(faq)} className="text-blue-400 hover:text-blue-300">Editar</button>
                                    {faq.id && <button onClick={() => handleDelete(faq.id!)} className="text-red-400 hover:text-red-300">Eliminar</button>}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {isModalOpen && editingFaq && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
                    <div className="bg-slate-800 rounded-lg shadow-2xl w-full max-w-lg p-6 space-y-4">
                        <h2 className="text-2xl font-bold">{editingFaq.id ? 'Editar' : 'Adicionar'} FAQ</h2>
                        
                        <div>
                            <label className="block text-sm font-medium mb-1">Pergunta</label>
                            <input type="text" name="question" value={editingFaq.question || ''} onChange={handleModalChange} className="w-full form-input bg-slate-900 border-slate-700" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Resposta</label>
                            <textarea name="answer" value={editingFaq.answer || ''} onChange={handleModalChange} rows={5} className="w-full form-textarea bg-slate-900 border-slate-700" />
                        </div>

                        <div className="flex justify-end gap-4 pt-4">
                            <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600">Cancelar</button>
                            <button onClick={handleSave} className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700">Salvar</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageFaqs;