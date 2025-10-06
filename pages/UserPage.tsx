import React, { useState, useRef, lazy, Suspense, useEffect } from 'react';
import { Page, User } from '../types';
import * as authService from '../services/authService';

// Lazy load tab content components for better performance
const MyContentPage = lazy(() => import('./MyContentPage'));
const BrandKitPage = lazy(() => import('./BrandKitPage'));

type UserPageTab = 'content' | 'kit' | 'subscription' | 'history' | 'logout';

interface UserPageProps {
    onNavigate: (page: string) => void;
    onLogout: () => void;
}

const PhotoUploadModal: React.FC<{
    onClose: () => void;
    onSave: (dataUrl: string) => void;
    currentAvatar: string;
}> = ({ onClose, onSave, currentAvatar }) => {
    const [preview, setPreview] = useState<string | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setPreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSaveClick = () => {
        if (preview) {
            onSave(preview);
        }
    };

    return (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-2xl w-full max-w-md p-6 border border-slate-700">
                <h3 className="text-2xl font-bold text-[var(--text-headings)] mb-4">Alterar Foto de Perfil</h3>
                <div className="flex flex-col items-center gap-4">
                    <div className="w-40 h-40 rounded-full overflow-hidden bg-gray-200 dark:bg-slate-800 flex items-center justify-center">
                        <img src={preview || currentAvatar} alt="Pré-visualização do Avatar" className="w-full h-full object-cover" />
                    </div>
                    <input type="file" accept="image/*" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
                    <button onClick={() => fileInputRef.current?.click()} className="btn-secondary w-full">
                        <i className="fas fa-upload mr-2"></i>
                        Escolher Ficheiro
                    </button>
                </div>
                <div className="flex justify-end gap-4 mt-6">
                    <button onClick={onClose} className="btn-secondary">Cancelar</button>
                    <button onClick={handleSaveClick} className="btn-primary" disabled={!preview}>Guardar</button>
                </div>
            </div>
        </div>
    );
};


const SubscriptionSection = () => (
    <div className="bg-white dark:bg-[var(--bg-tertiary)] border border-gray-200 dark:border-slate-700 p-8 rounded-2xl shadow-lg">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Dados da Assinatura</h3>
        <div className="space-y-4">
            <div className="flex justify-between items-center bg-gray-50 dark:bg-black/20 p-4 rounded-lg">
                <span className="text-gray-600 dark:text-gray-400">Plano Atual:</span>
                <span className="font-bold text-purple-600 dark:text-purple-400 flex items-center">
                    <i className="fas fa-crown text-yellow-400 mr-2"></i>
                    Plano Agência
                </span>
            </div>
            <div className="flex justify-between items-center bg-gray-50 dark:bg-black/20 p-4 rounded-lg">
                <span className="text-gray-600 dark:text-gray-400">Status:</span>
                <span className="font-bold text-green-600 dark:text-green-400">Ativo</span>
            </div>
            <div className="flex justify-between items-center bg-gray-50 dark:bg-black/20 p-4 rounded-lg">
                <span className="text-gray-600 dark:text-gray-400">Próxima Fatura:</span>
                <span className="font-bold text-gray-800 dark:text-gray-200">25 de Dezembro, 2024</span>
            </div>
            <div className="pt-6">
                <button className="w-full btn-secondary">Gerir Assinatura</button>
            </div>
        </div>
    </div>
);

