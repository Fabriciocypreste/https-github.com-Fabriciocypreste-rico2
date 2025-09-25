import React, { useState } from 'react';
import { Page } from '../types';

interface CommunityPageProps {
    onNavigate: (page: Page) => void;
}

// Mock data for the gallery
const galleryItems = [
    {
        id: 1,
        imageUrl: 'https://picsum.photos/seed/comm1/500/700',
        creatorName: 'Artista Criativo',
        creatorAvatar: 'https://i.pravatar.cc/40?img=1',
        prompt: 'Um astronauta surfando numa onda cósmica, estilo vaporwave.',
    },
    {
        id: 2,
        imageUrl: 'https://picsum.photos/seed/comm2/500/500',
        creatorName: 'Designer Visionário',
        creatorAvatar: 'https://i.pravatar.cc/40?img=2',
        prompt: 'Logomarca para uma cafeteria chamada "Aroma & Grão", minimalista e moderno.',
    },
    {
        id: 3,
        imageUrl: 'https://picsum.photos/seed/comm3/500/800',
        creatorName: 'Mestre do Marketing',
        creatorAvatar: 'https://i.pravatar.cc/40?img=3',
        prompt: 'Criativo de anúncio para o lançamento de um novo tênis de corrida, focado em velocidade.',
    },
    {
        id: 4,
        imageUrl: 'https://picsum.photos/seed/comm4/500/600',
        creatorName: 'Gênio do Conteúdo',
        creatorAvatar: 'https://i.pravatar.cc/40?img=4',
        prompt: 'Capa para um canal do YouTube sobre culinária vegana, cores vibrantes.',
    },
    {
        id: 5,
        imageUrl: 'https://picsum.photos/seed/comm5/500/500',
        creatorName: 'Lenda do Design',
        creatorAvatar: 'https://i.pravatar.cc/40?img=5',
        prompt: 'Mascote para uma startup de tecnologia, um robô amigável em estilo 3D.',
    },
    {
        id: 6,
        imageUrl: 'https://picsum.photos/seed/comm6/500/750',
        creatorName: 'Guru Digital',
        creatorAvatar: 'https://i.pravatar.cc/40?img=6',
        prompt: 'Flyer para uma festa na praia ao pôr do sol, com tema tropical.',
    },
];

const TabButton: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode }> = ({ active, onClick, children }) => (
    <button
        onClick={onClick}
        className={`px-6 py-3 font-semibold rounded-t-lg transition-colors duration-200 focus:outline-none ${
            active
                ? 'bg-white/5 dark:bg-slate-800/50 border-b-2 border-purple-500 text-white'
                : 'text-slate-400 hover:text-white'
        }`}
    >
        {children}
    </button>
);


const CommunityPage: React.FC<CommunityPageProps> = ({ onNavigate }) => {
    const [activeTab, setActiveTab] = useState<'gallery' | 'forums'>('gallery');

    return (
        <section className="space-y-12 py-8">
            <div className="text-center max-w-3xl mx-auto">
                <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
                    Comunidade Criativa Publixy
                </h1>
                <p className="mt-4 text-lg text-slate-300">
                    Inspire-se, partilhe as suas criações e conecte-se com outros criadores. Este é o seu espaço para explorar o poder da IA.
                </p>
                <button 
                    onClick={() => onNavigate(Page.ImageGenerator)}
                    className="mt-8 btn-primary"
                >
                    <i className="fas fa-magic-wand-sparkles mr-2"></i>
                    Comece a Criar Agora
                </button>
            </div>

            <div className="border-b border-white/10 mb-8 flex justify-center">
                <TabButton active={activeTab === 'gallery'} onClick={() => setActiveTab('gallery')}>
                    <i className="fas fa-images mr-2"></i>Galeria de Inspiração
                </TabButton>
                <TabButton active={activeTab === 'forums'} onClick={() => setActiveTab('forums')}>
                    <i className="fas fa-comments mr-2"></i>Fóruns de Discussão
                </TabButton>
            </div>

            <div>
                {activeTab === 'gallery' && (
                    <div className="masonry-grid">
                        {galleryItems.map(item => (
                            <div key={item.id} className="masonry-item mb-6 break-inside-avoid">
                                <div className="relative group bg-slate-800 rounded-lg overflow-hidden border border-slate-700/50 shadow-lg transition-all duration-300 hover:shadow-2xl hover:shadow-purple-500/20 hover:-translate-y-1">
                                    <img src={item.imageUrl} alt={item.prompt} className="w-full h-auto object-cover" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-100 p-4 flex flex-col justify-end">
                                        <div className="flex items-center mb-2">
                                            <img src={item.creatorAvatar} alt={item.creatorName} className="w-8 h-8 rounded-full border-2 border-white/50" />
                                            <p className="ml-2 font-bold text-white text-sm">{item.creatorName}</p>
                                        </div>
                                        <p className="text-xs text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity duration-300 h-0 group-hover:h-auto">
                                            <span className="font-semibold text-purple-300">Prompt:</span> {item.prompt}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {activeTab === 'forums' && (
                    <div className="text-center py-20 bg-white/5 dark:bg-slate-900/30 rounded-lg border border-white/10">
                        <i className="fas fa-comments text-5xl text-purple-400 mb-4"></i>
                        <h3 className="text-2xl font-bold text-white">Fóruns em Breve!</h3>
                        <p className="text-slate-400 mt-2">Estamos a construir um espaço para discussões, dicas e truques. Volte em breve!</p>
                    </div>
                )}
            </div>
            
            <style>{`
                .masonry-grid {
                    column-count: 1;
                    column-gap: 1.5rem;
                }
                @media (min-width: 640px) {
                    .masonry-grid {
                        column-count: 2;
                    }
                }
                @media (min-width: 1024px) {
                    .masonry-grid {
                        column-count: 3;
                    }
                }
                .masonry-item {
                    break-inside: avoid;
                }
            `}</style>
        </section>
    );
};

export default CommunityPage;
