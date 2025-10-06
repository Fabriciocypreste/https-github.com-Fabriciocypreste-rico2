import React, { useState } from 'react';
import { Page } from '../types';

interface AdminLoginPageProps {
    onLoginSuccess: () => void;
    onNavigate: (page: string) => void;
}

const AdminLoginPage: React.FC<AdminLoginPageProps> = ({ onLoginSuccess, onNavigate }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setIsLoading(true);

        setTimeout(() => {
            if (email.toLowerCase() === 'admin@publixy.com' && password === 'admin123') {
                sessionStorage.setItem('publixy_admin_auth', 'true');
                onLoginSuccess();
                onNavigate(Page.Admin);
            } else {
                setError('Credenciais de administrador inválidas.');
            }
            setIsLoading(false);
        }, 500);
    };

    return (
        <section className="flex items-center justify-center min-h-screen bg-slate-900 p-4">
            <div className="max-w-md w-full space-y-8 bg-slate-800 p-10 rounded-2xl border border-slate-700 shadow-2xl">
                <div>
                    <img className="mx-auto h-12 w-auto" src="https://rmjconcept.com/logotipo.png" alt="Publixy" />
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-white">
                        Acesso ao CMS
                    </h2>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    <div className="rounded-md shadow-sm -space-y-px">
                        <div>
                            <label htmlFor="email-address" className="sr-only">E-mail</label>
                            <input
                                id="email-address"
                                name="email"
                                type="email"
                                autoComplete="email"
                                required
                                className="appearance-none rounded-none relative block w-full px-3 py-3 border border-slate-700 bg-slate-900 text-white placeholder-slate-400 focus:outline-none focus:ring-purple-500 focus:border-purple-500 focus:z-10 sm:text-sm rounded-t-md"
                                placeholder="E-mail de Administrador"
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
                                className="appearance-none rounded-none relative block w-full px-3 py-3 border border-slate-700 bg-slate-900 text-white placeholder-slate-400 focus:outline-none focus:ring-purple-500 focus:border-purple-500 focus:z-10 sm:text-sm rounded-b-md"
                                placeholder="Senha"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    {error && <p className="text-red-400 text-sm text-center">{error}</p>}

                    <div>
                        <button type="submit" className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-purple-600 hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500 focus:ring-offset-slate-900" disabled={isLoading}>
                            {isLoading ? <span className="loading-dots">A entrar</span> : 'Entrar'}
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
};

export default AdminLoginPage;
