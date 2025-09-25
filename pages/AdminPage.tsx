import React, { useState } from 'react';
import ManageBanners from './admin/ManageBanners';
import ManageTools from './admin/ManageTools';
import ManageTestimonials from './admin/ManageTestimonials';
import ManagePricing from './admin/ManagePricing';
import ManageFaqs from './admin/ManageFaqs';
import Dashboard from './admin/Dashboard';
import ManageUsers from './admin/ManageUsers';
import ManageAffiliates from './admin/ManageAffiliates';

type AdminSection = 'dashboard' | 'banners' | 'tools' | 'testimonials' | 'pricing' | 'faqs' | 'users' | 'affiliates';

const AdminPage: React.FC = () => {
    const [activeSection, setActiveSection] = useState<AdminSection>('dashboard');

    const renderSection = () => {
        switch (activeSection) {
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

    const NavButton: React.FC<{ section: AdminSection; icon: string; label: string }> = ({ section, icon, label }) => (
        <button
            onClick={() => setActiveSection(section)}
            className={`flex items-center w-full text-left p-3 rounded-lg transition-colors ${
                activeSection === section
                    ? 'bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300 font-semibold'
                    : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5'
            }`}
        >
            <i className={`fas ${icon} w-6 text-center mr-3`}></i>
            <span>{label}</span>
        </button>
    );

    return (
        <div className="flex flex-col lg:flex-row min-h-screen bg-[var(--bg-tertiary)]">
            <aside className="w-full lg:w-64 bg-[var(--bg-secondary)] p-4 border-r border-[var(--border-primary)] flex-shrink-0">
                <h2 className="text-2xl font-bold text-[var(--text-headings)] mb-6">Admin CMS</h2>
                <nav className="space-y-2">
                    <h3 className="px-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">Análises</h3>
                    <NavButton section="dashboard" icon="fa-chart-pie" label="Dashboard" />
                    <NavButton section="users" icon="fa-users" label="Utilizadores" />
                    <NavButton section="affiliates" icon="fa-handshake" label="Afiliados" />
                    <h3 className="px-3 pt-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Conteúdo do Site</h3>
                    <NavButton section="banners" icon="fa-images" label="Banners" />
                    <NavButton section="tools" icon="fa-tools" label="Ferramentas" />
                    <NavButton section="testimonials" icon="fa-comment-alt" label="Depoimentos" />
                    <NavButton section="pricing" icon="fa-dollar-sign" label="Planos de Preços" />
                    <NavButton section="faqs" icon="fa-question-circle" label="FAQ" />
                </nav>
            </aside>
            <main className="flex-grow p-4 sm:p-6 lg:p-8">
                {renderSection()}
            </main>
        </div>
    );
};

export default AdminPage;