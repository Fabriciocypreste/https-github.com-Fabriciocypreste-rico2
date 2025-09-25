import React, { useState } from 'react';
// FIX: Changed import to a relative path.
import { CalendarPost } from '../types';

interface SchedulePostModalProps {
    postDate: string;
    onClose: () => void;
    onSave: (post: Omit<CalendarPost, 'id'>) => void;
}

const platforms = ['instagram', 'facebook', 'linkedin', 'tiktok', 'youtube'];

const SchedulePostModal: React.FC<SchedulePostModalProps> = ({ postDate, onClose, onSave }) => {
    const [platform, setPlatform] = useState<string>('instagram');
    const [content, setContent] = useState('');
    const [time, setTime] = useState('10:00');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!content.trim() || !platform) {
            alert('Por favor, selecione uma plataforma e adicione conteúdo.');
            return;
        }
        onSave({
            scheduled_at: postDate,
            time,
            platform,
            content,
        });
    };

    const platformColors: { [key: string]: string } = {
        instagram: 'bg-gradient-to-r from-pink-500 to-yellow-500 text-white',
        facebook: 'bg-blue-600 text-white',
        linkedin: 'bg-blue-700 text-white',
        tiktok: 'bg-black text-white',
        youtube: 'bg-red-600 text-white',
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white p-8 rounded-lg shadow-xl w-full max-w-md border border-gray-200">
                <h3 className="text-2xl font-bold mb-6 text-gray-900">Agendar Publicação para {new Date(postDate + 'T00:00:00').toLocaleDateString('pt-BR')}</h3>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <div className="text-gray-700 mb-2 font-medium">Plataformas</div>
                        <div className="flex items-center gap-4">
                            {platforms.map(p => (
                                <button
                                    type="button"
                                    key={p}
                                    className={`w-12 h-12 text-2xl rounded-full flex items-center justify-center transition-all ${platform === p ? platformColors[p] + ' scale-110 shadow-lg' : 'bg-gray-200 text-gray-500 hover:bg-gray-300'}`}
                                    onClick={() => setPlatform(p)}
                                    title={p.charAt(0).toUpperCase() + p.slice(1)}
                                >
                                    <i className={`fab fa-${p}`}></i>
                                </button>
                            ))}
                        </div>
                    </div>
                    <div>
                        <label htmlFor="post-content" className="block text-sm font-medium text-gray-700 mb-1">Conteúdo do Post</label>
                        <textarea
                            id="post-content"
                            rows={4}
                            className="w-full light-textarea p-2"
                            value={content}
                            onChange={(e) => setContent(e.target.value)}
                            required
                        ></textarea>
                    </div>
                    <div>
                        <label htmlFor="post-time" className="block text-sm font-medium text-gray-700 mb-1">Hora</label>
                        <input
                            type="time"
                            id="post-time"
                            className="w-full light-input p-2"
                            value={time}
                            onChange={(e) => setTime(e.target.value)}
                            required
                        />
                    </div>
                    <div className="flex justify-end space-x-4 pt-4">
                        <button type="button" onClick={onClose} className="btn-secondary">Cancelar</button>
                        <button type="submit" className="btn-primary">Guardar</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default SchedulePostModal;