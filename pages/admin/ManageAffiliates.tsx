import React, { useState, useMemo } from 'react';

const mockAffiliates = [
    { id: 1, name: 'Digital Boost', sales: 152, commission: 23280.80 },
    { id: 2, name: 'Marketing Pro', sales: 121, commission: 18502.90 },
    { id: 3, name: 'Influencer Hub', sales: 98, commission: 14992.20 },
    { id: 4, name: 'Vendas Online', sales: 75, commission: 11467.50 },
    { id: 5, name: 'Growth Experts', sales: 52, commission: 7936.40 },
];

const ManageAffiliates: React.FC = () => {
    const [affiliates, setAffiliates] = useState(mockAffiliates);
    const [sortConfig, setSortConfig] = useState<{ key: keyof typeof mockAffiliates[0] | null; direction: 'ascending' | 'descending' }>({ key: 'sales', direction: 'descending' });

    const sortedAffiliates = useMemo(() => {
        let sortableItems = [...affiliates];
        if (sortConfig.key !== null) {
            sortableItems.sort((a, b) => {
                if (a[sortConfig.key!] < b[sortConfig.key!]) {
                    return sortConfig.direction === 'ascending' ? -1 : 1;
                }
                if (a[sortConfig.key!] > b[sortConfig.key!]) {
                    return sortConfig.direction === 'ascending' ? 1 : -1;
                }
                return 0;
            });
        }
        return sortableItems;
    }, [affiliates, sortConfig]);

    const requestSort = (key: keyof typeof mockAffiliates[0]) => {
        let direction: 'ascending' | 'descending' = 'ascending';
        if (sortConfig.key === key && sortConfig.direction === 'ascending') {
            direction = 'descending';
        }
        setSortConfig({ key, direction });
    };

    const getSortIcon = (key: keyof typeof mockAffiliates[0]) => {
        if (sortConfig.key !== key) return <i className="fas fa-sort text-gray-400"></i>;
        if (sortConfig.direction === 'ascending') return <i className="fas fa-sort-up"></i>;
        return <i className="fas fa-sort-down"></i>;
    };

    return (
        <div>
            <h2 className="text-3xl font-bold text-[var(--text-headings)] mb-6">Ranking de Afiliados</h2>
            
            <div className="bg-[var(--bg-secondary)] p-4 rounded-lg shadow-md border border-[var(--border-primary)]">
                 <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs uppercase bg-[var(--bg-tertiary)]">
                            <tr>
                                <th className="px-6 py-3">Ranking</th>
                                <th className="px-6 py-3">Nome</th>
                                <th className="px-6 py-3 cursor-pointer" onClick={() => requestSort('sales')}>
                                    Vendas {getSortIcon('sales')}
                                </th>
                                <th className="px-6 py-3 cursor-pointer" onClick={() => requestSort('commission')}>
                                    Comissão {getSortIcon('commission')}
                                </th>
                                <th className="px-6 py-3 text-right">Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {sortedAffiliates.map((affiliate, index) => (
                                <tr key={affiliate.id} className="border-b border-[var(--border-primary)]">
                                    <td className="px-6 py-4 font-bold">#{index + 1}</td>
                                    <td className="px-6 py-4 font-medium">{affiliate.name}</td>
                                    <td className="px-6 py-4">{affiliate.sales}</td>
                                    <td className="px-6 py-4 text-green-600 font-semibold">R$ {affiliate.commission.toFixed(2).replace('.', ',')}</td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="font-medium text-purple-600 dark:text-purple-500 hover:underline">Ver Detalhes</button>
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

export default ManageAffiliates;
