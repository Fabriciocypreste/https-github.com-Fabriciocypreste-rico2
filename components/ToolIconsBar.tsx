import React from 'react';
import { StudioTool } from '../types';

interface ToolIconsBarProps {
    tools: StudioTool[];
    onNavigate: (page: string) => void;
}

const ToolIconsBar: React.FC<ToolIconsBarProps> = ({ tools, onNavigate }) => {
    return (
        <div className="relative bg-white/70 dark:bg-black/20 backdrop-blur-lg p-6 rounded-2xl shadow-lg border border-gray-200 dark:border-white/10">
            <div className="w-full">
                <div className="flex flex-wrap items-start justify-center gap-x-4 gap-y-6">
                    {tools.map((tool) => (
                        <div
                            key={tool.page}
                            onClick={() => onNavigate(tool.page)}
                            className="group flex w-24 flex-shrink-0 cursor-pointer flex-col items-center justify-start space-y-2 text-center transition-transform hover:-translate-y-1"
                            title={tool.title}
                        >
                            <div className={`flex h-16 w-16 items-center justify-center rounded-full text-3xl text-white shadow-lg transition-all duration-300 group-hover:scale-105 group-hover:shadow-purple-500/30 ${tool.color || 'bg-purple-500'}`}>
                                <i className={`${tool.icon} icon-interactive`}></i>
                            </div>
                            <span className="h-10 text-xs font-medium text-slate-600 dark:text-slate-300 group-hover:text-black dark:group-hover:text-white flex items-center justify-center">{tool.shortTitle}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ToolIconsBar;