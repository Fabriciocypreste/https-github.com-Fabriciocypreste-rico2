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
            // Use group/card for the main card hover effects
            className="relative p-8 rounded-3xl cursor-pointer group/card hover:-translate-y-2 transition-all duration-300 flex flex-col items-center text-center bg-white/70 dark:bg-slate-800/40 hover:bg-white/90 dark:hover:bg-slate-800/60 backdrop-blur-md border border-gray-200/80 dark:border-slate-700 shadow-lg hover:shadow-2xl shadow-purple-500/5 hover:shadow-purple-500/10 h-full"
        >
            <div className="absolute top-4 right-4 bg-white/50 dark:bg-slate-900/50 backdrop-blur-sm p-2 rounded-full opacity-0 group-hover/card:opacity-100 transition-all duration-300 group-hover/card:scale-110">
                 <i className="fas fa-arrow-right text-xs text-[var(--text-primary)]"></i>
            </div>
            
            {/* Icon container */}
            <div className={`p-4 rounded-2xl mb-5 transition-transform duration-300 group-hover/card:scale-110 group-hover/card:-rotate-6 ${className}`}>
                <i className={`${icon} text-4xl text-white`}></i>
            </div>

            <h3 className="font-bold text-xl mb-2 text-[var(--text-headings)]">{title}</h3>
            <p className="text-sm text-[var(--text-secondary)] flex-grow">{description}</p>
        </div>
    );
};

export default ToolCard;