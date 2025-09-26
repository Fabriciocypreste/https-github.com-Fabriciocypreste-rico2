import React, { useState } from 'react';
import { Testimonial } from '../../types';
// Restored static data import
import { testimonials as staticTestimonials } from '../../constants';

const ManageTestimonials: React.FC = () => {
    // State is now initialized with the static data from constants.ts
    const [testimonials] = useState<Testimonial[]>(staticTestimonials);

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-[var(--text-headings)]">Gerir Depoimentos</h2>
                {/* Add New button is disabled as content is now static */}
                {/* <button onClick={handleAddNew} className="btn-primary">Adicionar Novo</button> */}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {testimonials.map((testimonial, index) => (
                    <div key={testimonial.id || index} className="bg-[var(--bg-secondary)] p-4 rounded-lg shadow-md border border-[var(--border-primary)] flex flex-col">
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
                         {/* Action buttons are disabled as content is now static */}
                        {/* 
                        <div className="flex justify-end gap-2 mt-4">
                            <button onClick={() => handleEdit(testimonial)} className="btn-secondary text-sm">Editar</button>
                            <button onClick={() => handleDelete(testimonial.id!)} className="bg-red-500 text-white px-3 py-1 rounded-md text-sm hover:bg-red-600">Apagar</button>
                        </div>
                        */}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ManageTestimonials;