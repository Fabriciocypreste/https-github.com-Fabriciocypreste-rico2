import React, { useState, useEffect } from 'react';
import { Testimonial } from '../../types';
import { getTestimonials, addTestimonial, updateTestimonial, deleteTestimonial } from '../../services/firebaseService';

const ManageTestimonials: React.FC = () => {
    const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTestimonial, setEditingTestimonial] = useState<Partial<Testimonial> | null>(null);

    const fetchTestimonials = async () => {
        setIsLoading(true);
        try {
            const data = await getTestimonials();
            setTestimonials(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchTestimonials();
    }, []);

    const openModalForNew = () => {
        setEditingTestimonial({});
        setIsModalOpen(true);
    };

    const openModalForEdit = (testimonial: Testimonial) => {
        setEditingTestimonial(testimonial);
        setIsModalOpen(true);
    };

    const handleSave = async () => {
        if (!editingTestimonial || !editingTestimonial.quote || !editingTestimonial.author) {
            alert("Citação e autor são obrigatórios.");
            return;
        }
    
        try {
            if (editingTestimonial.id) {
                const { id, ...updates } = editingTestimonial;
                await updateTestimonial(id.toString(), updates);
            } else {
                const { id, ...newTestimonial } = editingTestimonial;
                await addTestimonial(newTestimonial as Omit<Testimonial, 'id'>);
            }
            setIsModalOpen(false);
            setEditingTestimonial(null);
            fetchTestimonials();
        } catch (err: any) {
            alert(`Erro ao salvar: ${err.message}`);
        }
    };
    
    const handleDelete = async (id: string | number) => {
        if (window.confirm("Tem a certeza que quer eliminar este depoimento?")) {
            try {
                await deleteTestimonial(id.toString());
                fetchTestimonials();
            } catch (err: any) {
                alert(`Erro ao eliminar: ${err.message}`);
            }
        }
    };

    const handleModalChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setEditingTestimonial(prev => prev ? { ...prev, [name]: value } : null);
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Gerir Depoimentos</h1>
                <button onClick={openModalForNew} className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700">Adicionar Depoimento</button>
            </div>

            {isLoading && <p>A carregar depoimentos...</p>}
            {error && <p className="text-red-400">{error}</p>}

            <div className="bg-slate-800 rounded-lg shadow">
                <table className="w-full text-left">
                    <thead className="border-b border-slate-700">
                        <tr>
                            <th className="p-4">Autor</th>
                            <th className="p-4">Citação</th>
                            <th className="p-4">Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {testimonials.map(testimonial => (
                            <tr key={testimonial.id} className="border-b border-slate-700 last:border-b-0">
                                <td className="p-4">{testimonial.author}</td>
                                <td className="p-4 truncate max-w-md">{testimonial.quote}</td>
                                <td className="p-4 space-x-2">
                                    <button onClick={() => openModalForEdit(testimonial)} className="text-blue-400 hover:text-blue-300">Editar</button>
                                    {testimonial.id && <button onClick={() => handleDelete(testimonial.id!)} className="text-red-400 hover:text-red-300">Eliminar</button>}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {isModalOpen && editingTestimonial && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
                    <div className="bg-slate-800 rounded-lg shadow-2xl w-full max-w-lg p-6 space-y-4">
                        <h2 className="text-2xl font-bold">{editingTestimonial.id ? 'Editar' : 'Adicionar'} Depoimento</h2>
                        
                        <div>
                            <label className="block text-sm font-medium mb-1">Citação</label>
                            <textarea name="quote" value={editingTestimonial.quote || ''} onChange={handleModalChange} rows={4} className="w-full form-textarea bg-slate-900 border-slate-700" />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div><label className="block text-sm">Autor</label><input type="text" name="author" value={editingTestimonial.author || ''} onChange={handleModalChange} className="w-full form-input bg-slate-900"/></div>
                            <div><label className="block text-sm">Cargo</label><input type="text" name="title" value={editingTestimonial.title || ''} onChange={handleModalChange} className="w-full form-input bg-slate-900"/></div>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">URL do Avatar</label>
                            <input type="text" name="avatar" value={editingTestimonial.avatar || ''} onChange={handleModalChange} className="w-full form-input bg-slate-900 border-slate-700" />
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

export default ManageTestimonials;