import React, { useState, useEffect } from 'react';
import { Banner } from '../../types';
import { getBanners, addBanner, updateBanner, deleteBanner } from '../../services/firebaseService';

const ManageBanners: React.FC = () => {
    const [banners, setBanners] = useState<Banner[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingBanner, setEditingBanner] = useState<Partial<Banner> | null>(null);

    const fetchBanners = async () => {
        setIsLoading(true);
        try {
            const data = await getBanners();
            setBanners(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchBanners();
    }, []);

    const openModalForNew = () => {
        setEditingBanner({});
        setIsModalOpen(true);
    };

    const openModalForEdit = (banner: Banner) => {
        setEditingBanner(banner);
        setIsModalOpen(true);
    };

    const handleSave = async () => {
        if (!editingBanner) return;
    
        try {
            if (editingBanner.id) {
                // Update
                const { id, ...updates } = editingBanner;
                await updateBanner(id, updates);
            } else {
                // Add new
                const { id, ...newBanner } = editingBanner;
                if (!newBanner.title || !newBanner.text || !newBanner.src || !newBanner.type) {
                    throw new Error("Todos os campos são obrigatórios.");
                }
                await addBanner(newBanner as Omit<Banner, 'id'>);
            }
            setIsModalOpen(false);
            setEditingBanner(null);
            fetchBanners();
        } catch (err: any) {
            alert(`Erro ao salvar: ${err.message}`);
        }
    };
    
    const handleDelete = async (id: string) => {
        if (window.confirm("Tem a certeza que quer eliminar este banner?")) {
            try {
                await deleteBanner(id);
                fetchBanners();
            } catch (err: any) {
                alert(`Erro ao eliminar: ${err.message}`);
            }
        }
    };

    const handleModalChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setEditingBanner(prev => prev ? { ...prev, [name]: value } : null);
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Gerir Banners</h1>
                <button onClick={openModalForNew} className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700">Adicionar Banner</button>
            </div>

            {isLoading && <p>A carregar banners...</p>}
            {error && <p className="text-red-400">{error}</p>}

            <div className="bg-slate-800 rounded-lg shadow">
                <table className="w-full text-left">
                    <thead className="border-b border-slate-700">
                        <tr>
                            <th className="p-4">Título</th>
                            <th className="p-4">Tipo</th>
                            <th className="p-4">Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {banners.map(banner => (
                            <tr key={banner.id} className="border-b border-slate-700 last:border-b-0">
                                <td className="p-4">{banner.title}</td>
                                <td className="p-4">{banner.type}</td>
                                <td className="p-4 space-x-2">
                                    <button onClick={() => openModalForEdit(banner)} className="text-blue-400 hover:text-blue-300">Editar</button>
                                    <button onClick={() => handleDelete(banner.id)} className="text-red-400 hover:text-red-300">Eliminar</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {isModalOpen && editingBanner && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
                    <div className="bg-slate-800 rounded-lg shadow-2xl w-full max-w-lg p-6 space-y-4">
                        <h2 className="text-2xl font-bold">{editingBanner.id ? 'Editar' : 'Adicionar'} Banner</h2>
                        
                        <div>
                            <label className="block text-sm font-medium mb-1">Título</label>
                            <input type="text" name="title" value={editingBanner.title || ''} onChange={handleModalChange} className="w-full form-input bg-slate-900 border-slate-700" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Texto</label>
                            <input type="text" name="text" value={editingBanner.text || ''} onChange={handleModalChange} className="w-full form-input bg-slate-900 border-slate-700" />
                        </div>
                         <div>
                            <label className="block text-sm font-medium mb-1">URL da Mídia (src)</label>
                            <input type="text" name="src" value={editingBanner.src || ''} onChange={handleModalChange} className="w-full form-input bg-slate-900 border-slate-700" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Tipo</label>
                            <select name="type" value={editingBanner.type || 'image'} onChange={handleModalChange} className="w-full form-select bg-slate-900 border-slate-700">
                                <option value="image">Imagem</option>
                                <option value="video">Vídeo</option>
                            </select>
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

export default ManageBanners;