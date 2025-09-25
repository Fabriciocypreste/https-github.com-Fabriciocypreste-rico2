import React, { useState, useEffect, useCallback } from 'react';
// FIX: Changed import to a relative path.
import { CalendarPost } from '../types';
import SchedulePostModal from '../components/SchedulePostModal';

const CALENDAR_STORAGE_KEY = 'publixy-calendar-posts';

const SocialMediaSchedulingPage: React.FC = () => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [posts, setPosts] = useState<CalendarPost[]>([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedDate, setSelectedDate] = useState<string | null>(null);

    const getAllPostsFromStorage = (): CalendarPost[] => {
        try {
            const postsJSON = localStorage.getItem(CALENDAR_STORAGE_KEY);
            return postsJSON ? JSON.parse(postsJSON) : [];
        } catch (e) {
            console.error("Failed to load posts from localStorage", e);
            return [];
        }
    };
    
    const saveAllPostsToStorage = (posts: CalendarPost[]) => {
        try {
            localStorage.setItem(CALENDAR_STORAGE_KEY, JSON.stringify(posts));
        } catch (e) {
            console.error("Failed to save posts to localStorage", e);
            alert("Não foi possível guardar o post.");
        }
    };

    const fetchPosts = useCallback(() => {
        const allPosts = getAllPostsFromStorage();
        setPosts(allPosts);
    }, []);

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
        const firstDayIndex = new Date(year, month, 1).getDay();
        const lastDay = new Date(year, month + 1, 0).getDate();
        const prevLastDay = new Date(year, month, 0).getDate();
        const days = [];
        
        const dayClasses = "relative min-h-[120px] p-2 border-t border-r border-gray-200 bg-white transition-colors hover:bg-gray-50 text-gray-700";
        const otherMonthClasses = "bg-gray-50 text-gray-400";
        const todayClasses = "bg-purple-50 border-purple-300";

        // Previous month's days
        for (let i = firstDayIndex; i > 0; i--) {
            days.push(<div key={`prev-${i}`} className={`${dayClasses} ${otherMonthClasses}`}><span className="text-sm">{prevLastDay - i + 1}</span></div>);
        }

        // Current month's days
        for (let i = 1; i <= lastDay; i++) {
            const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(i).padStart(2, '0')}`;
            const isToday = new Date().toDateString() === new Date(year, month, i).toDateString();
            const postsForDay = posts.filter(p => p.scheduled_at === dateStr);
            days.push(
                <div key={dateStr} className={`${dayClasses} ${isToday ? todayClasses : ''} cursor-pointer`} onClick={() => openScheduleModal(dateStr)}>
                    <div className="text-sm font-semibold">{i}</div>
                    <div className="mt-1 space-y-1 overflow-hidden">
                        {postsForDay.map(post => (
                             <div key={post.id} className="flex items-center text-xs bg-purple-100 text-purple-800 p-1 rounded">
                                <span className="truncate">{post.content}</span>
                            </div>
                        ))}
                    </div>
                </div>
            );
        }

        // Next month's days
        const totalDays = days.length;
        const remainingDays = (7 - (totalDays % 7)) % 7;
        for (let i = 1; i <= remainingDays; i++) {
            days.push(<div key={`next-${i}`} className={`${dayClasses} ${otherMonthClasses}`}><span className="text-sm">{i}</span></div>);
        }

        return days;
    };

    return (
        <section id="social-media-scheduling-page">
             <div className="bg-white p-8 rounded-lg shadow-md border border-gray-200">
                <div className="flex justify-between items-center mb-6">
                    <div>
                        <h2 className="text-3xl font-bold text-gray-900">Agendamento de Redes Sociais</h2>
                        <p className="text-gray-600">Gira e agende as suas publicações.</p>
                    </div>
                    <button onClick={() => openScheduleModal(new Date().toISOString().split('T')[0])} className="btn-primary"><i className="fas fa-plus mr-2"></i>Agendar Post</button>
                </div>
                <div className="w-full">
                    <div className="flex justify-between items-center p-4">
                        <button onClick={() => changeMonth(-1)} className="text-2xl text-gray-500 hover:text-purple-600"><i className="fas fa-chevron-left"></i></button>
                        <h3 className="text-2xl font-bold text-gray-800">{currentDate.toLocaleString('pt-PT', { month: 'long', year: 'numeric' })}</h3>
                        <button onClick={() => changeMonth(1)} className="text-2xl text-gray-500 hover:text-purple-600"><i className="fas fa-chevron-right"></i></button>
                    </div>
                    <div className="grid grid-cols-7 border-l border-gray-200">
                        {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(day => <div key={day} className="p-2 font-bold text-center text-gray-600 border-r border-t border-b border-gray-200 bg-gray-50">{day}</div>)}
                    </div>
                    <div className="grid grid-cols-7 border-l border-b border-gray-200">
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