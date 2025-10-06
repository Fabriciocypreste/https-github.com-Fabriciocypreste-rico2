import React from 'react';
import { StudioTool } from '../types';

interface ToolCardProps {
    tool: StudioTool;
    onNavigate: (page: string) => void;
}

const ToolCard: React.FC<ToolCardProps> = ({ tool, onNavigate }) => {
    return (
        <div 
            onClick={() => onNavigate(tool.page)}
            className="content-card p-8 flex flex-col items-center text-center cursor-pointer h-full group min-h-[340px]"
            title={tool.description}
        >
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-4 shadow-lg transition-transform group-hover:scale-110 ${tool.color || 'bg-purple-500'}`}>
                 <i className={`${tool.icon} text-white text-4xl icon-interactive`}></i>
            </div>
            <h3 className="font-bold text-xl text-slate-800 dark:text-white mb-2 transition-colors group-hover:text-purple-600 dark:group-hover:text-purple-400">{tool.title}</h3>
            <div className="text-sm text-slate-600 dark:text-slate-300 text-center pt-2 flex-grow">{tool.description}</div>
            <div className="mt-6 pt-4 w-full border-t border-slate-200 dark:border-slate-700 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                <span className="text-sm font-semibold text-purple-600 dark:text-purple-400 flex items-center justify-center">
                    Ver ferramenta <i className="fas fa-arrow-right ml-2"></i>
                </span>
            </div>
        </div>
    );
};

export default React.memo(ToolCard);