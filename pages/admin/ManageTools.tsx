import React, { useState, useEffect } from 'react';
import { StudioTool, Page } from '../../types';
import { getStudioTools, upsertStudioTool, deleteStudioTool } from '../../services/firebaseService';

const ManageTools: React.FC = () => {
    const [tools, setTools] = useState<StudioTool[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentTool, setCurrentTool] = useState<StudioTool | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchTools();
    }, []);

    const fetchTools = async () => {
        setError(null);
        try {
            setIsLoading(true);
            const data = await getStudioTools();
            setTools(data);
        } catch (error) {
            console.error("Error fetching tools:", error);
            setError("Não foi possível carregar as ferramentas. Verifique a consola para mais detalhes.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleEdit = (tool: StudioTool) => {
        setCurrentTool(tool);
        setIsModalOpen(true);
    };

    const handleAddNew = () => {
        setCurrentTool(null);
        setIsModalOpen(true);
    };

    const handleDelete = async (id: number | string) => {
        if (window.confirm("Tem a certeza que quer apagar esta ferramenta?")) {
            try {
                await deleteStudioTool(id);
                fetchTools();
            } catch (error) {
                console.error("Failed to delete tool:", error);
                alert("Erro ao apagar a ferramenta.");
            }
        }
    };

    const handleSave = async (toolData: StudioTool) => {
        try {
            await upsertStudioTool(toolData);
            fetchTools();
            setIsModalOpen(false);
        } catch (error) {
            console.error("Failed to save tool:", error);
            alert("Erro ao guardar a ferramenta.");
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-[var(--text-headings)]">Gerir Ferramentas</h2>
                <button onClick={handleAddNew} className="btn-primary">Adicionar Nova</button>
            </div>

            {isLoading ? <p>A carregar...</p> : error ? <div className="text-red-500 bg-red-100 dark:bg-red-900/50 p-4 rounded-lg">{error}</div> : (
                <div className="bg-[var(--bg-secondary)] p-4 rounded-lg shadow-md border border-[var(--border-primary)]">
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs uppercase bg-[var(--bg-tertiary)]">
                                <tr>
                                    <th className="px-6 py-3">Título</th>
                                    <th className="px-6 py-3">Categoria</th>
                                    <th className="px-6 py-3">Página</th>
                                    <th className="px-6 py-3 text-right">Ações</th>
                                </tr>
                            </thead>
                            <tbody>
                                {tools.map(tool => (
                                    <tr key={tool.id} className="border-b border-[var(--border-primary)]">
                                        <td className="px-6 py-4 font-medium">{tool.title}</td>
                                        <td className="px-6 py-4">{tool.category}</td>
                                        <td className="px-6 py-4">{tool.page}</td>
                                        <td className="px-6 py-4 text-right">
                                            <button onClick={() => handleEdit(tool)} className="font-medium text-purple-600 dark:text-purple-500 hover:underline mr-4">Editar</button>
                                            <button onClick={() => handleDelete(tool.id!)} className="font-medium text-red-600 dark:text-red-500 hover:underline">Apagar</button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {isModalOpen && (
                <ToolFormModal
                    tool={currentTool}
                    onClose={() => setIsModalOpen(false)}
                    onSave={handleSave}
                />
            )}
        </div>
    );
};

// Modal Form Component
interface ToolFormModalProps {
    tool: StudioTool | null;
    onClose: () => void;
    onSave: (tool: StudioTool) => void;
}

const ToolFormModal: React.FC<ToolFormModalProps> = ({ tool, onClose, onSave }) => {
    const [formData, setFormData] = useState<StudioTool>(tool || {
        page: Page.Home,
        icon: 'fas fa-star',
        title: '',
        shortTitle: '',
        description: '',
        category: '',
        imageUrl: '',
        color: ''
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-[var(--bg-secondary)] p-8 rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <h3 className="text-2xl font-bold mb-6">{tool ? 'Editar' : 'Adicionar'} Ferramenta</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Título</label>
                            <input name="title" value={formData.title} onChange={handleChange} className="w-full form-input" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Título Curto</label>
                            <input name="shortTitle" value={formData.shortTitle} onChange={handleChange} className="w-full form-input" required />
                        </div>
                    </div>
                     <div>
                        <label className="block text-sm font-medium mb-1">Descrição</label>
                        <textarea name="description" value={formData.description} onChange={handleChange} className="w-full form-textarea" required />
                    </div>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                         <div>
                            <label className="block text-sm font-medium mb-1">Página (slug)</label>
                            <select name="page" value={formData.page} onChange={handleChange} className="w-full form-select">
                                {Object.values(Page).map(p => <option key={p} value={p}>{p}</option>)}
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Categoria</label>
                            <input name="category" value={formData.category} onChange={handleChange} className="w-full form-input" required />
                        </div>
                    </div>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Ícone (Font Awesome)</label>
                            <input name="icon" value={formData.icon} onChange={handleChange} className="w-full form-input" required />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Cor do Ícone (Tailwind BG)</label>
                            <input name="color" value={formData.color} onChange={handleChange} className="w-full form-input" />
                        </div>
                    </div>
                     <div>
                        <label className="block text-sm font-medium mb-1">URL da Imagem</label>
                        <input name="imageUrl" value={formData.imageUrl} onChange={handleChange} className="w-full form-input" required />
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

export default ManageTools;