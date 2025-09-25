import React from 'react';

interface ToolCardProps {
    page: string;
    onNavigate: (page: string) => void;
    icon: string;
    title: string;
    description: string;
    badge?: { text: string; bg: string; };
    className?: string; // This will be the icon background gradient
}

const ToolCard: React.FC<ToolCardProps> = ({ page, onNavigate, icon, title, description, className = "bg-gradient-to-br from-sky-400 to-blue-500" }) => {
    return (
        <div 
            onClick={() => onNavigate(page)}
            className="group h-full p-6 text-center bg-white/70 dark:bg-slate-800/40 backdrop-blur-md rounded-3xl border border-gray-200/80 dark:border-slate-700 cursor-pointer transition-all duration-300 hover:border-purple-500 hover:shadow-2xl hover:shadow-purple-500/10 hover:-translate-y-1 flex flex-col"
        >
            <div className={`w-16 h-16 rounded-2xl mb-5 mx-auto flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${className}`}>
                <i className={`${icon} text-3xl text-white`}></i>
            </div>
            <h3 className="font-bold text-xl mb-2 text-[var(--text-headings)]">{title}</h3>
            <p className="text-sm text-[var(--text-secondary)] flex-grow">{description}</p>
        </div>
    );
};

export default ToolCard;