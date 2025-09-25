import React, { useState } from 'react';
import { signUpWithEmail, signInWithEmail, signInWithGoogle, signInWithFacebook } from '../services/firebaseService';
import { Page } from '../types';

interface LoginPageProps {
    onNavigate: (page: string) => void;
}

const LoginPage: React.FC<LoginPageProps> = ({ onNavigate }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [message, setMessage] = useState<string | null>(null);
    const [isSignUp, setIsSignUp] = useState(true); // Default to Sign Up

    const handleAuth = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setMessage(null);
        setLoading(true);

        try {
            if (isSignUp) {
                await signUpWithEmail(email, password);
                setMessage("Verifique o seu e-mail para o link de confirmação! Após confirmar, pode fazer login.");
                setEmail('');
                setPassword('');
            } else {
                await signInWithEmail(email, password);
                // Firebase onAuthStateChanged in App.tsx will handle successful navigation
            }
        } catch (error: any) {
            let friendlyMessage = 'Ocorreu um erro. Por favor, tente novamente mais tarde.';
            switch(error.code) {
                case 'auth/invalid-credential':
                case 'auth/wrong-password':
                case 'auth/user-not-found':
                    friendlyMessage = 'E-mail ou senha inválidos. Por favor, verifique os seus dados.';
                    break;
                case 'auth/email-already-in-use':
                    friendlyMessage = 'Este e-mail já está registado. Por favor, tente fazer login.';
                    break;
                case 'auth/weak-password':
                    friendlyMessage = 'A sua senha deve ter pelo menos 6 caracteres.';
                    break;
                case 'auth/invalid-email':
                    friendlyMessage = 'O formato do e-mail é inválido.';
                    break;
            }
            setError(friendlyMessage);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex items-center justify-center min-h-[70vh] py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-white/75 dark:bg-slate-900/50 backdrop-blur-md border border-gray-200/80 dark:border-slate-800 p-10 rounded-2xl shadow-2xl shadow-purple-500/10">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-[var(--text-headings)]">
                        {isSignUp ? 'Crie a sua Conta para Começar' : 'Aceda à sua Conta'}
                    </h2>
                    <p className="mt-2 text-center text-sm text-[var(--text-secondary)]">
                        {isSignUp ? 'Registe-se para aceder a todas as ferramentas.' : 'Bem-vindo de volta!'}
                    </p>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleAuth}>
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

                    {error && <p className="text-red-500 text-sm text-center animate-fadeInUp">{error}</p>}
                    {message && <p className="text-green-500 text-sm text-center animate-fadeInUp">{message}</p>}

                    <div>
                        <button type="submit" className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-white btn-primary" disabled={loading}>
                            {loading ? <span className="loading-dots">Aguarde</span> : (isSignUp ? 'Registar' : 'Entrar')}
                        </button>
                    </div>
                </form>

                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <div className="w-full border-t border-gray-300 dark:border-slate-700" />
                    </div>
                    <div className="relative flex justify-center text-sm">
                        <span className="px-2 bg-[var(--bg-secondary)] text-[var(--text-secondary)]">
                            Ou continue com
                        </span>
                    </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                    <div>
                        <button onClick={signInWithGoogle} className="w-full inline-flex justify-center py-3 px-4 border border-gray-300 dark:border-slate-700 rounded-md shadow-sm bg-white dark:bg-slate-800 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-slate-700">
                            <i className="fab fa-google mr-2"></i> Google
                        </button>
                    </div>
                    <div>
                        <button onClick={signInWithFacebook} className="w-full inline-flex justify-center py-3 px-4 border border-gray-300 dark:border-slate-700 rounded-md shadow-sm bg-white dark:bg-slate-800 text-sm font-medium text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-slate-700">
                           <i className="fab fa-facebook-f mr-2"></i> Facebook
                        </button>
                    </div>
                </div>

                <p className="mt-2 text-center text-sm text-gray-600 dark:text-gray-400">
                    {isSignUp ? 'Já tem uma conta?' : 'Ainda não tem conta?'}
                    <button onClick={() => setIsSignUp(!isSignUp)} className="font-medium text-purple-600 hover:text-purple-500 ml-1">
                        {isSignUp ? 'Entrar' : 'Registe-se'}
                    </button>
                </p>
            </div>
        </div>
    );
};

export default LoginPage;