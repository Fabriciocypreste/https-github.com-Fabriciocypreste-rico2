import React, { useState, useEffect, useCallback } from 'react';
import { CalendarPost, User } from '../types';
import SchedulePostModal from '../components/SchedulePostModal';
import { getCurrentUser } from '../services/authService';

const platformDetails: { [key: string]: { icon: string; color: string; textColor: string } } = {
    instagram: { icon: 'fab fa-instagram', color: 'bg-gradient-to-br from-purple-500 to-pink-500', textColor: 'text-white' },
    facebook: { icon: 'fab fa-facebook-f', color: 'bg-blue-600', textColor: 'text-white' },
    linkedin: { icon: 'fab fa-linkedin-in', color: 'bg-sky-700', textColor: 'text-white' },
    tiktok: { icon: 'fab fa-tiktok', color: 'bg-black', textColor: 'text-white' },
    youtube: { icon: 'fab fa-youtube', color: 'bg-red-600', textColor: 'text-white' },
    default: { icon: 'fas fa-share-square', color: 'bg-gray-500', textColor: 'text-white' },
};

const PostCard: React.FC<{ post: CalendarPost }> = ({ post }) => {
    const platform = platformDetails[post.platform] || platformDetails.default;
    return (
        <div className="bg-white dark:bg-slate-800 p-2.5 rounded-lg border border-gray-200 dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-center mb-2">
                <div className={`w-6 h-6 rounded-md flex items-center justify-center ${platform.color} ${platform.textColor} mr-2`}>
                    <i className={`${platform.icon} text-sm`}></i>
                </div>
                <span className="text-xs font-bold text-gray-800 dark:text-gray-200">{post.time}</span>
            </div>
            <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-3">{post.content}</p>
        </div>
    );
};

