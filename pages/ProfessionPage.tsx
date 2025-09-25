import React from 'react';
import { professions } from '../constants/professionsData';
import { AIToolRecommendation, UseCase } from '../types';

interface ProfessionPageProps {
    slug: string;
}

const ToolCard: React.FC<{ tool: AIToolRecommendation }> = ({ tool }) => (
    <div className="bg-white/5 dark:bg-slate-800/30 backdrop-blur-xl p-6 rounded-2xl border border-white/10 flex items-start space-x-4 transition-all duration-300 hover:border-purple-500/50 hover:bg-white/10">
        <div className="flex-shrink-0 bg-gradient-to-br from-purple-500 to-fuchsia-500 p-4 rounded-full text-white text-2xl w-16 h-16 flex items-center justify-center">
            <i className={tool.icon}></i>
        </div>
        <div>
            <h3 className="font-bold text-lg text-white">{tool.name}</h3>
            <p className="text-slate-400 text-sm">{tool.description}</p>
        </div>
    </div>
);

const UseCaseCard: React.FC<{ useCase: UseCase }> = ({ useCase }) => (
    <div className="bg-white/5 dark:bg-slate-800/30 backdrop-blur-xl p-6 rounded-2xl border border-white/10 transition-all duration-300 hover:border-teal-500/50 hover:bg-white/10">
        <h3 className="font-bold text-lg text-white mb-2">{useCase.title}</h3>
        <p className="text-slate-400 text-sm">{useCase.description}</p>
    </div>
);

const ProfessionPage: React.FC<ProfessionPageProps> = ({ slug }) => {
    const profession = professions.find(p => p.slug === slug);

    if (!profession) {
        return (
            <div className="text-center py-20">
                <h2 className="text-3xl font-bold text-white">Profissão não encontrada</h2>
                <p className="text-slate-400 mt-4">A profissão que você está procurando não existe ou foi movida.</p>
            </div>
        );
    }

    return (
        <div className="space-y-16 py-8 animate-fadeIn">
            <section className="text-center max-w-3xl mx-auto">
                <h1 className="text-4xl sm:text-5xl font-extrabold text-white">
                    IA para <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-400">{profession.name}s</span>
                </h1>
                <p className="mt-6 text-lg text-slate-300 leading-relaxed">
                    {profession.description}
                </p>
            </section>

            <section>
                <h2 className="text-3xl font-bold text-white mb-8 text-center">Ferramentas de IA Recomendadas</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                    {profession.tools.map(tool => (
                        <ToolCard key={tool.name} tool={tool} />
                    ))}
                </div>
            </section>
            
            <section>
                <h2 className="text-3xl font-bold text-white mb-8 text-center">Casos de Uso Práticos</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {profession.useCases.map(useCase => (
                        <UseCaseCard key={useCase.title} useCase={useCase} />
                    ))}
                </div>
            </section>
        </div>
    );
};

export default ProfessionPage;