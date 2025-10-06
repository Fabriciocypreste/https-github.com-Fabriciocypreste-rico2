import React, { useState, useEffect } from 'react';
import { specialists } from '../constants/professionsData';
import ToolCard from '../components/ToolCard';
import BackButton from '../components/BackButton';
import { getTools } from '../services/firebaseService';
import { StudioTool } from '../types';

interface SpecialistPageProps {
    slug: string;
    onNavigate: (page: string) => void;
}

const SpecialistPage: React.FC<SpecialistPageProps> = ({ slug, onNavigate }) => {
    const specialist = specialists.find(p => p.slug === slug);
    const [studioTools, setStudioTools] = useState<StudioTool[]>([]);

    useEffect(() => {
        const fetchTools = async () => {
            try {
                const tools = await getTools();
                setStudioTools(tools);
            } catch (error) {
                console.error("Failed to fetch tools for specialist page:", error);
            }
        };
        fetchTools();
    }, []);

    if (!specialist) {
        return (
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center">
                <h2 className="text-3xl font-bold text-white">Especialista não encontrado</h2>
                <p className="text-slate-400 mt-4">O especialista que você está procurando não existe.</p>
            </div>
        );
    }

    const relevantTools = studioTools.filter(tool => specialist.categories.some(cat => tool.category === cat));

    return (
        <div className="space-y-16 animate-fadeIn">
            <section className="w-screen relative left-1/2 -translate-x-1/2 mt-[92px]">
                <div className="relative w-full h-[470px] overflow-hidden">
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        src={specialist.bannerUrl}
                        className="absolute inset-0 w-full h-full object-cover"
                    >
                        Seu navegador não suporta vídeos.
                    </video>
                    <div className="absolute inset-0 bg-black/30"></div>
                </div>
            </section>

            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <BackButton />
                <section className="flex flex-col md:flex-row items-center gap-8 md:gap-12 bg-slate-900/50 p-8 rounded-2xl border border-white/10 relative z-10 backdrop-blur-md">
                    {specialist.imageUrl.endsWith('.mp4') ? (
                        <video
                            src={specialist.imageUrl}
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="w-48 h-48 object-cover rounded-full drop-shadow-lg animate-mascot-float"
                        />
                    ) : (
                        <img src={specialist.imageUrl} alt={specialist.name} className="w-48 h-48 object-contain drop-shadow-lg animate-mascot-float" />
                    )}
                    <div className="text-center md:text-left">
                        <h1 className="text-4xl sm:text-5xl font-extrabold text-white">{specialist.name}</h1>
                        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-fuchsia-400 mt-1">{specialist.title}</h2>
                        <p className="mt-4 text-lg text-slate-300 max-w-2xl">{specialist.description}</p>
                    </div>
                </section>

                <section className="mt-16">
                    <h3 className="text-2xl font-bold text-white mb-6">O que {specialist.name} faz:</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {specialist.contributions.map((item, index) => (
                            <div key={index} className="flex items-center gap-3 bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                                <i className="fas fa-check-circle text-xl text-teal-400"></i>
                                <span className="text-slate-300">{item}</span>
                            </div>
                        ))}
                    </div>
                </section>

                <section className="mt-16">
                    <h3 className="text-3xl font-bold text-white mb-8 text-center">Ferramentas Recomendadas por {specialist.name}</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {relevantTools.map(tool => (
                            <ToolCard key={tool.page} tool={tool} onNavigate={onNavigate} />
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
};

export default SpecialistPage;