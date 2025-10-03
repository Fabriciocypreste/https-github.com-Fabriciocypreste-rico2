import React from 'react';

interface Professional {
    name: string;
    title: string;
    imageUrl: string;
    slug: string;
}

interface ProfessionalsFilterProps {
    professionals: Professional[];
    onNavigate: (page: string) => void;
}

const ProfessionalsFilter: React.FC<ProfessionalsFilterProps> = ({ professionals, onNavigate }) => {
    
    return (
        <section className="mb-16">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                 <h3 className="text-2xl font-bold text-center text-[var(--text-headings)] mb-8">Nossos Especialistas de IA</h3>
                 <div className="w-full overflow-x-auto pb-2 -mb-2 scrollbar-hide">
                    <div className="flex items-start justify-start sm:justify-center space-x-4 sm:space-x-8">
                        {professionals.map(prof => (
                            <div
                                key={prof.name}
                                onClick={() => onNavigate(`specialist/${prof.slug}`)}
                                className="group flex flex-col items-center text-center cursor-pointer w-28 flex-shrink-0 space-y-2 transition-transform hover:-translate-y-2"
                                title={prof.title}
                            >
                                <img
                                    src={prof.imageUrl}
                                    alt={prof.name}
                                    className="w-28 h-28 object-cover rounded-full transition-all duration-300 group-hover:scale-110 shadow-lg group-hover:shadow-purple-500/30"
                                />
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