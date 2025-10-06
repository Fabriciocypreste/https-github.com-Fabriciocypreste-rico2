import React, { useState, useEffect } from 'react';
import { StudioTool } from '../../types';
import { getTools, addTool, updateTool, deleteTool } from '../../services/firebaseService';

const ManageTools: React.FC = () => {
    const [tools, setTools] = useState<StudioTool[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingTool, setEditingTool] = useState<Partial<StudioTool> | null>(null);

    const fetchTools = async () => {
        setIsLoading(true);
        try {
            const data = await getTools();
            setTools(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchTools();
    }, []);

    const openModalForNew = () => {
        setEditingTool({});
        setIsModalOpen(true);
    };

    const openModalForEdit = (tool: StudioTool) => {
        setEditingTool(tool);
        setIsModalOpen(true);
    };

    const handleSave = async () => {
        if (!editingTool) return;
        try {
            if (editingTool.id) {
                const { id, ...updates } = editingTool;
                await updateTool(id, updates);
            } else {
                await addTool(editingTool as Omit<StudioTool, 'id'>);
            }
            setIsModalOpen(false);
            setEditingTool(null);
            fetchTools();
        } catch (err: any) {
            alert(`Erro ao salvar: ${err.message}`);
        }
    };
    
    const handleDelete = async (id: string) => {
        if (window.confirm("Tem a certeza que quer eliminar esta ferramenta?")) {
            try {
                await deleteTool(id);
                fetchTools();
            } catch (err: any) {
                alert(`Erro ao eliminar: ${err.message}`);
            }
        }
    };

    const handleModalChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setEditingTool(prev => prev ? { ...prev, [name]: value } : null);
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Gerir Ferramentas do Estúdio</h1>
                <button onClick={openModalForNew} className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700">Adicionar Ferramenta</button>
            </div>

            {isLoading && <p>A carregar ferramentas...</p>}
            {error && <p className="text-red-400">{error}</p>}

            <div className="bg-slate-800 rounded-lg shadow">
                <table className="w-full text-left">
                    <thead className="border-b border-slate-700">
                        <tr>
                            <th className="p-4">Título</th>
                            <th className="p-4">Categoria</th>
                            <th className="p-4">Página (slug)</th>
                            <th className="p-4">Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tools.map(tool => (
                            <tr key={tool.id} className="border-b border-slate-700 last:border-b-0">
                                <td className="p-4">{tool.title}</td>
                                <td className="p-4">{tool.category}</td>
                                <td className="p-4">{tool.page}</td>
                                <td className="p-4 space-x-2">
                                    <button onClick={() => openModalForEdit(tool)} className="text-blue-400 hover:text-blue-300">Editar</button>
                                    {tool.id && <button onClick={() => handleDelete(tool.id!)} className="text-red-400 hover:text-red-300">Eliminar</button>}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {isModalOpen && editingTool && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
                    <div className="bg-slate-800 rounded-lg shadow-2xl w-full max-w-2xl p-6 space-y-4 max-h-[90vh] overflow-y-auto">
                        <h2 className="text-2xl font-bold">{editingTool.id ? 'Editar' : 'Adicionar'} Ferramenta</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div><label className="block text-sm">Título</label><input type="text" name="title" value={editingTool.title || ''} onChange={handleModalChange} className="w-full form-input bg-slate-900"/></div>
                            <div><label className="block text-sm">Título Curto</label><input type="text" name="shortTitle" value={editingTool.shortTitle || ''} onChange={handleModalChange} className="w-full form-input bg-slate-900"/></div>
                            <div><label className="block text-sm">Página (slug)</label><input type="text" name="page" value={editingTool.page || ''} onChange={handleModalChange} className="w-full form-input bg-slate-900"/></div>
                            <div><label className="block text-sm">Categoria</label><input type="text" name="category" value={editingTool.category || ''} onChange={handleModalChange} className="w-full form-input bg-slate-900"/></div>
                            <div><label className="block text-sm">Ícone (Font Awesome)</label><input type="text" name="icon" value={editingTool.icon || ''} onChange={handleModalChange} className="w-full form-input bg-slate-900"/></div>
                            <div><label className="block text-sm">Cor do Fundo (CSS)</label><input type="text" name="color" value={editingTool.color || ''} onChange={handleModalChange} className="w-full form-input bg-slate-900"/></div>
                        </div>
                        <div>
                            <label className="block text-sm">Descrição</label>
                            <textarea name="description" value={editingTool.description || ''} onChange={handleModalChange} rows={3} className="w-full form-textarea bg-slate-900"/>
                        </div>
                         <div>
                            <label className="block text-sm">URL da Imagem</label>
                            <input type="text" name="imageUrl" value={editingTool.imageUrl || ''} onChange={handleModalChange} className="w-full form-input bg-slate-900"/>
                        </div>

                        <div className="flex justify-end gap-4 pt-4">
                            <button onClick={() => setIsModalOpen(false)} className="px-4 py-2 rounded-lg bg-slate-700">Cancelar</button>
                            <button onClick={handleSave} className="px-4 py-2 rounded-lg bg-purple-600">Salvar</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageTools;