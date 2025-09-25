import React, { useState, useEffect, useMemo } from 'react';
import { DesignElement, CalendarPost, Page } from '../types';
import { loadDesignElements, fetchAllCalendarPosts } from '../services/firebaseService';

const DESIGN_ID = 'default-design';

interface MyContentPageProps {
    onNavigate: (page: string) => void;
}

const platformIcons: { [key: string]: string } = {
    instagram: 'fab fa-instagram text-[#E1306C]',
    facebook: 'fab fa-facebook text-[#1877F2]',
    linkedin: 'fab fa-linkedin text-[#0A66C2]',
    tiktok: 'fab fa-tiktok text-black dark:text-white',
    youtube: 'fab fa-youtube text-[#FF0000]',
};

const MyContentPage: React.FC<MyContentPageProps> = ({ onNavigate }) => {
    const [designElements, setDesignElements] = useState<DesignElement[]>([]);
    const [posts, setPosts] = useState<CalendarPost[]>([]);
    const [loading, setLoading] = useState({ design: true, posts: true });
    const [error, setError] = useState({ design: '', posts: '' });

    // Filter states
    const [filterType, setFilterType] = useState<'all' | 'design' | 'posts'>('all');
    const [filterPlatform, setFilterPlatform] = useState<string>('all');
    const [sortBy, setSortBy] = useState<'newest' | 'oldest'>('newest');

    useEffect(() => {
        const loadContent = async () => {
            // Load Design
            try {
                const designData = await loadDesignElements(DESIGN_ID);
                setDesignElements(designData || []);
            } catch (err) {
                console.error(err);
                setError(prev => ({ ...prev, design: 'Falha ao carregar o design.' }));
            } finally {
                setLoading(prev => ({ ...prev, design: false }));
            }

            // Load Posts
            try {
                const postsData = await fetchAllCalendarPosts();
                setPosts(postsData || []);
            } catch (err) {
                console.error(err);
                setError(prev => ({ ...prev, posts: 'Falha ao carregar os posts agendados.' }));
            } finally {
                setLoading(prev => ({ ...prev, posts: false }));
            }
        };

        loadContent();
    }, []);

    const uniquePlatforms = useMemo(() => [...new Set(posts.map(p => p.platform))], [posts]);

    const filteredAndSortedPosts = useMemo(() => {
        let tempPosts = [...posts];

        if (filterPlatform !== 'all') {
            tempPosts = tempPosts.filter(post => post.platform === filterPlatform);
        }

        tempPosts.sort((a, b) => {
            const dateA = new Date(`${a.scheduled_at}T${a.time || '00:00'}`);
            const dateB = new Date(`${b.scheduled_at}T${b.time || '00:00'}`);
            if (sortBy === 'newest') {
                return dateB.getTime() - dateA.getTime();
            } else {
                return dateA.getTime() - dateB.getTime();
            }
        });

        return tempPosts;
    }, [posts, filterPlatform, sortBy]);
    
    const getFilterButtonClasses = (type: typeof filterType) => {
         return `px-4 py-2 text-sm font-medium transition-colors duration-200 ${filterType === type ? 'bg-purple-600 text-white z-10' : 'bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-slate-600'}`;
    };


    return (
        <section id="my-content-page">
             <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Meu Conteúdo</h2>
            {/* Filter Bar */}
            <div className="bg-white dark:bg-slate-900/50 border border-gray-200 dark:border-slate-800 p-4 rounded-lg mb-8 flex flex-wrap items-center gap-x-6 gap-y-4">
                <div>
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400 mr-3">Mostrar:</span>
                    <div className="inline-flex rounded-md shadow-sm" role="group">
                        <button type="button" onClick={() => setFilterType('all')} className={`${getFilterButtonClasses('all')} rounded-l-lg border border-gray-300 dark:border-slate-600`}>Todos</button>
                        <button type="button" onClick={() => setFilterType('design')} className={`${getFilterButtonClasses('design')} border-y border-gray-300 dark:border-slate-600`}>Design</button>
                        <button type="button" onClick={() => setFilterType('posts')} className={`${getFilterButtonClasses('posts')} rounded-r-lg border border-gray-300 dark:border-slate-600`}>Posts</button>
                    </div>
                </div>
                
                {filterType !== 'design' && (
                     <div className="flex flex-wrap items-center gap-x-6 gap-y-4 flex-1">
                        <div>
                            <label htmlFor="platform-filter" className="text-sm font-medium text-gray-600 dark:text-gray-400 mr-2">Plataforma:</label>
                            <select id="platform-filter" value={filterPlatform} onChange={e => setFilterPlatform(e.target.value)} className="form-select p-2 rounded-md text-sm min-w-[150px]">
                                <option value="all">Todas</option>
                                {uniquePlatforms.map(p => <option key={p} value={p} className="capitalize">{p}</option>)}
                            </select>
                        </div>
                        <div>
                            <label htmlFor="sort-by" className="text-sm font-medium text-gray-600 dark:text-gray-400 mr-2">Ordenar por:</label>
                             <select id="sort-by" value={sortBy} onChange={e => setSortBy(e.target.value as 'newest' | 'oldest')} className="form-select p-2 rounded-md text-sm min-w-[150px]">
                                <option value="newest">Mais Recentes</option>
                                <option value="oldest">Mais Antigos</option>
                            </select>
                        </div>
                    </div>
                )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Design Section */}
                {(filterType === 'all' || filterType === 'design') && (
                    <div className="bg-white dark:bg-slate-900/50 border border-gray-200 dark:border-slate-800 p-6 rounded-lg shadow-lg">
                        <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Meu Design</h3>
                        {loading.design ? <p>A carregar design...</p> : error.design ? <p className="text-red-500">{error.design}</p> : (
                            <div className="bg-gray-100 dark:bg-slate-800 p-4 rounded-lg relative aspect-video overflow-hidden">
                                {designElements.length > 0 ? (
                                    designElements.map(el => (
                                        <div key={el.id} style={{
                                            position: 'absolute',
                                            transform: `translate(${el.x}px, ${el.y}px)`,
                                            width: el.width,
                                            height: el.height,
                                            backgroundColor: el.background_color,
                                            color: el.color,
                                            fontSize: el.font_size
                                        }}>
                                            {el.type === 'image' ? <img src={el.src} alt="" className="w-full h-full object-cover"/> : el.content}
                                        </div>
                                    ))
                                ) : <p className="text-gray-500">Nenhum elemento de design encontrado.</p>}
                            </div>
                        )}
                        <button onClick={() => onNavigate(Page.Editor)} className="btn-secondary mt-4">Editar Design</button>
                    </div>
                )}

                {/* Scheduled Posts Section */}
                {(filterType === 'all' || filterType === 'posts') && (
                    <div className="bg-white dark:bg-slate-900/50 border border-gray-200 dark:border-slate-800 p-6 rounded-lg shadow-lg">
                        <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">Posts Agendados</h3>
                        {loading.posts ? <p>A carregar posts...</p> : error.posts ? <p className="text-red-500">{error.posts}</p> : (
                            <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
                                {filteredAndSortedPosts.length > 0 ? (
                                    filteredAndSortedPosts.map(post => (
                                        <div key={post.id} className="bg-gray-50 dark:bg-black/20 p-4 rounded-lg border border-gray-200 dark:border-slate-700">
                                            <div className="flex justify-between items-start">
                                                <div className="flex items-center gap-3">
                                                    <i className={`${platformIcons[post.platform] || 'fas fa-globe'} text-2xl`}></i>
                                                    <div>
                                                        <p className="font-semibold text-gray-800 dark:text-gray-200">{new Date(`${post.scheduled_at}T${post.time || '00:00'}`).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}</p>
                                                        <p className="text-sm text-gray-600 dark:text-gray-400">{post.content}</p>
                                                    </div>
                                                </div>
                                                <button className="text-gray-400 dark:text-gray-500 hover:text-red-500 text-xs">&times;</button>
                                            </div>
                                        </div>
                                    ))
                                ) : <p className="text-gray-500">Nenhum post agendado encontrado.</p>}
                            </div>
                        )}
                        <button onClick={() => onNavigate(Page.SocialMediaScheduling)} className="btn-secondary mt-4">Ver Calendário</button>
                    </div>
                )}
            </div>
        </section>
    );
};

export default MyContentPage;