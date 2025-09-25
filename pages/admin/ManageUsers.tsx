import React, { useState } from 'react';

const mockUsers = [
    { id: 1, name: 'João Silva', email: 'joao.silva@example.com', plan: 'Pro', status: 'Ativo' },
    { id: 2, name: 'Maria Oliveira', email: 'maria.o@example.com', plan: 'Start', status: 'Ativo' },
    { id: 3, name: 'Carlos Pereira', email: 'carlos.p@example.com', plan: 'Free (Influencer)', status: 'Ativo' },
    { id: 4, name: 'Ana Costa', email: 'ana.costa@example.com', plan: 'Pro', status: 'Inativo' },
];

const ManageUsers: React.FC = () => {
    const [users, setUsers] = useState(mockUsers);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [influencerEmail, setInfluencerEmail] = useState('');
    const [influencerName, setInfluencerName] = useState('');

    const handleCreateInfluencer = (e: React.FormEvent) => {
        e.preventDefault();
        console.log(`Creating influencer account for ${influencerName} with email ${influencerEmail}`);
        // Here you would call your backend service to create the user
        alert(`Conta de influencer para ${influencerName} criada com sucesso!`);
        setIsModalOpen(false);
        setInfluencerEmail('');
        setInfluencerName('');
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-[var(--text-headings)]">Gerir Utilizadores</h2>
                <button onClick={() => setIsModalOpen(true)} className="btn-primary">Criar Conta Free (Influencer)</button>
            </div>

            <div className="bg-[var(--bg-secondary)] p-4 rounded-lg shadow-md border border-[var(--border-primary)]">
                 <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs uppercase bg-[var(--bg-tertiary)]">
                            <tr>
                                <th className="px-6 py-3">Nome</th>
                                <th className="px-6 py-3">E-mail</th>
                                <th className="px-6 py-3">Plano</th>
                                <th className="px-6 py-3">Status</th>
                                <th className="px-6 py-3 text-right">Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(user => (
                                <tr key={user.id} className="border-b border-[var(--border-primary)]">
                                    <td className="px-6 py-4 font-medium">{user.name}</td>
                                    <td className="px-6 py-4">{user.email}</td>
                                    <td className="px-6 py-4">{user.plan}</td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 text-xs rounded-full ${user.status === 'Ativo' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                            {user.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="font-medium text-purple-600 dark:text-purple-500 hover:underline">Ver Detalhes</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {isModalOpen && (
                <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
                    <div className="bg-[var(--bg-secondary)] p-8 rounded-lg shadow-xl w-full max-w-md">
                        <h3 className="text-2xl font-bold mb-6">Criar Conta Influencer</h3>
                        <form onSubmit={handleCreateInfluencer} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium mb-1">Nome do Influencer</label>
                                <input type="text" value={influencerName} onChange={(e) => setInfluencerName(e.target.value)} className="w-full form-input" required />
                            </div>
                            <div>
                                <label className="block text-sm font-medium mb-1">E-mail do Influencer</label>
                                <input type="email" value={influencerEmail} onChange={(e) => setInfluencerEmail(e.target.value)} className="w-full form-input" required />
                            </div>
                            <div className="flex justify-end gap-4 pt-4">
                                <button type="button" onClick={() => setIsModalOpen(false)} className="btn-secondary">Cancelar</button>
                                <button type="submit" className="btn-primary">Criar Conta</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default ManageUsers;
