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
            className="tool-card-background p-6 rounded-2xl flex flex-col items-center text-center cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-xl h-full"
            title={tool.description}
        >
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-4 shadow-lg ${tool.color || 'bg-purple-500'}`}>
                 <i className={`${tool.icon} text-white text-4xl`}></i>
            </div>
            <h3 className="font-bold text-lg text-slate-800 dark:text-white mb-2 flex-grow">{tool.title}</h3>
            <p className="text-sm text-slate-600 dark:text-slate-300 text-center">{tool.description}</p>
        </div>
    );
};

export default React.memo(ToolCard);