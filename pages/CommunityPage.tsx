import React, { useState, useMemo } from 'react';
import { Page } from '../types';

interface CommunityPageProps {
    onNavigate: (page: string) => void;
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

const topImagesOfWeek = [
    {
        id: 1,
        rank: 1,
        imageUrl: 'https://picsum.photos/seed/comm1/500/700',
        creatorName: 'Artista Criativo',
        creatorAvatar: 'https://i.pravatar.cc/40?img=1',
        prompt: 'Um astronauta surfando numa onda cósmica, estilo vaporwave.',
        votes: 1253,
    },
    {
        id: 3,
        rank: 2,
        imageUrl: 'https://picsum.photos/seed/comm3/500/800',
        creatorName: 'Mestre do Marketing',
        creatorAvatar: 'https://i.pravatar.cc/40?img=3',
        prompt: 'Criativo de anúncio para o lançamento de um novo tênis de corrida, focado em velocidade.',
        votes: 1102,
    },
    {
        id: 5,
        rank: 3,
        imageUrl: 'https://picsum.photos/seed/comm5/500/500',
        creatorName: 'Lenda do Design',
        creatorAvatar: 'https://i.pravatar.cc/40?img=5',
        prompt: 'Mascote para uma startup de tecnologia, um robô amigável em estilo 3D.',
        votes: 988,
    },
];

const studioChoice = {
    id: 4,
    imageUrl: 'https://picsum.photos/seed/comm4/800/500',
    creatorName: 'Gênio do Conteúdo',
    creatorAvatar: 'https://i.pravatar.cc/40?img=4',
    prompt: 'Capa para um canal do YouTube sobre culinária vegana, cores vibrantes.',
    reason: 'Pela composição de cores excepcional e pela forma como a imagem transmite sabor e frescor, capturando perfeitamente o tema proposto.',
};

const hallOfFameCreators = [
    { id: 1, name: 'Artista Criativo', avatar: 'https://i.pravatar.cc/80?img=1', title: 'Mestre das Paisagens Fantásticas' },
    { id: 2, name: 'Designer Visionário', avatar: 'https://i.pravatar.cc/80?img=2', title: 'Pioneiro do Minimalismo' },
    { id: 5, name: 'Lenda do Design', avatar: 'https://i.pravatar.cc/80?img=5', title: 'Arquiteto de Personagens' },
];

// Mock data for the leaderboard (Gamificação)
const leaderboardUsers = [
    { id: 1, name: 'Artista Criativo', avatar: 'https://i.pravatar.cc/40?img=1', points: 12500 },
    { id: 2, name: 'Designer Visionário', avatar: 'https://i.pravatar.cc/40?img=2', points: 11800 },
    { id: 3, name: 'Lenda do Design', avatar: 'https://i.pravatar.cc/40?img=5', points: 10500 },
    { id: 4, name: 'Mestre do Marketing', avatar: 'https://i.pravatar.cc/40?img=3', points: 9800 },
    { id: 5, name: 'Gênio do Conteúdo', avatar: 'https://i.pravatar.cc/40?img=4', points: 9250 },
    { id: 6, name: 'Guru Digital', avatar: 'https://i.pravatar.cc/40?img=6', points: 8500 },
    { id: 7, name: 'Inovador Digital', avatar: 'https://i.pravatar.cc/40?img=7', points: 7600 },
    { id: 8, name: 'Estrategista Visual', avatar: 'https://i.pravatar.cc/40?img=8', points: 6900 },
].sort((a, b) => b.points - a.points); // Ensure it's sorted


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

const GalleryItemCard: React.FC<{ item: typeof galleryItems[0] }> = ({ item }) => (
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
);

const LeaderboardItem: React.FC<{ user: typeof leaderboardUsers[0]; rank: number }> = ({ user, rank }) => {
    const rankColors: { [key: number]: string } = {
        1: 'bg-gradient-to-r from-yellow-400 to-amber-500 text-white',
        2: 'bg-gradient-to-r from-slate-300 to-slate-400 text-slate-800',
        3: 'bg-gradient-to-r from-amber-600 to-yellow-700 text-white',
    };

    const rankIcons: { [key: number]: string } = {
        1: 'fas fa-trophy text-yellow-300',
        2: 'fas fa-medal text-slate-300',
        3: 'fas fa-award text-yellow-600',
    };
    
    const cardBg = rank <= 3 ? 'bg-slate-800/50' : 'bg-slate-900/30';

    return (
        <div className={`flex items-center p-4 rounded-lg border border-slate-700/50 transition-all hover:bg-slate-800 ${cardBg}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg mr-4 flex-shrink-0 ${rankColors[rank] || 'bg-slate-700 text-slate-300'}`}>
                {rank}
            </div>
            <img src={user.avatar} alt={user.name} className="w-12 h-12 rounded-full mr-4 border-2 border-slate-600" />
            <div className="flex-grow">
                <p className="font-bold text-white flex items-center">
                    {user.name}
                    {rankIcons[rank] && <i className={`${rankIcons[rank]} ml-2`}></i>}
                </p>
            </div>
            <div className="text-right">
                <p className="font-bold text-lg text-purple-400">{user.points.toLocaleString('pt-BR')}</p>
                <p className="text-xs text-slate-500">pontos</p>
            </div>
        </div>
    );
};

const TopImageCard: React.FC<{ item: typeof topImagesOfWeek[0]; isFirstPlace?: boolean }> = ({ item, isFirstPlace = false }) => {
    const rankColors: { [key: number]: string } = {
        1: 'border-yellow-400',
        2: 'border-slate-400',
        3: 'border-amber-600',
    };
    const rankIcons: { [key: number]: string } = {
        1: 'fas fa-trophy text-yellow-400',
        2: 'fas fa-medal text-slate-400',
        3: 'fas fa-award text-amber-600',
    };

    return (
        <div className={`relative group bg-slate-800 rounded-lg overflow-hidden border-4 shadow-lg transition-all duration-300 ${rankColors[item.rank]} ${isFirstPlace ? 'scale-105 shadow-2xl shadow-yellow-400/20' : 'hover:scale-105'}`}>
            <img src={item.imageUrl} alt={item.prompt} className="w-full h-auto object-cover" />
            <div className="absolute top-2 left-2 bg-black/70 p-2 rounded-full flex items-center justify-center">
                <i className={`${rankIcons[item.rank]} text-2xl`}></i>
            </div>
             <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent p-4 flex flex-col justify-end">
                <div className="flex items-center">
                    <img src={item.creatorAvatar} alt={item.creatorName} className="w-8 h-8 rounded-full border-2 border-white/50" />
                    <div className="ml-3">
                        <p className="font-bold text-white text-sm">{item.creatorName}</p>
                        <p className="text-xs text-slate-300">{item.votes.toLocaleString()} votos</p>
                    </div>
                </div>
                 <p className="text-xs text-slate-400 mt-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 max-h-0 group-hover:max-h-20 overflow-hidden">
                    <span className="font-semibold text-purple-300">Prompt:</span> {item.prompt}
                </p>
            </div>
        </div>
    );
};


const CommunityPage: React.FC<CommunityPageProps> = ({ onNavigate }) => {
    const [activeTab, setActiveTab] = useState<'gallery' | 'forums' | 'challenge' | 'ranking' | 'highlights'>('highlights');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredGalleryItems = useMemo(() => {
        if (!searchTerm.trim()) {
            return galleryItems;
        }
        const lowercasedTerm = searchTerm.toLowerCase();
        return galleryItems.filter(item =>
            item.creatorName.toLowerCase().includes(lowercasedTerm) ||
            item.prompt.toLowerCase().includes(lowercasedTerm)
        );
    }, [searchTerm]);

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

            <div className="border-b border-white/10 mb-8 flex justify-center gap-2 sm:gap-4 flex-wrap">
                 <TabButton active={activeTab === 'highlights'} onClick={() => setActiveTab('highlights')}>
                    <i className="fas fa-star mr-2"></i>Destaques
                </TabButton>
                <TabButton active={activeTab === 'challenge'} onClick={() => setActiveTab('challenge')}>
                    <i className="fas fa-trophy mr-2"></i>Desafios
                </TabButton>
                <TabButton active={activeTab === 'gallery'} onClick={() => setActiveTab('gallery')}>
                    <i className="fas fa-images mr-2"></i>Galeria
                </TabButton>
                 <TabButton active={activeTab === 'ranking'} onClick={() => setActiveTab('ranking')}>
                    <i className="fas fa-medal mr-2"></i>Ranking
                </TabButton>
                <TabButton active={activeTab === 'forums'} onClick={() => setActiveTab('forums')}>
                    <i className="fas fa-comments mr-2"></i>Fóruns
                </TabButton>
            </div>

            <div className="animate-fadeIn">
                {activeTab === 'highlights' && (
                    <div className="space-y-20">
                        {/* Section 1: Melhores da Semana */}
                        <section>
                            <div className="text-center mb-12">
                                <h2 className="text-3xl font-bold text-white">🏆 Melhores Imagens da Semana</h2>
                                <p className="text-slate-400 mt-2">As criações mais votadas pela comunidade nos últimos 7 dias.</p>
                            </div>
                            <div className="flex flex-col md:flex-row justify-center items-center gap-8">
                                <div className="w-full md:w-1/4">
                                    <TopImageCard item={topImagesOfWeek[1]} />
                                </div>
                                <div className="w-full md:w-1/3 order-first md:order-none">
                                    <TopImageCard item={topImagesOfWeek[0]} isFirstPlace />
                                </div>
                                <div className="w-full md:w-1/4">
                                    <TopImageCard item={topImagesOfWeek[2]} />
                                </div>
                            </div>
                        </section>

                        {/* Section 2: Escolha do Estúdio */}
                        <section>
                            <div className="text-center mb-12">
                                <h2 className="text-3xl font-bold text-white">✨ Escolha do Estúdio</h2>
                                <p className="text-slate-400 mt-2">Uma criação de destaque selecionada pela nossa equipa.</p>
                            </div>
                            <div className="max-w-4xl mx-auto bg-slate-900/50 p-6 rounded-2xl border border-purple-500/30 shadow-2xl shadow-purple-500/10 flex flex-col md:flex-row gap-6 items-center">
                                <img src={studioChoice.imageUrl} alt="Escolha do Estúdio" className="w-full md:w-1/2 rounded-lg object-cover" />
                                <div className="flex-1 space-y-4">
                                    <div className="flex items-center">
                                        <img src={studioChoice.creatorAvatar} alt={studioChoice.creatorName} className="w-10 h-10 rounded-full border-2 border-slate-600" />
                                        <p className="ml-3 font-bold text-white">{studioChoice.creatorName}</p>
                                    </div>
                                    <blockquote className="text-slate-300 italic border-l-4 border-purple-500 pl-4">
                                        "{studioChoice.reason}"
                                    </blockquote>
                                    <p className="text-xs text-slate-500"><span className="font-semibold text-purple-400">Prompt:</span> {studioChoice.prompt}</p>
                                </div>
                            </div>
                        </section>

                        {/* Section 3: Hall da Fama */}
                        <section>
                             <div className="text-center mb-12">
                                <h2 className="text-3xl font-bold text-white">👑 Hall da Fama</h2>
                                <p className="text-slate-400 mt-2">Reconhecimento aos criadores que consistentemente elevam o nível da comunidade.</p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                                {hallOfFameCreators.map(creator => (
                                    <div key={creator.id} className="bg-slate-800/50 p-6 rounded-2xl border border-yellow-400/20 text-center flex flex-col items-center transition-all hover:bg-slate-800 hover:shadow-xl hover:shadow-yellow-400/10 hover:-translate-y-1">
                                        <img src={creator.avatar} alt={creator.name} className="w-24 h-24 rounded-full border-4 border-yellow-400/50 mb-4" />
                                        <h4 className="text-xl font-bold text-white">{creator.name}</h4>
                                        <p className="text-sm text-yellow-400">{creator.title}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>
                )}
                {activeTab === 'gallery' && (
                    <div>
                        <div className="max-w-md mx-auto mb-12">
                            <div className="relative">
                                <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
                                <input
                                    type="text"
                                    placeholder="Pesquisar por criador, prompt..."
                                    className="w-full form-input bg-slate-800/50 border-slate-700 text-white p-3 pl-12 rounded-lg focus:ring-purple-500 focus:border-purple-500"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    aria-label="Pesquisar na galeria"
                                />
                            </div>
                        </div>

                        {filteredGalleryItems.length > 0 ? (
                            <div className="masonry-grid">
                                {filteredGalleryItems.map(item => (
                                    <div key={item.id} className="masonry-item mb-6 break-inside-avoid">
                                        <GalleryItemCard item={item} />
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-16 text-slate-400">
                                <i className="fas fa-search-minus fa-3x mb-4"></i>
                                <p className="font-semibold text-white text-lg">Nenhum resultado encontrado</p>
                                <p>Tente uma pesquisa diferente para "{searchTerm}".</p>
                            </div>
                        )}
                    </div>
                )}
                
                {activeTab === 'ranking' && (
                    <div className="max-w-4xl mx-auto space-y-4">
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-white">🏆 Ranking da Semana 🏆</h2>
                            <p className="text-slate-400 mt-2">Os 5 criadores mais engajados desta semana!</p>
                        </div>
                        <div className="space-y-4 mb-16">
                            {leaderboardUsers.slice(0, 5).map((user, index) => (
                               <LeaderboardItem key={user.id} user={user} rank={index + 1} />
                            ))}
                        </div>
                
                        <div className="text-center mb-8">
                            <h2 className="text-3xl font-bold text-white">Ranking Geral</h2>
                            <p className="text-slate-400 mt-2">Veja quem são os membros mais engajados da comunidade!</p>
                        </div>
                        {leaderboardUsers.map((user, index) => (
                           <LeaderboardItem key={user.id} user={user} rank={index + 1} />
                        ))}
                    </div>
                )}

                {activeTab === 'challenge' && (
                    <div className="space-y-12">
                        <div className="text-center p-8 bg-white/5 dark:bg-slate-900/30 rounded-lg border border-white/10 shadow-lg max-w-4xl mx-auto">
                            <i className="fas fa-trophy text-5xl text-yellow-400 mb-4 animate-pulse"></i>
                            <h2 className="text-3xl font-bold text-white">Desafio Criativo da Semana</h2>
                            <p className="mt-2 text-xl text-slate-300 font-semibold">Tema: Futuro Cyberpunk</p>
                            <p className="mt-4 text-slate-400 max-w-2xl mx-auto">
                                Crie uma imagem que capture a essência de um futuro cyberpunk. Pense em cidades verticais, chuva de néon, tecnologia avançada e a fusão entre o homem e a máquina. Deixe sua imaginação voar!
                            </p>
                            <button
                                onClick={() => onNavigate(Page.ImageGenerator)}
                                className="mt-6 btn-primary"
                            >
                                <i className="fas fa-magic-wand-sparkles mr-2"></i>
                                Participar do Desafio
                            </button>
                        </div>
                        <div>
                            <h3 className="text-2xl font-bold text-white text-center mb-8">Últimos Envios do Desafio</h3>
                             <div className="masonry-grid">
                                {galleryItems.map(item => (
                                    <div key={item.id} className="masonry-item mb-6 break-inside-avoid">
                                        <GalleryItemCard item={item} />
                                    </div>
                                ))}
                            </div>
                        </div>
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