const SocialMediaSchedulingPage: React.FC = () => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [posts, setPosts] = useState<CalendarPost[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDate, setSelectedDate] = useState<string | null>(null);
    const [currentUser, setCurrentUser] = useState<User | null>(null);

    useEffect(() => {
        setCurrentUser(getCurrentUser());
    }, []);

    const getStorageKey = useCallback(() => {
        if (currentUser) {
            return `publixy-calendar-posts-${currentUser.id}`;
        }
        return 'publixy-calendar-posts-guest'; // Fallback for guest
    }, [currentUser]);

    const getAllPostsFromStorage = useCallback((): CalendarPost[] => {
        try {
            const postsJSON = localStorage.getItem(getStorageKey());
            return postsJSON ? JSON.parse(postsJSON) : [];
        } catch (e) {
            console.error("Failed to load posts from localStorage", e);
            return [];
        }
    }, [getStorageKey]);
    
    const saveAllPostsToStorage = useCallback((postsToSave: CalendarPost[]) => {
        try {
            localStorage.setItem(getStorageKey(), JSON.stringify(postsToSave));
        } catch (e) {
            console.error("Failed to save posts to localStorage", e);
            alert("Não foi possível guardar o post.");
        }
    }, [getStorageKey]);

    const fetchPosts = useCallback(() => {
        const allPosts = getAllPostsFromStorage();
        setPosts(allPosts);
    }, [getAllPostsFromStorage]);

    useEffect(() => {
        fetchPosts();
    }, [fetchPosts]);

    const changeMonth = (offset: number) => {
        setCurrentDate(prev => {
            const newDate = new Date(prev);
            newDate.setMonth(newDate.getMonth() + offset);
            return newDate;
        });
    };

    const openScheduleModal = (date: string) => {
        setSelectedDate(date);
        setIsModalOpen(true);
    };
    
    const handleSavePost = (post: Omit<CalendarPost, 'id'>) => {
        const allPosts = getAllPostsFromStorage();
        const newPost: CalendarPost = { ...post, id: Date.now() };
        saveAllPostsToStorage([...allPosts, newPost]);
        fetchPosts();
        setIsModalOpen(false);
    };

    const renderCalendar = () => {
        const month = currentDate.getMonth();
        const year = currentDate.getFullYear();
        const firstDayIndex = (new Date(year, month, 1).getDay() + 6) % 7; // Monday is 0
        const lastDay = new Date(year, month + 1, 0).getDate();
        const prevLastDay = new Date(year, month, 0).getDate();
        const days = [];
        
        for (let i = firstDayIndex; i > 0; i--) {
            days.push(<div key={`prev-${i}`} className="min-h-[160px] bg-gray-50 dark:bg-slate-900/40 border-b border-r border-gray-200/80 dark:border-slate-800/50 p-2"><span className="text-sm text-gray-400 dark:text-slate-600">{prevLastDay - i + 1}</span></div>);
        }

        for (let i = 1; i <= lastDay; i++) {
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
            const isToday = new Date().toDateString() === new Date(year, month, i).toDateString();
            const postsForDay = posts.filter(p => p.scheduled_at === dateStr).sort((a,b) => a.time.localeCompare(b.time));
            days.push(
                <div key={dateStr} className={`relative min-h-[160px] p-2 bg-white dark:bg-slate-900/40 border-b border-r border-gray-200/80 dark:border-slate-800/50 transition-colors group flex flex-col gap-2`} >
                    <div className={`font-semibold text-right ${isToday ? 'text-purple-600 dark:text-purple-400' : 'text-gray-700 dark:text-slate-300'}`}>{i}</div>
                    <div className="flex-grow space-y-2">
                        {postsForDay.map(post => <PostCard key={post.id} post={post} />)}
                    </div>
                     <button onClick={() => openScheduleModal(dateStr)} className="absolute top-2 left-2 w-6 h-6 bg-purple-500 text-white rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:scale-110 focus:opacity-100">
                        <i className="fas fa-plus text-xs"></i>
                    </button>
                </div>
            );
        }

        const totalDays = days.length;
        const remainingDays = (7 - (totalDays % 7)) % 7;
        for (let i = 1; i <= remainingDays; i++) {
            days.push(<div key={`next-${i}`} className="min-h-[160px] bg-gray-50 dark:bg-slate-900/40 border-b border-r border-gray-200/80 dark:border-slate-800/50 p-2"><span className="text-sm text-gray-400 dark:text-slate-600">{i}</span></div>);
        }

        return days;
    };

    return (
        <section id="social-media-scheduling-page">
             <div className="bg-white/50 dark:bg-slate-900/50 p-6 sm:p-8 rounded-2xl shadow-xl border border-gray-200/80 dark:border-slate-800 backdrop-blur-sm">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6">
                    <div>
                        <h2 className="text-3xl font-bold text-[var(--text-headings)]">Calendário de Conteúdo</h2>
                        <p className="text-[var(--text-secondary)]">Planeie e visualize as suas publicações.</p>
                    </div>
                    <button onClick={() => openScheduleModal(new Date().toISOString().split('T')[0])} className="btn-primary mt-4 sm:mt-0"><i className="fas fa-plus mr-2"></i>Agendar Post</button>
                </div>
                <div className="w-full">
                    <div className="flex justify-between items-center p-4">
                        <button onClick={() => changeMonth(-1)} className="text-2xl text-gray-500 hover:text-purple-600 transition-colors"><i className="fas fa-chevron-left"></i></button>
                        <h3 className="text-2xl font-bold text-gray-800 dark:text-gray-200">{currentDate.toLocaleString('pt-PT', { month: 'long', year: 'numeric' })}</h3>
                        <button onClick={() => changeMonth(1)} className="text-2xl text-gray-500 hover:text-purple-600 transition-colors"><i className="fas fa-chevron-right"></i></button>
                    </div>
                    <div className="grid grid-cols-7 border-t border-l border-gray-200/80 dark:border-slate-800/50 rounded-tl-lg rounded-tr-lg">
                        {['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado', 'Domingo'].map(day => <div key={day} className="p-3 font-bold text-center text-xs text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-slate-900/40 border-r border-b border-gray-200/80 dark:border-slate-800/50">{day}</div>)}
                    </div>
                    <div className="grid grid-cols-7 border-l border-gray-200/80 dark:border-slate-800/50 rounded-bl-lg rounded-br-lg">
                        {renderCalendar()}
                    </div>
                </div>
            </div>
            {isModalOpen && selectedDate && (
                <SchedulePostModal 
                    postDate={selectedDate}
                    onClose={() => setIsModalOpen(false)}
                    onSave={handleSavePost}
                />
            )}
        </section>
    );
};

export default SocialMediaSchedulingPage;