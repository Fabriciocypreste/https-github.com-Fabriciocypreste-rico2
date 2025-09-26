import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Page, StudioTool, PricingPlan, Testimonial, Banner } from '../types';
import PricingCard from '../components/PricingCard';
import TestimonialSlider from '../components/TestimonialSlider';
import ToolCard from '../components/ToolCard';
import ToolIconsBar from '../components/ToolIconsBar';
import BannerSlider from '../components/BannerSlider';
import BannerCustomizationModal from '../components/BannerCustomizationModal';

interface SiteContent {
    banners: Banner[];
    studioTools: StudioTool[];
    testimonials: Testimonial[];
    pricingPlans: PricingPlan[];
}

interface HomePageProps {
    onNavigate: (page: string) => void;
    content: SiteContent;
}

const StatsCard: React.FC<{ icon: string, value: string, label: string }> = ({ icon, value, label }) => (
    <div className="bg-white/75 dark:bg-slate-800/50 border border-gray-200/80 dark:border-slate-700 p-8 rounded-2xl text-center backdrop-blur-md shadow-lg shadow-purple-500/5">
        <i className={`${icon} text-4xl text-purple-600 dark:text-purple-400 mb-4`}></i>
        <h4 className="text-5xl font-bold text-[var(--text-headings)]">{value}</h4>
        <p className="mt-2 text-[var(--text-primary)]">{label}</p>
    </div>
);

const HomePage: React.FC<HomePageProps> = ({ onNavigate, content }) => {
    const { studioTools, pricingPlans, testimonials, banners } = content;
    const [activeCategory, setActiveCategory] = useState('Todos');
    const [searchTerm, setSearchTerm] = useState('');
    const [isBannerModalOpen, setIsBannerModalOpen] = useState(false);
    const [currentBanners, setCurrentBanners] = useState(banners);
    const toolCardRefs = useRef<(HTMLDivElement | null)[]>([]);


    const categories = useMemo(() => ['Todos', ...new Set(studioTools.map(tool => tool.category))], [studioTools]);

    const filteredTools = useMemo(() => {
        const lowercasedTerm = searchTerm.toLowerCase().trim();

        const categoryFiltered = activeCategory === 'Todos'
            ? studioTools
            : studioTools.filter(tool => tool.category === activeCategory);

        if (!lowercasedTerm) {
            return categoryFiltered;
        }

        return categoryFiltered.filter(tool =>
            tool.title.toLowerCase().includes(lowercasedTerm) ||
            tool.description.toLowerCase().includes(lowercasedTerm) ||
            tool.category.toLowerCase().includes(lowercasedTerm) ||
            tool.shortTitle.toLowerCase().includes(lowercasedTerm)
        );
    }, [activeCategory, studioTools, searchTerm]);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                rootMargin: '0px',
                threshold: 0.1,
            }
        );

        const currentRefs = toolCardRefs.current;
        currentRefs.forEach((ref) => {
            if (ref) {
                observer.observe(ref);
            }
        });

        return () => {
            currentRefs.forEach((ref) => {
                if (ref) {
                    observer.unobserve(ref);
                }
            });
        };
    }, [filteredTools]);

    const handleUpdateBanners = (updatedBanners: Banner[]) => {
        setCurrentBanners(updatedBanners);
        // Here you would also call a function to save the updated banners to your DB
    };


    return (
        <>
            <BannerSlider slides={currentBanners} onOpenModal={() => setIsBannerModalOpen(true)} />
            
            <BannerCustomizationModal 
                isOpen={isBannerModalOpen}
                onClose={() => setIsBannerModalOpen(false)}
                slides={currentBanners}
                onUpdateSlides={handleUpdateBanners}
            />

            <div className="container mx-auto px-6 -mt-20 relative z-10">
                <ToolIconsBar tools={studioTools} onNavigate={onNavigate} />
            </div>

            <div className="space-y-24 md:space-y-32">
                {/* AI Tools Section */}
                <section id="tools" className="container mx-auto px-6 text-center pt-10">
                    <p className="font-semibold text-purple-600 dark:text-purple-400">Nossas Ferramentas</p>
                    <h2 className="text-4xl font-bold text-[var(--text-headings)] mt-2">O Estúdio de IA Completo</h2>
                    <p className="mt-4 text-[var(--text-secondary)] max-w-2xl mx-auto">Tudo o que precisa para criar, gerir e escalar o seu marketing, num só lugar.</p>
                    
                    <div className="relative max-w-2xl mx-auto mt-8">
                        <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-purple-200 pointer-events-none"></i>
                        <input
                            type="text"
                            placeholder="Pesquisar por nome ou categoria..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full form-input p-4 pl-12 text-base search-input-main"
                            aria-label="Pesquisar ferramentas"
                        />
                    </div>

                    <div className="flex justify-center flex-wrap gap-2 mt-8 mb-12">
                        {categories.map(category => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`px-4 py-2 text-sm font-semibold rounded-full transition-all duration-200 backdrop-blur-sm ${
                                    activeCategory === category
                                        ? 'bg-purple-600 text-white shadow-lg'
                                        : 'bg-black/5 dark:bg-white/10 text-gray-700 dark:text-gray-300 hover:bg-purple-500 hover:text-white border border-black/10 dark:border-white/10'
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                        {filteredTools.length > 0 ? (
                            filteredTools.map((tool, index) => (
                                <div
                                    key={tool.page}
                                    className="tool-card-wrapper"
                                    ref={el => { toolCardRefs.current[index] = el; }}
                                >
                                    <ToolCard
                                        tool={tool}
                                        onNavigate={onNavigate}
                                    />
                                </div>
                            ))
                        ) : (
                            <div className="col-span-full text-center py-16 text-[var(--text-secondary)]">
                                <i className="fas fa-search fa-3x mb-4"></i>
                                <p className="text-xl font-semibold text-[var(--text-headings)]">Nenhuma ferramenta encontrada</p>
                                <p>Tente ajustar a sua pesquisa ou o filtro de categoria.</p>
                            </div>
                        )}
                    </div>
                </section>

                {/* Stats Section */}
                 <section className="container mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-4xl font-bold text-[var(--text-headings)]">Resultados que Falam por Si</h2>
                        <p className="mt-4 text-[var(--text-secondary)]">Junte-se a uma comunidade crescente de criadores de sucesso.</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                        <StatsCard icon="fas fa-rocket" value="120+" label="Projetos de Sucesso" />
                        <StatsCard icon="fas fa-users" value="180+" label="Clientes Felizes" />
                        <StatsCard icon="fas fa-cogs" value="500k+" label="Conteúdos Gerados" />
                    </div>
                </section>

                {/* Pricing Section */}
                <section id="pricing" className="py-20">
                    <div className="container mx-auto px-6 text-center">
                        <h2 className="text-7xl md:text-9xl font-black text-gray-500/10 dark:text-white/5 select-none uppercase tracking-widest">
                            Preços
                        </h2>
                        <div className="-mt-12 md:-mt-20">
                            <h3 className="text-4xl font-bold text-[var(--text-headings)]">Encontre o Plano Perfeito</h3>
                            <p className="mt-4 text-[var(--text-secondary)] max-w-2xl mx-auto">
                                Preços flexíveis para equipas de todos os tamanhos. Escolha o plano certo para si e liberte o seu potencial de marketing.
                            </p>
                        </div>
                        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
                            {pricingPlans.map(plan => (
                                <div key={plan.name} className="h-full">
                                    <PricingCard plan={plan} />
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Testimonials Section */}
                <TestimonialSlider testimonials={testimonials} />

            </div>
        </>
    );
};

export default HomePage;
