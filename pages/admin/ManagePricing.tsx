import React, { useState } from 'react';
import { PricingPlan } from '../../types';
// Restored static data import
import { pricingPlans } from '../../constants';

const ManagePricing: React.FC = () => {
    // State is now initialized with the static data from constants.ts
    const [plans] = useState<PricingPlan[]>(pricingPlans);
    
    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-[var(--text-headings)]">Gerir Planos de Preços</h2>
                {/* Add New button is disabled as content is now static */}
                {/* <button onClick={handleAddNew} className="btn-primary">Adicionar Novo Plano</button> */}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {plans.map((plan, index) => (
                    <div key={plan.id || index} className="bg-[var(--bg-secondary)] p-4 rounded-lg shadow-md border border-[var(--border-primary)] flex flex-col">
                        <div className="flex-grow">
                            <h3 className="font-bold text-xl">{plan.name}</h3>
                            <p className="text-3xl font-bold my-2">R${plan.price}</p>
                            <ul className="text-sm space-y-2">
                                {Array.isArray(plan.features) && plan.features.map((feature, i) => (
                                    <li key={i} className="flex items-start"><i className="fa-solid fa-check text-green-500 mr-2 mt-1"></i>{feature}</li>
                                ))}
                            </ul>
                        </div>
                        {/* Action buttons are disabled as content is now static */}
                        {/* 
                        <div className="flex justify-end gap-2 mt-4">
                            <button onClick={() => handleEdit(plan)} className="btn-secondary text-sm">Editar</button>
                            <button onClick={() => handleDelete(plan.id!)} className="bg-red-500 text-white px-3 py-1 rounded-md text-sm hover:bg-red-600">Apagar</button>
                        </div>
                        */}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ManagePricing;