const HistorySection = () => {
    // Mock data
    const historyItems = [
        { id: 1, type: 'Anúncio Meta', title: 'Campanha de verão para sapatos', date: '2024-07-10' },
        { id: 2, type: 'Imagem Gerada', title: 'Um astronauta a surfar numa onda cósmica', date: '2024-07-09' },
        { id: 3, type: 'Post Agendado', title: 'Lançamento do novo produto na próxima semana...', date: '2024-07-09' },
        { id: 4, type: 'Vídeo Gerado', title: 'Um time-lapse de uma cidade futurista', date: '2024-07-08' },
    ];

    return (
        <div className="bg-white dark:bg-slate-900/50 border border-gray-200 dark:border-slate-800 p-8 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Histórico de Criação</h3>
            <div className="space-y-3 max-h-[70vh] overflow-y-auto pr-2">
                {historyItems.map(item => (
                    <div key={item.id} className="bg-gray-50 dark:bg-black/20 p-4 rounded-lg flex justify-between items-center gap-4 hover:bg-gray-100 dark:hover:bg-black/30 transition-colors">
                        <div className="flex-1">
                            <p className="font-semibold text-purple-600 dark:text-purple-400">{item.type}</p>
                            <p className="text-sm text-gray-600 dark:text-gray-400 truncate">{item.title}</p>
                        </div>
                        <span className="text-xs text-gray-500 dark:text-gray-500 whitespace-nowrap">{new Date(item.date).toLocaleDateString('pt-BR')}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};


const UserPage: React.FC<UserPageProps> = ({ onNavigate, onLogout }) => {
    const [activeTab, setActiveTab] = useState<UserPageTab>('content');
    const [currentUser, setCurrentUser] = useState<User | null>(null);
    
    const [avatarUrl, setAvatarUrl] = useState(
        `https://i.pravatar.cc/150?u=default`
    );
    const [showPhotoModal, setShowPhotoModal] = useState(false);
    
    useEffect(() => {
        const user = authService.getCurrentUser();
        setCurrentUser(user);
        if (user) {
            setAvatarUrl(`https://i.pravatar.cc/150?u=${user.email}`);
        }
    }, []);

    const TABS = [
        { id: 'content', label: 'Meu Conteúdo', icon: 'fa-folder' },
        { id: 'kit', label: 'Kit de Marca', icon: 'fa-swatchbook' },
        { id: 'subscription', label: 'Assinatura', icon: 'fa-credit-card' },
        { id: 'history', label: 'Histórico', icon: 'fa-history' },
    ];
    
    const renderTabContent = () => {
        switch (activeTab) {
            case 'content':
                return <MyContentPage onNavigate={onNavigate} />;
            case 'kit':
                return <BrandKitPage />;
            case 'subscription':
                return <SubscriptionSection />;
            case 'history':
                return <HistorySection />;
            default:
                return null;
        }
    };

    const handleSavePhoto = (newAvatarDataUrl: string) => {
        setAvatarUrl(newAvatarDataUrl);
        setShowPhotoModal(false);
    };
    
    if (!currentUser) {
        return <div className="p-8 text-center">A carregar dados do utilizador...</div>;
    }

    return (
        <section id="user-page" className="space-y-8">
             {showPhotoModal && (
                <PhotoUploadModal
                    onClose={() => setShowPhotoModal(false)}
                    onSave={handleSavePhoto}
                    currentAvatar={avatarUrl}
                />
            )}
            {/* User Info Header */}
            <div className="flex flex-col sm:flex-row items-center gap-6 p-6 bg-white dark:bg-slate-900/50 border border-gray-200 dark:border-slate-800 rounded-2xl shadow-lg">
                <div 
                    className="relative group cursor-pointer"
                    onClick={() => setShowPhotoModal(true)}
                >
                    <img src={avatarUrl} alt="User Avatar" className="w-24 h-24 rounded-full border-4 border-purple-500 shadow-md object-cover" />
                    <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <i className="fas fa-camera text-white text-2xl icon-interactive"></i>
                    </div>
                </div>
                <div className="text-center sm:text-left flex-grow">
                    <h2 className="text-3xl font-bold text-[var(--text-headings)]">Minha Conta</h2>
                    <p className="text-[var(--text-secondary)]">{currentUser.email}</p>
                </div>
                <button onClick={onLogout} className="btn-secondary !text-red-500 border-red-500/50 hover:!border-red-500 hover:!bg-red-500/10">
                    <i className="fas fa-sign-out-alt mr-2"></i>Sair
                </button>
            </div>

            {/* Main Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Desktop Sidebar */}
                <aside className="hidden lg:block lg:col-span-1 self-start sticky top-24">
                    <nav className="space-y-2 bg-white dark:bg-slate-900/50 border border-gray-200 dark:border-slate-800 p-4 rounded-lg shadow-lg">
                        {TABS.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id as UserPageTab)}
                                className={`flex items-center w-full text-left p-3 rounded-lg transition-colors ${
                                    activeTab === tab.id
                                        ? 'bg-purple-100 dark:bg-purple-500/20 text-purple-700 dark:text-purple-300'
                                        : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5'
                                }`}
                            >
                                <i className={`fas ${tab.icon} w-6 text-center mr-3 icon-interactive`}></i>
                                <span className="font-medium">{tab.label}</span>
                            </button>
                        ))}
                    </nav>
                </aside>

                {/* Mobile/Tablet Tabs */}
                 <nav className="lg:hidden col-span-1 -mt-4">
                    <div className="flex space-x-1 border-b border-gray-200 dark:border-slate-700 overflow-x-auto pb-px">
                        {TABS.map(tab => (
                             <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id as UserPageTab)}
                                className={`px-4 py-2 font-semibold text-sm whitespace-nowrap transition-colors ${
                                    activeTab === tab.id
                                        ? 'text-purple-600 dark:text-purple-400 border-b-2 border-purple-500'
                                        : 'text-gray-500 dark:text-gray-400 hover:bg-gray-100/50 dark:hover:bg-white/5 rounded-t-md'
                                }`}
                            >
                                <i className={`fas ${tab.icon} mr-2 icon-interactive`}></i>
                                {tab.label}
                            </button>
                        ))}
                    </div>
                </nav>

                {/* Main Content Area */}
                <main className="lg:col-span-3">
                    <Suspense fallback={<div className="p-8 text-center">A carregar...</div>}>
                        {renderTabContent()}
                    </Suspense>
                </main>
            </div>
        </section>
    );
};

export default UserPage;