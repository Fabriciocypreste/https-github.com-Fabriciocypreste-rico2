import React, { useState, useEffect } from 'react';
import { PricingPlan } from '../../types';
import { getPricingPlans, upsertPricingPlan, deletePricingPlan } from '../../services/firebaseService';

const ManagePricing: React.FC = () => {
    const [plans, setPlans] = useState<PricingPlan[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentPlan, setCurrentPlan] = useState<PricingPlan | null>(null);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        fetchPlans();
    }, []);

    const fetchPlans = async () => {
        setError(null);
        try {
            setIsLoading(true);
            const data = await getPricingPlans();
            setPlans(data);
        } catch (error) {
            console.error("Error fetching pricing plans:", error);
            setError("Não foi possível carregar os planos de preços. Verifique a consola para mais detalhes.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleEdit = (plan: PricingPlan) => {
        setCurrentPlan(plan);
        setIsModalOpen(true);
    };

    const handleAddNew = () => {
        setCurrentPlan(null);
        setIsModalOpen(true);
    };

    const handleDelete = async (id: number | string) => {
        if (window.confirm("Tem a certeza que quer apagar este plano?")) {
            try {
                await deletePricingPlan(id);
                fetchPlans();
            } catch (error) {
                console.error("Failed to delete plan:", error);
                alert("Erro ao apagar o plano.");
            }
        }
    };

    const handleSave = async (planData: PricingPlan) => {
        const formattedPlan = { ...planData, features: planData.features };
        try {
            await upsertPricingPlan(formattedPlan);
            fetchPlans();
            setIsModalOpen(false);
        } catch (error) {
            console.error("Failed to save plan:", error);
            alert("Erro ao guardar o plano.");
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-[var(--text-headings)]">Gerir Planos de Preços</h2>
                <button onClick={handleAddNew} className="btn-primary">Adicionar Novo Plano</button>
            </div>

            {isLoading ? <p>A carregar...</p> : error ? <div className="text-red-500 bg-red-100 dark:bg-red-900/50 p-4 rounded-lg">{error}</div> : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {plans.map(plan => (
                        <div key={plan.id} className="bg-[var(--bg-secondary)] p-4 rounded-lg shadow-md border border-[var(--border-primary)] flex flex-col">
                            <div className="flex-grow">
                                <h3 className="font-bold text-xl">{plan.name}</h3>
                                <p className="text-3xl font-bold my-2">R${plan.price}</p>
                                <ul className="text-sm space-y-2">
                                    {Array.isArray(plan.features) && plan.features.map((feature, i) => (
                                        <li key={i} className="flex items-start"><i className="fa-solid fa-check text-green-500 mr-2 mt-1"></i>{feature}</li>
                                    ))}
                                </ul>
                            </div>
                            <div className="flex justify-end gap-2 mt-4">
                                <button onClick={() => handleEdit(plan)} className="btn-secondary text-sm">Editar</button>
                                <button onClick={() => handleDelete(plan.id!)} className="bg-red-500 text-white px-3 py-1 rounded-md text-sm hover:bg-red-600">Apagar</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}

            {isModalOpen && (
                <PricingFormModal
                    plan={currentPlan}
                    onClose={() => setIsModalOpen(false)}
                    onSave={handleSave}
                />
            )}
        </div>
    );
};

// Modal Form Component
interface PricingFormModalProps {
    plan: PricingPlan | null;
    onClose: () => void;
    onSave: (plan: PricingPlan) => void;
}

const PricingFormModal: React.FC<PricingFormModalProps> = ({ plan, onClose, onSave }) => {
    const [formData, setFormData] = useState<PricingPlan>(plan || {
        name: '',
        description: '',
        price: '',
        period: '/mês',
        features: [],
        isPopular: false,
        ctaLink: '#'
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value, type } = e.target;
        const checked = (e.target as HTMLInputElement).checked;
        setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    };

    const handleFeaturesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        setFormData(prev => ({ ...prev, features: e.target.value.split('\n') }));
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave(formData);
    };

    return (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
            <div className="bg-[var(--bg-secondary)] p-8 rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
                <h3 className="text-2xl font-bold mb-6">{plan ? 'Editar' : 'Adicionar'} Plano</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input name="name" placeholder="Nome do Plano" value={formData.name} onChange={handleChange} className="w-full form-input" required />
                    <input name="description" placeholder="Descrição" value={formData.description} onChange={handleChange} className="w-full form-input" required />
                    <div className="grid grid-cols-2 gap-4">
                        <input name="price" placeholder="Preço (ex: 99)" value={formData.price} onChange={handleChange} className="w-full form-input" required />
                        <input name="period" placeholder="Período (ex: /mês)" value={formData.period} onChange={handleChange} className="w-full form-input" required />
                    </div>
                    <textarea name="features" placeholder="Funcionalidades (uma por linha)" value={Array.isArray(formData.features) ? formData.features.join('\n') : ''} onChange={handleFeaturesChange} className="w-full form-textarea" rows={5} required />
                    <input name="ctaLink" placeholder="Link do CTA" value={formData.ctaLink} onChange={handleChange} className="w-full form-input" required />
                    <div className="flex items-center">
                        <input type="checkbox" name="isPopular" id="isPopular" checked={formData.isPopular} onChange={handleChange} className="h-4 w-4 rounded" />
                        <label htmlFor="isPopular" className="ml-2 block text-sm">Marcar como Popular?</label>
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

export default ManagePricing;