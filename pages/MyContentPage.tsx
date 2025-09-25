import React, { useState, useEffect, useMemo } from 'react';
// FIX: Changed import to a relative path.
import { DesignElement, CalendarPost, Page } from '../types';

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

const ContentCard: React.FC<{ item: any; onNavigate: (page: string) => void }> = ({ item, onNavigate }) => {
    if (item.contentType === 'post') {
        return (
             <div className="bg-white/75 dark:bg-slate-900/50 p-4 rounded-lg border border-gray-200/80 dark:border-slate-800 flex flex-col h-full">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-semibold uppercase text-purple-600 dark:text-purple-400">Post Agendado</span>
                    <i className={`${platformIcons[item.platform] || 'fas fa-share-square'} text-xl`}></i>
                </div>
                <p className="text-sm text-[var(--text-secondary)] flex-grow line-clamp-4">"{item.content}"</p>
                <div className="text-xs text-gray-400 mt-2 pt-2 border-t border-gray-200/80 dark:border-slate-700">
                    Agendado para: {new Date(item.scheduled_at + 'T' + item.time).toLocaleString('pt-BR')}
                </div>
            </div>
        );
    } 
    // This is a simplified representation for the single design from the editor
    else if (item.contentType === 'design') {
        return (
            <div
                onClick={() => onNavigate(Page.Editor)}
                className="bg-white/75 dark:bg-slate-900/50 p-4 rounded-lg border border-gray-200/80 dark:border-slate-800 cursor-pointer hover:border-purple-500 transition-all flex flex-col h-full"
            >
                <div className="flex justify-between items-center mb-2">
                     <span className="text-xs font-semibold uppercase text-cyan-600 dark:text-cyan-400">Design Salvo</span>
                     <i className="fas fa-palette text-xl text-cyan-500"></i>
                </div>
                <div className="w-full flex-grow bg-gray-200 dark:bg-black/20 rounded-md flex items-center justify-center text-gray-400">
                    <p>Pré-visualização do Design</p>
                </div>
                 <p className="text-xs text-gray-400 mt-2 text-center">Clique para editar</p>
            </div>
        );
    }
    return null;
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
        const loadContent = () => {
            // Load Design from local storage
            try {
                const savedDesign = localStorage.getItem('publixy-editor-design-v2');
                if (savedDesign) {
                    const parsed = JSON.parse(savedDesign);
                    if(Array.isArray(parsed) && parsed.length > 0) {
                        setDesignElements(parsed);
                    }
                }
            } catch (err) {
                console.error("Failed to load design from local storage:", err);
                setError(prev => ({ ...prev, design: 'Falha ao carregar designs.' }));
            } finally {
                 setLoading(prev => ({ ...prev, design: false }));
            }

            // Load Posts from local storage
            try {
                const savedPosts = localStorage.getItem('publixy-calendar-posts');
                if(savedPosts) {
                    setPosts(JSON.parse(savedPosts));
                }
            } catch (err) {
                 console.error("Failed to load posts from local storage:", err);
                 setError(prev => ({ ...prev, posts: 'Falha ao carregar posts.' }));
            } finally {
                setLoading(prev => ({ ...prev, posts: false }));
            }
        };

        loadContent();
    }, []);

    const filteredAndSortedContent = useMemo(() => {
        let combinedContent: any[] = [];
        
        if ((filterType === 'all' || filterType === 'design') && designElements.length > 0) {
            // Represent the entire design as a single item in the content list
            const latestElement = designElements.reduce((latest, current) => {
                const latestTimestamp = parseInt(String(latest.id).split('-')[1] || '0');
                const currentTimestamp = parseInt(String(current.id).split('-')[1] || '0');
                return currentTimestamp > latestTimestamp ? current : latest;
            }, designElements[0]);
             combinedContent.push({ ...latestElement, contentType: 'design' });
        }
        
        if (filterType === 'all' || filterType === 'posts') {
            const platformFilteredPosts = filterPlatform === 'all'
                ? posts
                : posts.filter(p => p.platform === filterPlatform);
            combinedContent = [...combinedContent, ...platformFilteredPosts.map(p => ({...p, contentType: 'post'}))];
        }

        combinedContent.sort((a, b) => {
            const getDate = (item: any) => {
                 if (item.contentType === 'post') {
                    return new Date(`${item.scheduled_at}T${item.time}`).getTime();
                 }
                 const timestamp = parseInt(String(item.id).split('-')[1]);
                 return !isNaN(timestamp) ? timestamp : 0;
            }
            const dateA = getDate(a);
            const dateB = getDate(b);
            return sortBy === 'newest' ? dateB - dateA : dateA - dateB;
        });

        return combinedContent;
    }, [designElements, posts, filterType, filterPlatform, sortBy]);


    const platformOptions = useMemo(() => ['all', ...Array.from(new Set(posts.map(p => p.platform)))], [posts]);
    const isAnythingLoading = loading.design || loading.posts;
    const anyError = error.design || error.posts;
    
    return (
        <section id="my-content-page" className="space-y-8">
            <h2 className="text-3xl font-bold text-[var(--text-headings)]">Meu Conteúdo</h2>
            {/* Filter and Sort Controls */}
             <div className="flex flex-col sm:flex-row flex-wrap items-center gap-4 p-4 bg-white/75 dark:bg-slate-900/50 rounded-lg border border-gray-200/80 dark:border-slate-800">
                 <div className="flex items-center gap-2">
                    <label htmlFor="filterType" className="text-sm font-medium text-[var(--text-secondary)]">Mostrar:</label>
                    <select id="filterType" value={filterType} onChange={e => setFilterType(e.target.value as any)} className="form-select text-sm">
                        <option value="all">Tudo</option>
                        <option value="design">Designs</option>
                        <option value="posts">Posts</option>
                    </select>
                </div>
                 {filterType !== 'design' && (
                     <div className="flex items-center gap-2">
                        <label htmlFor="filterPlatform" className="text-sm font-medium text-[var(--text-secondary)]">Plataforma:</label>
                        <select id="filterPlatform" value={filterPlatform} onChange={e => setFilterPlatform(e.target.value)} className="form-select text-sm capitalize">
                            {platformOptions.map(p => <option key={p} value={p}>{p === 'all' ? 'Todas' : p}</option>)}
                        </select>
                    </div>
                 )}
                 <div className="flex items-center gap-2 sm:ml-auto">
                    <label htmlFor="sortBy" className="text-sm font-medium text-[var(--text-secondary)]">Ordenar por:</label>
                    <select id="sortBy" value={sortBy} onChange={e => setSortBy(e.target.value as any)} className="form-select text-sm">
                        <option value="newest">Mais Recentes</option>
                        <option value="oldest">Mais Antigos</option>
                    </select>
                </div>
            </div>

            {/* Content Grid */}
            {isAnythingLoading ? (
                 <div className="text-center p-16 text-[var(--text-secondary)]">A carregar conteúdo...</div>
            ) : anyError ? (
                 <div className="text-center p-16 text-red-500">{anyError}</div>
            ) : filteredAndSortedContent.length === 0 ? (
                <div className="text-center p-16 text-[var(--text-secondary)]">
                    <i className="fas fa-folder-open fa-3x mb-4"></i>
                    <p>Você ainda não tem conteúdo.</p>
                    <button onClick={() => onNavigate(Page.MetaAdsGenerator)} className="mt-4 btn-primary text-sm">Comece a Criar</button>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredAndSortedContent.map((item, index) => (
                         <ContentCard key={item.id || index} item={item} onNavigate={onNavigate} />
                    ))}
                </div>
            )}
        </section>
    );
};

export default MyContentPage;
