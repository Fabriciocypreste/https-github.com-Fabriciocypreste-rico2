import React from 'react';

interface Specialist {
    name: string;
    title: string;
    imageUrl: string;
    slug: string;
}

interface ProfessionalsFilterProps {
    specialists: Specialist[];
    onNavigate: (page: string) => void;
}

const ProfessionalsFilter: React.FC<ProfessionalsFilterProps> = ({ specialists, onNavigate }) => {
    
    return (
        <section className="mb-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                 <h3 className="text-2xl font-bold text-center text-[var(--text-headings)] mb-8">Nossos Especialistas de IA</h3>
                 <div className="w-full overflow-x-auto pb-4 -mb-4 scrollbar-hide">
                    <div className="flex items-start justify-start sm:justify-center space-x-5 sm:space-x-6">
                        {specialists.map(prof => (
                            <div
                                key={prof.name}
                                onClick={() => onNavigate(`specialist/${prof.slug}`)}
                                className="group flex flex-col items-center text-center cursor-pointer w-36 flex-shrink-0 space-y-2 transition-all duration-300 hover:-translate-y-2"
                                title={prof.title}
                            >
                                <div className="w-24 h-24 rounded-full overflow-hidden">
                                    {prof.imageUrl.endsWith('.mp4') ? (
                                        <video
                                            src={prof.imageUrl}
                                            autoPlay
                                            loop
                                            muted
                                            playsInline
                                            className="w-full h-full object-cover scale-150"
                                        />
                                    ) : (
                                        <img
                                            src={prof.imageUrl}
                                            alt={prof.name}
                                            className="w-full h-full object-cover scale-150"
                                        />
                                    )}
                                </div>
                                <h4 className="text-sm font-bold text-white">{prof.name}</h4>
                            </div>
                        ))}
                    </div>
                </div>
                <style>{`.scrollbar-hide::-webkit-scrollbar { display: none; } .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }`}</style>
            </div>
        </section>
    );
};

export default ProfessionalsFilter;