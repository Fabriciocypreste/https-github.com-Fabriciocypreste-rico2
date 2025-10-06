import React, { useState, useEffect, lazy, Suspense } from 'react';
import AdminLoginPage from './AdminLoginPage';
import { Page } from '../types';

const Dashboard = lazy(() => import('./admin/Dashboard'));
const ManageBanners = lazy(() => import('./admin/ManageBanners'));
const ManageTools = lazy(() => import('./admin/ManageTools'));
const ManageTestimonials = lazy(() => import('./admin/ManageTestimonials'));
const ManagePricing = lazy(() => import('./admin/ManagePricing'));
const ManageFaqs = lazy(() => import('./admin/ManageFaqs'));
const ManageUsers = lazy(() => import('./admin/ManageUsers'));
const ManageAffiliates = lazy(() => import('./admin/ManageAffiliates'));

interface AdminPageProps {
    onNavigate: (page: string) => void;
}

const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fa-tachometer-alt' },
    { id: 'banners', label: 'Banners', icon: 'fa-images' },
    { id: 'tools', label: 'Ferramentas', icon: 'fa-tools' },
    { id: 'testimonials', label: 'Depoimentos', icon: 'fa-comment-dots' },
    { id: 'pricing', label: 'Preços', icon: 'fa-dollar-sign' },
    { id: 'faqs', label: 'FAQs', icon: 'fa-question-circle' },
    { id: 'users', label: 'Utilizadores', icon: 'fa-users' },
    { id: 'affiliates', label: 'Afiliados', icon: 'fa-handshake' },
];

const AdminPage: React.FC<AdminPageProps> = ({ onNavigate }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [activePage, setActivePage] = useState('dashboard');

    useEffect(() => {
        const auth = sessionStorage.getItem('publixy_admin_auth') === 'true';
        setIsAuthenticated(auth);
    }, []);

    useEffect(() => {
        const hash = window.location.hash;
        const page = hash.split('/')[1] || 'dashboard';
        setActivePage(page);

        const handleHashChange = () => {
            const newPage = window.location.hash.split('/')[1] || 'dashboard';
            setActivePage(newPage);
        };
        window.addEventListener('hashchange', handleHashChange);
        return () => window.removeEventListener('hashchange', handleHashChange);
    }, []);

    const handleLoginSuccess = () => {
        setIsAuthenticated(true);
    };

    const handleLogout = () => {
        sessionStorage.removeItem('publixy_admin_auth');
        setIsAuthenticated(false);
        onNavigate(Page.Home);
    };

    const handleNav = (page: string) => {
        window.location.hash = `admin/${page}`;
    };

    const renderPage = () => {
        switch (activePage) {
            case 'dashboard': return <Dashboard />;
            case 'banners': return <ManageBanners />;
            case 'tools': return <ManageTools />;
            case 'testimonials': return <ManageTestimonials />;
            case 'pricing': return <ManagePricing />;
            case 'faqs': return <ManageFaqs />;
            case 'users': return <ManageUsers />;
            case 'affiliates': return <ManageAffiliates />;
            default: return <Dashboard />;
        }
    };

    if (!isAuthenticated) {
        return <AdminLoginPage onLoginSuccess={handleLoginSuccess} onNavigate={onNavigate} />;
    }

    return (
        <div className="flex h-screen bg-slate-900 text-slate-200">
            <aside className="w-64 bg-slate-800 p-4 flex flex-col border-r border-slate-700">
                <div className="flex items-center gap-2 mb-8">
                    <img src="https://rmjconcept.com/logotipo.png" alt="Publixy Logo" className="h-8"/>
                    <span className="font-bold text-xl">CMS</span>
                </div>
                <nav className="flex-grow">
                    <ul className="space-y-2">
                        {navItems.map(item => (
                            <li key={item.id}>
                                <button
                                    onClick={() => handleNav(item.id)}
                                    className={`w-full text-left flex items-center gap-3 p-3 rounded-lg transition-colors ${
                                        activePage === item.id 
                                        ? 'bg-purple-600 text-white' 
                                        : 'hover:bg-slate-700'
                                    }`}
                                >
                                    <i className={`fas ${item.icon} w-5 text-center`}></i>
                                    <span>{item.label}</span>
                                </button>
                            </li>
                        ))}
                    </ul>
                </nav>
                <div>
                    <button onClick={() => onNavigate(Page.Home)} className="w-full text-left flex items-center gap-3 p-3 rounded-lg hover:bg-slate-700 transition-colors text-sm">
                        <i className="fas fa-home w-5 text-center"></i>
                        <span>Voltar ao Site</span>
                    </button>
                    <button onClick={handleLogout} className="w-full text-left flex items-center gap-3 p-3 rounded-lg hover:bg-slate-700 transition-colors text-sm text-red-400">
                        <i className="fas fa-sign-out-alt w-5 text-center"></i>
                        <span>Sair</span>
                    </button>
                </div>
            </aside>
            <main className="flex-1 p-8 overflow-y-auto">
                 <Suspense fallback={<div className="text-center">A carregar...</div>}>
                    {renderPage()}
                </Suspense>
            </main>
        </div>
    );
};

export default AdminPage;
