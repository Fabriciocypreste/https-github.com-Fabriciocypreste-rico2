import React, { useState } from 'react';
import { FaqItem } from '../../types';
// Restored static data import
import { FAQ_DATA } from '../../constants';

const ManageFaqs: React.FC = () => {
    // State is now initialized with the static data from constants.ts
    const [faqs] = useState<FaqItem[]>(FAQ_DATA);

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-[var(--text-headings)]">Gerir FAQ</h2>
                {/* Add New button is disabled as content is now static */}
                {/* <button onClick={handleAddNew} className="btn-primary">Adicionar Nova Pergunta</button> */}
            </div>

            <div className="space-y-4">
                {faqs.map((faq, index) => (
                    <div key={faq.id || index} className="bg-[var(--bg-secondary)] p-4 rounded-lg shadow-md border border-[var(--border-primary)]">
                        <div className="flex justify-between items-start">
                            <div>
                                <h3 className="font-bold">{faq.question}</h3>
                                <p className="text-sm text-[var(--text-secondary)] mt-1">{faq.answer}</p>
                            </div>
                            <div className="flex flex-shrink-0 ml-4 text-gray-400">
                                {/* Action buttons are disabled as content is now static */}
                                <span className="font-medium text-purple-600/50 dark:text-purple-500/50 mr-4">Editar</span>
                                <span className="font-medium text-red-600/50 dark:text-red-500/50">Apagar</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ManageFaqs;