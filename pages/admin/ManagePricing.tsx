import React, { useState, useEffect } from 'react';
import { PricingPlan } from '../../types';
import { getPricingPlans, addPricingPlan, updatePricingPlan, deletePricingPlan } from '../../services/firebaseService';

const ManagePricing: React.FC = () => {
    const [plans, setPlans] = useState<PricingPlan[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingPlan, setEditingPlan] = useState<Partial<PricingPlan> & { features: string[] } | null>(null);

    const fetchPlans = async () => {
        setIsLoading(true);
        try {
            const data = await getPricingPlans();
            setPlans(data);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    useEffect(() => {
        fetchPlans();
    }, []);

    const openModalForNew = () => {
        setEditingPlan({ features: [] });
        setIsModalOpen(true);
    };

    const openModalForEdit = (plan: PricingPlan) => {
        setEditingPlan({ ...plan, features: Array.isArray(plan.features) ? plan.features : [] });
        setIsModalOpen(true);
    };

    const handleSave = async () => {
        if (!editingPlan) return;
        try {
            const planToSave = {
                ...editingPlan,
                isPopular: !!editingPlan.isPopular,
            };

            if (editingPlan.id) {
                const { id, ...updates } = planToSave;
                await updatePricingPlan(id, updates);
            } else {
                const { id, ...newPlan } = planToSave;
                await addPricingPlan(newPlan as Omit<PricingPlan, 'id'>);
            }
            setIsModalOpen(false);
            setEditingPlan(null);
            fetchPlans();
        } catch (err: any) {
            alert(`Erro ao salvar: ${err.message}`);
        }
    };
    
    const handleDelete = async (id: string) => {
        if (window.confirm("Tem a certeza que quer eliminar este plano?")) {
            try {
                await deletePricingPlan(id);
                fetchPlans();
            } catch (err: any) {
                alert(`Erro ao eliminar: ${err.message}`);
            }
        }
    };

    const handleModalChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        // @ts-ignore
        const isCheckbox = type === 'checkbox';
        // @ts-ignore
        const checked = e.target.checked;
        
        setEditingPlan(prev => {
            if (!prev) return null;
            if (name === 'features') {
                return { ...prev, features: value.split('\n') };
            }
            return { ...prev, [name]: isCheckbox ? checked : value };
        });
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-3xl font-bold">Gerir Planos de Preços</h1>
                <button onClick={openModalForNew} className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700">Adicionar Plano</button>
            </div>

            {isLoading && <p>A carregar planos...</p>}
            {error && <p className="text-red-400">{error}</p>}

            <div className="bg-slate-800 rounded-lg shadow">
                <table className="w-full text-left">
                    <thead className="border-b border-slate-700">
                        <tr>
                            <th className="p-4">Nome</th>
                            <th className="p-4">Preço</th>
                            <th className="p-4">Popular</th>
                            <th className="p-4">Ações</th>
                        </tr>
                    </thead>
                    <tbody>
                        {plans.map(plan => (
                            <tr key={plan.id} className="border-b border-slate-700 last:border-b-0">
                                <td className="p-4">{plan.name}</td>
                                <td className="p-4">R${plan.price}{plan.period}</td>
                                <td className="p-4">{plan.isPopular ? 'Sim' : 'Não'}</td>
                                <td className="p-4 space-x-2">
                                    <button onClick={() => openModalForEdit(plan)} className="text-blue-400 hover:text-blue-300">Editar</button>
                                    {plan.id && <button onClick={() => handleDelete(plan.id)} className="text-red-400 hover:text-red-300">Eliminar</button>}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {isModalOpen && editingPlan && (
                <div className="fixed inset-0 bg-black/60 flex items-center justify-center p-4 z-50">
                    <div className="bg-slate-800 rounded-lg shadow-2xl w-full max-w-2xl p-6 space-y-4 max-h-[90vh] overflow-y-auto">
                        <h2 className="text-2xl font-bold">{editingPlan.id ? 'Editar' : 'Adicionar'} Plano</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div><label className="block text-sm">Nome</label><input type="text" name="name" value={editingPlan.name || ''} onChange={handleModalChange} className="w-full form-input bg-slate-900"/></div>
                            <div><label className="block text-sm">Descrição</label><input type="text" name="description" value={editingPlan.description || ''} onChange={handleModalChange} className="w-full form-input bg-slate-900"/></div>
                            <div><label className="block text-sm">Preço</label><input type="text" name="price" value={editingPlan.price || ''} onChange={handleModalChange} className="w-full form-input bg-slate-900"/></div>
                            <div><label className="block text-sm">Período</label><input type="text" name="period" value={editingPlan.period || ''} onChange={handleModalChange} className="w-full form-input bg-slate-900"/></div>
                            <div><label className="block text-sm">Disponibilidade</label><input type="text" name="availability" value={editingPlan.availability || ''} onChange={handleModalChange} className="w-full form-input bg-slate-900"/></div>
                            <div><label className="block text-sm">Texto CTA</label><input type="text" name="ctaText" value={editingPlan.ctaText || ''} onChange={handleModalChange} className="w-full form-input bg-slate-900"/></div>
                            <div><label className="block text-sm">Link CTA</label><input type="text" name="ctaLink" value={editingPlan.ctaLink || ''} onChange={handleModalChange} className="w-full form-input bg-slate-900"/></div>
                            <div className="flex items-center gap-2"><input type="checkbox" name="isPopular" checked={!!editingPlan.isPopular} onChange={handleModalChange} className="h-5 w-5 rounded"/><label>É Popular?</label></div>
                        </div>
                        <div>
                            <label className="block text-sm">Características (uma por linha)</label>
                            <textarea name="features" value={editingPlan.features.join('\n')} onChange={handleModalChange} rows={6} className="w-full form-textarea bg-slate-900"/>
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

export default ManagePricing;