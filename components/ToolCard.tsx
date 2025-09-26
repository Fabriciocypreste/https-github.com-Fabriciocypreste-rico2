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
            className="tool-card cursor-pointer"
            title={tool.description}
        >
            <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-4 shadow-lg ${tool.color || 'bg-purple-500'}`}>
                 <i className={`${tool.icon} text-white text-3xl`}></i>
            </div>
            <h3 className="font-bold text-lg text-white mb-2">{tool.title}</h3>
            <p className="text-sm text-slate-300">{tool.description}</p>
        </div>
    );
};

export default React.memo(ToolCard);