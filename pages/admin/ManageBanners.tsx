import React, { useState } from 'react';
import { Banner } from '../../types';
// Restored static data import
import { BANNERS } from '../../constants';

const ManageBanners: React.FC = () => {
    // State is now initialized with the static data from constants.ts
    const [banners] = useState<Banner[]>(BANNERS);

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-[var(--text-headings)]">Gerir Banners</h2>
                {/* Add New button is disabled as content is now static */}
                {/* <button onClick={handleAddNew} className="btn-primary">Adicionar Novo</button> */}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {banners.map(banner => (
                    <div key={banner.id} className="bg-[var(--bg-secondary)] p-4 rounded-lg shadow-md border border-[var(--border-primary)]">
                        <img src={banner.src} alt={banner.title} className="w-full h-32 object-cover rounded-md mb-4"/>
                        <h3 className="font-bold text-lg">{banner.title}</h3>
                        <p className="text-sm text-[var(--text-secondary)] mb-4">{banner.text}</p>
                        {/* Action buttons are disabled as content is now static */}
                        {/* 
                        <div className="flex justify-end gap-2">
                            <button onClick={() => handleEdit(banner)} className="btn-secondary text-sm">Editar</button>
                            <button onClick={() => handleDelete(banner.id!)} className="bg-red-500 text-white px-3 py-1 rounded-md text-sm hover:bg-red-600">Apagar</button>
                        </div>
                        */}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ManageBanners;