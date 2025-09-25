import React from 'react';
import { StudioTool } from '../types';

interface StudioToolCardProps {
    tool: StudioTool;
    onNavigate: (page: string) => void;
}

const StudioToolCard: React.FC<StudioToolCardProps> = ({ tool, onNavigate }) => {
    return (
        <div 
            onClick={() => onNavigate(tool.page)} 
            className="bg-white rounded-xl border border-gray-200 overflow-hidden cursor-pointer group hover:border-purple-300 hover:shadow-lg transition-all duration-300 flex flex-col"
        >
            <div className="h-32 sm:h-36 bg-gray-100 overflow-hidden">
                <img 
                    src={tool.imageUrl} 
                    alt={tool.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" 
                />
            </div>
            <div className="p-4 flex flex-col flex-grow">
                <div className="flex items-center mb-2">
                    <i className={`${tool.icon} text-gray-500 text-sm`}></i>
                    <h3 className="ml-2 font-semibold text-gray-800 text-base leading-tight">{tool.title}</h3>
                </div>
                <p className="text-sm text-gray-500 flex-grow">{tool.description}</p>
            </div>
        </div>
    );
};

export default StudioToolCard;