import React, { useState } from 'react';
import { StudioTool } from '../../types';
// Restored static data import
import { studioTools } from '../../constants';

const ManageTools: React.FC = () => {
    // State is now initialized with the static data from constants.ts
    const [tools] = useState<StudioTool[]>(studioTools);

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-[var(--text-headings)]">Gerir Ferramentas</h2>
                {/* Add New button is disabled as content is now static */}
                {/* <button onClick={handleAddNew} className="btn-primary">Adicionar Nova</button> */}
            </div>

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
                                    <td className="px-6 py-4 text-right text-gray-400">
                                        {/* Action buttons are disabled as content is now static */}
                                        <span className="font-medium text-purple-600/50 dark:text-purple-500/50 mr-4">Editar</span>
                                        <span className="font-medium text-red-600/50 dark:text-red-500/50">Apagar</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default ManageTools;