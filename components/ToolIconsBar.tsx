import React from 'react';
import { StudioTool } from '../types';

interface ToolIconsBarProps {
    tools: StudioTool[];
    onNavigate: (page: string) => void;
}

const ToolIconsBar: React.FC<ToolIconsBarProps> = ({ tools, onNavigate }) => {
    return (
        <section className="bg-white/70 dark:bg-slate-900/70 backdrop-blur-md py-6 shadow-lg shadow-purple-500/5 mt-8 relative z-10 mx-4 md:mx-auto max-w-6xl rounded-2xl border border-gray-200/80 dark:border-slate-700">
            <div className="container mx-auto px-4">
                <div className="flex items-start space-x-6 overflow-x-auto pb-4 -mb-4 no-scrollbar">
                    {tools.slice(0, 10).map((tool) => (
                        <div
                            key={tool.page}
                            onClick={() => onNavigate(tool.page)}
                            className="flex flex-col items-center justify-start text-center space-y-2 cursor-pointer group flex-shrink-0 w-20"
                            title={tool.title}
                        >
                            <div className={`w-16 h-16 rounded-full flex items-center justify-center text-white text-2xl shadow-md transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg ${tool.color || 'bg-purple-500'}`}>
                                <i className={tool.icon}></i>
                            </div>
                            <p className="text-xs text-gray-700 dark:text-gray-300 font-medium h-8">{tool.shortTitle}</p>
                        </div>
                    ))}
                    <div
                        onClick={() => {
                            const toolsSection = document.getElementById('tools');
                            if (toolsSection) {
                                toolsSection.scrollIntoView({ behavior: 'smooth' });
                            }
                        }}
                        className="flex flex-col items-center justify-start text-center space-y-2 cursor-pointer group flex-shrink-0 w-20"
                        title="Ver Mais"
                    >
                         <div className="w-16 h-16 rounded-full flex items-center justify-center bg-gray-200 dark:bg-slate-800 text-gray-600 dark:text-gray-300 text-2xl shadow-md transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg">
                            <i className="fas fa-ellipsis-h"></i>
                        </div>
                        <p className="text-xs text-gray-700 dark:text-gray-300 font-medium h-8">Mais</p>
                    </div>
                </div>
            </div>
             <style>{`.no-scrollbar::-webkit-scrollbar { display: none; } .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }`}</style>
        </section>
    );
};

export default ToolIconsBar;