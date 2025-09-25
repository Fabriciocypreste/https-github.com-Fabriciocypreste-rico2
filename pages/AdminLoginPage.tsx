import React, { useState } from 'react';
import { signInAdmin } from '../services/firebaseService';

interface AdminLoginPageProps {
    onAdminLogin: () => void;
}

const AdminLoginPage: React.FC<AdminLoginPageProps> = ({ onAdminLogin }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        const result = await signInAdmin(email, password);

        if (result.success) {
            onAdminLogin();
        } else {
            setError(result.error || 'Ocorreu um erro desconhecido.');
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[70vh] py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8">
                <div className="bg-white/75 dark:bg-slate-900/50 backdrop-blur-md border border-gray-200/80 dark:border-slate-800 p-10 rounded-2xl shadow-2xl shadow-purple-500/10">
                    <div>
                        <h2 className="mt-6 text-center text-3xl font-extrabold text-[var(--text-headings)]">
                            Acesso Administrativo
                        </h2>
                    </div>
                    <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                        <div className="rounded-md shadow-sm -space-y-px">
                            <div>
                                <label htmlFor="email-address" className="sr-only">Endereço de e-mail</label>
                                <input
                                    id="email-address"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    className="appearance-none rounded-none relative block w-full px-3 py-3 border border-gray-300 dark:border-slate-700 placeholder-gray-500 text-gray-900 dark:text-white bg-white/50 dark:bg-black/20 rounded-t-md focus:outline-none focus:ring-purple-500 focus:border-purple-500 focus:z-10 sm:text-sm"
                                    placeholder="Endereço de e-mail"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                            </div>
                            <div>
                                <label htmlFor="password" className="sr-only">Senha</label>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="current-password"
                                    required
                                    className="appearance-none rounded-none relative block w-full px-3 py-3 border border-gray-300 dark:border-slate-700 placeholder-gray-500 text-gray-900 dark:text-white bg-white/50 dark:bg-black/20 rounded-b-md focus:outline-none focus:ring-purple-500 focus:border-purple-500 focus:z-10 sm:text-sm"
                                    placeholder="Senha"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                />
                            </div>
                        </div>

                        {error && (
                             <div className="text-center p-3 bg-red-100 dark:bg-red-900/50 border border-red-300 dark:border-red-500/50 rounded-md">
                                <p className="text-red-600 dark:text-red-300 text-sm font-semibold">{error}</p>
                                {error.includes('permissões de administrador') && (
                                     <p className="text-yellow-600 dark:text-yellow-400 text-xs mt-2">
                                        Dica: A sua conta não tem privilégios de administrador. No Firebase, as permissões são geridas através de "Custom Claims", que devem ser definidas por um administrador através de um ambiente de backend (ex: Cloud Functions).
                                    </p>
                                )}
                            </div>
                        )}

                        <div>
                            <button type="submit" className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white btn-primary" disabled={loading}>
                                {loading ? <span className="loading-dots">A verificar</span> : 'Entrar'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default AdminLoginPage;