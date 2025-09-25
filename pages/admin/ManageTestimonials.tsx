import React, { useState, useEffect } from 'react';
import { Testimonial } from '../../types';
import { getTestimonials, upsertTestimonial, deleteTestimonial } from '../../services/firebaseService';

const ManageTestimonials: React.FC = () => {
    const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentTestimonial, setCurrentTestimonial] = useState<Testimonial | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchTestimonials();
    }, []);

    const fetchTestimonials = async () => {
        setError(null);
        try {
            setIsLoading(true);
            const data = await getTestimonials();
            setTestimonials(data);
        } catch (error) {
            console.error("Error fetching testimonials:", error);
            setError("Não foi possível carregar os depoimentos. Verifique a consola para mais detalhes.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleEdit = (testimonial: Testimonial) => {
        setCurrentTestimonial(testimonial);
        setIsModalOpen(true);
    };

    const handleAddNew = () => {
        setCurrentTestimonial(null);
        setIsModalOpen(true);
    };

    const handleDelete = async (id: number | string) => {
        if (window.confirm("Tem a certeza que quer apagar este depoimento?")) {
            try {
                await deleteTestimonial(id);
                fetchTestimonials();
            } catch (error) {
                console.error("Failed to delete testimonial:", error);
                alert("Erro ao apagar o depoimento.");
            }
        }
    };

    const handleSave = async (testimonialData: Testimonial) => {
        try {
            await upsertTestimonial(testimonialData);
            fetchTestimonials();
            setIsModalOpen(false);
        } catch (error) {
            console.error("Failed to save testimonial:", error);
            alert("Erro ao guardar o depoimento.");
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-[var(--text-headings)]">Gerir Depoimentos</h2>
                <button onClick={handleAddNew} className="btn-primary">Adicionar Novo</button>
            </div>

            {isLoading ? <p>A carregar...</p> : error ? <div className="text-red-500 bg-red-100 dark:bg-red-900/50 p-4 rounded-lg">{error}</div> : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {testimonials.map(testimonial => (
                        <div key={testimonial.id} className="bg-[var(--bg-secondary)] p-4 rounded-lg shadow-md border border-[var(--border-primary)] flex flex-col">
                            <div className="flex-grow">
                                <p className="italic text-sm mb-4">"{testimonial.quote}"</p>
                                <div className="flex items-center">
                                    <img src={testimonial.avatar} alt={testimonial.author} className="w-10 h-10 rounded-full mr-3"/>
                                    <div>
                                        <h4 className="font-bold">{testimonial.author}</h4>
                                        <p className="text-xs text-[var(--text-secondary)]">{testimonial.title}</p>
                                    </div>
                                </div>
                            </div>
                            <div className="flex justify-end gap-2 mt-4">
                                <button onClick={() => handleEdit(testimonial)} className="btn-secondary text-sm">Editar</button>
                                <button onClick={() => handleDelete(testimonial.id!)} className="bg-red-500 text-white px-3 py-1 rounded-md text-sm hover:bg-red-600">Apagar</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {isModalOpen && (
                <TestimonialFormModal
                    testimonial={currentTestimonial}
                    onClose={() => setIsModalOpen(false)}
                    onSave={handleSave}
                />
            )}
        </div>
    );
};

// Modal Form Component
interface TestimonialFormModalProps {
    testimonial: Testimonial | null;
    onClose: () => void;
    onSave: (testimonial: Testimonial) => void;
}

const TestimonialFormModal: React.FC<TestimonialFormModalProps> = ({ testimonial, onClose, onSave }) => {
    const [formData, setFormData] = useState<Testimonial>(testimonial || {
        quote: '',
        author: '',
        title: '',
        avatar: ''
    });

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
                <h3 className="text-2xl font-bold mb-6">{testimonial ? 'Editar' : 'Adicionar'} Depoimento</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Citação</label>
                        <textarea name="quote" value={formData.quote} onChange={handleChange} className="w-full form-textarea" rows={4} required />
                    </div>
                     <div>
                        <label className="block text-sm font-medium mb-1">Autor</label>
                        <input name="author" value={formData.author} onChange={handleChange} className="w-full form-input" required />
                    </div>
                     <div>
                        <label className="block text-sm font-medium mb-1">Cargo do Autor</label>
                        <input name="title" value={formData.title} onChange={handleChange} className="w-full form-input" required />
                    </div>
                     <div>
                        <label className="block text-sm font-medium mb-1">URL do Avatar</label>
                        <input name="avatar" value={formData.avatar} onChange={handleChange} className="w-full form-input" required />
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

export default ManageTestimonials;