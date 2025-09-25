import React, { useState, useEffect } from 'react';
import { Banner } from '../../types';
import { getBanners, upsertBanner, deleteBanner } from '../../services/firebaseService';

const ManageBanners: React.FC = () => {
    const [banners, setBanners] = useState<Banner[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentBanner, setCurrentBanner] = useState<Banner | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchBanners();
    }, []);

    const fetchBanners = async () => {
        setError(null);
        try {
            setIsLoading(true);
            const data = await getBanners();
            setBanners(data);
        } catch (error) {
            console.error("Error fetching banners:", error);
            setError("Não foi possível carregar os banners. Verifique a consola para mais detalhes.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleEdit = (banner: Banner) => {
        setCurrentBanner(banner);
        setIsModalOpen(true);
    };

    const handleAddNew = () => {
        setCurrentBanner(null);
        setIsModalOpen(true);
    };

    const handleDelete = async (id: number | string) => {
        if (window.confirm("Tem a certeza que quer apagar este banner?")) {
            try {
                await deleteBanner(id);
                fetchBanners();
            } catch (error) {
                console.error("Failed to delete banner:", error);
                alert("Erro ao apagar o banner.");
            }
        }
    };

    const handleSave = async (bannerData: Banner) => {
        try {
            await upsertBanner(bannerData);
            fetchBanners();
            setIsModalOpen(false);
        } catch (error) {
            console.error("Failed to save banner:", error);
            alert("Erro ao guardar o banner.");
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-[var(--text-headings)]">Gerir Banners</h2>
                <button onClick={handleAddNew} className="btn-primary">Adicionar Novo</button>
            </div>

            {isLoading ? <p>A carregar...</p> : error ? <div className="text-red-500 bg-red-100 dark:bg-red-900/50 p-4 rounded-lg">{error}</div> : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {banners.map(banner => (
                        <div key={banner.id} className="bg-[var(--bg-secondary)] p-4 rounded-lg shadow-md border border-[var(--border-primary)]">
                            <img src={banner.src} alt={banner.title} className="w-full h-32 object-cover rounded-md mb-4"/>
                            <h3 className="font-bold text-lg">{banner.title}</h3>
                            <p className="text-sm text-[var(--text-secondary)] mb-4">{banner.text}</p>
                            <div className="flex justify-end gap-2">
                                <button onClick={() => handleEdit(banner)} className="btn-secondary text-sm">Editar</button>
                                <button onClick={() => handleDelete(banner.id!)} className="bg-red-500 text-white px-3 py-1 rounded-md text-sm hover:bg-red-600">Apagar</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {isModalOpen && (
                <BannerFormModal
                    banner={currentBanner}
                    onClose={() => setIsModalOpen(false)}
                    onSave={handleSave}
                />
            )}
        </div>
    );
};

// Modal Form Component
interface BannerFormModalProps {
    banner: Banner | null;
    onClose: () => void;
    onSave: (banner: Banner) => void;
}

const BannerFormModal: React.FC<BannerFormModalProps> = ({ banner, onClose, onSave }) => {
    const [formData, setFormData] = useState<Banner>(banner || {
        type: 'image',
        src: '',
        title: '',
        text: '',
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
            <div className="bg-[var(--bg-secondary)] p-8 rounded-lg shadow-xl w-full max-w-lg">
                <h3 className="text-2xl font-bold mb-6">{banner ? 'Editar' : 'Adicionar'} Banner</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Título</label>
                        <input name="title" value={formData.title} onChange={handleChange} className="w-full form-input" required />
                    </div>
                     <div>
                        <label className="block text-sm font-medium mb-1">Texto</label>
                        <textarea name="text" value={formData.text} onChange={handleChange} className="w-full form-textarea" required />
                    </div>
                     <div>
                        <label className="block text-sm font-medium mb-1">URL da Imagem/Vídeo</label>
                        <input name="src" value={formData.src} onChange={handleChange} className="w-full form-input" required />
                    </div>
                     <div>
                        <label className="block text-sm font-medium mb-1">Tipo</label>
                        <select name="type" value={formData.type} onChange={handleChange} className="w-full form-select">
                            <option value="image">Imagem</option>
                            <option value="video">Vídeo</option>
                        </select>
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

export default ManageBanners;