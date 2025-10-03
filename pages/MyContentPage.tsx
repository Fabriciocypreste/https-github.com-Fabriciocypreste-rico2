import React, { useState, useEffect, useMemo } from 'react';
import { Page } from '../types';
import { supabase } from '../services/supabaseService';

interface MyContentPageProps {
    onNavigate: (page: string) => void;
}

interface SavedLandingPage {
    id: string;
    project_name: string;
    html_content: string;
    updated_at: string;
    preview_url?: string;
}

interface CalendarPost {
    id: number;
    scheduled_at: string;
    time: string;
    platform: string;
    content: string;
}

const platformIcons: { [key: string]: string } = {
    instagram: 'fab fa-instagram text-[#E1306C]',
    facebook: 'fab fa-facebook text-[#1877F2]',
    linkedin: 'fab fa-linkedin text-[#0A66C2]',
    tiktok: 'fab fa-tiktok text-black dark:text-white',
    youtube: 'fab fa-youtube text-[#FF0000]',
};

const ContentCard: React.FC<{ item: any; onNavigate: (page: string, state?: any) => void; onDelete: (id: string, type: 'page' | 'post') => void; }> = ({ item, onNavigate, onDelete }) => {
    if (item.contentType === 'post') {
        const post = item as CalendarPost;
        return (
             <div className="bg-white/75 dark:bg-slate-900/50 p-4 rounded-lg border border-gray-200/80 dark:border-slate-800 flex flex-col h-full relative group">
                <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-semibold uppercase text-purple-600 dark:text-purple-400">Post Agendado</span>
                    <i className={`${platformIcons[post.platform] || 'fas fa-share-square'} text-xl`}></i>
                </div>
                <p className="text-sm text-[var(--text-secondary)] flex-grow line-clamp-4">"{post.content}"</p>
                <div className="text-xs text-gray-400 mt-2 pt-2 border-t border-gray-200/80 dark:border-slate-700">
                    Agendado para: {new Date(post.scheduled_at + 'T' + post.time).toLocaleString('pt-BR')}
                </div>
            </div>
        );
    } 
    else if (item.contentType === 'page') {
        const page = item as SavedLandingPage;
        const handleEdit = () => {
            sessionStorage.setItem('landingPageHtmlForEditor', page.html_content);
            onNavigate(Page.Editor);
        };
        return (
            <div
                className="bg-white/75 dark:bg-slate-900/50 rounded-lg border border-gray-200/80 dark:border-slate-800 flex flex-col h-full group relative"
            >
                <div className="w-full h-40 bg-gray-200 dark:bg-black/20 rounded-t-md flex items-center justify-center text-gray-400 overflow-hidden">
                    <iframe srcDoc={page.html_content} title={`Preview of ${page.project_name}`} sandbox="" className="w-full h-full transform scale-[0.3] origin-top-left border-0" scrolling="no" />
                </div>
                <div className="p-4 flex flex-col flex-grow">
                    <span className="text-xs font-semibold uppercase text-cyan-600 dark:text-cyan-400">Landing Page</span>
                    <h3 className="font-bold text-[var(--text-headings)] flex-grow truncate">{page.project_name}</h3>
                    <p className="text-xs text-gray-400 mt-1">
                        Última edição: {new Date(page.updated_at).toLocaleDateString('pt-BR')}
                    </p>
                </div>
                <div className="absolute inset-0 bg-black/70 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
                    <button onClick={handleEdit} className="btn-primary">
                        <i className="fas fa-edit mr-2"></i>Editar
                    </button>
                </div>
            </div>
        );
    }
    return null;
};


const MyContentPage: React.FC<MyContentPageProps> = ({ onNavigate }) => {
    const [savedPages, setSavedPages] = useState<SavedLandingPage[]>([]);
    const [posts, setPosts] = useState<CalendarPost[]>([]);
    const [loading, setLoading] = useState({ pages: true, posts: true });
    const [error, setError] = useState({ pages: '', posts: '' });

    useEffect(() => {
        const loadContent = async () => {
            // Load Pages from Supabase
            if (supabase) {
                try {
                    const mockUserId = 'e27b8e8f-eb89-4b95-9b09-35b8a6a3b2ab';
                    const { data, error: dbError } = await supabase
                        .from('landing_pages')
                        .select('*')
                        .eq('user_id', mockUserId);

                    if (dbError) {
                        console.error("Failed to load pages from Supabase:", dbError);
                        setError(prev => ({ ...prev, pages: `Falha ao carregar landing pages: ${dbError.message}` }));
                    } else if (data) {
                        setSavedPages(data as SavedLandingPage[]);
                    }
                } catch (err) {
                    console.error("Unexpected error in loadContent:", err);
                    setError(prev => ({ ...prev, pages: 'Ocorreu um erro inesperado ao carregar o conteúdo.' }));
                } finally {
                    setLoading(prev => ({ ...prev, pages: false }));
                }
            } else {
                setLoading(prev => ({ ...prev, pages: false }));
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

    const combinedContent = useMemo(() => {
        const pagesWithMeta = savedPages.map(p => ({ ...p, contentType: 'page', date: p.updated_at }));
        const postsWithMeta = posts.map(p => ({ ...p, contentType: 'post', date: `${p.scheduled_at}T${p.time}`}));
        
        return [...pagesWithMeta, ...postsWithMeta].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

    }, [savedPages, posts]);


    const isAnythingLoading = loading.pages || loading.posts;
    const anyError = error.pages || error.posts;
    
    return (
        <section id="my-content-page" className="space-y-8">
            <h2 className="text-3xl font-bold text-[var(--text-headings)]">Meu Conteúdo</h2>
            
            {isAnythingLoading ? (
                 <div className="text-center p-16 text-[var(--text-secondary)]">A carregar conteúdo...</div>
            ) : anyError ? (
                 <div className="text-center p-16 text-red-500">{anyError}</div>
            ) : combinedContent.length === 0 ? (
                <div className="text-center p-16 text-[var(--text-secondary)]">
                    <i className="fas fa-folder-open fa-3x mb-4"></i>
                    <p>Você ainda não tem conteúdo.</p>
                    <button onClick={() => onNavigate(Page.CreativeStudio)} className="mt-4 btn-primary text-sm">Comece a Criar</button>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {combinedContent.map((item, index) => (
                         <ContentCard 
                            key={`${item.contentType}-${item.id || index}`} 
                            item={item} 
                            onNavigate={onNavigate} 
                            onDelete={() => {}} // Placeholder for delete functionality
                         />
                    ))}
                </div>
            )}
        </section>
    );
};

export default MyContentPage;