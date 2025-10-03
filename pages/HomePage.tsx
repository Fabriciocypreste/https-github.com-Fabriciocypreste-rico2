import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Page, StudioTool, PricingPlan, Testimonial, Banner } from '../types';
import PricingCard from '../components/PricingCard';
import TestimonialSlider from '../components/TestimonialSlider';
import ToolCard from '../components/ToolCard';
import ToolIconsBar from '../components/ToolIconsBar';
import HeroSection from '../components/HeroSection';
import { professionals } from '../constants';
import ProfessionalsFilter from '../components/ProfessionalsFilter';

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
    <div className="content-card p-8 text-center group">
        <i className={`${icon} text-4xl text-purple-600 dark:text-purple-400 mb-4 icon-interactive`}></i>
        <h4 className="text-5xl font-bold text-[var(--text-headings)]">{value}</h4>
        <p className="mt-2 text-[var(--text-primary)] text-center">{label}</p>
    </div>
);

const categoryIcons: { [key: string]: string } = {
    'Todos': 'fa-th-large',
    'Anúncios': 'fa-bullhorn',
    'Redes Sociais': 'fa-share-square',
    'Conteúdo de Texto': 'fa-file-alt',
    'Conteúdo Visual': 'fa-image',
    'Studio do Som': 'fa-music',
    'Identidade Visual': 'fa-gem',
    'Web': 'fa-globe',
    'Marketing e Eventos': 'fa-calendar-alt',
    'Design e Mockups': 'fa-tshirt',
    'Publicações': 'fa-book-open',
    'Design de Ambientes': 'fa-couch',
    'Papelaria': 'fa-print',
    'Kids & Família': 'fa-child',
    'Documentos': 'fa-file-signature',
};


const HomePage: React.FC<HomePageProps> = ({ onNavigate, content }) => {
    const { studioTools, pricingPlans, testimonials } = content;
    const [activeCategory, setActiveCategory] = useState<string>('');
    const [searchTerm, setSearchTerm] = useState('');
    const animatedElementsRef = useRef<(HTMLElement | null)[]>([]);

    const categories = useMemo(() => ['Todos', ...new Set(studioTools.map(tool => tool.category))], [studioTools]);

    const filteredTools = useMemo(() => {
        const lowercasedTerm = searchTerm.toLowerCase().trim();

        if (lowercasedTerm) {
            return studioTools.filter(tool =>
                tool.title.toLowerCase().includes(lowercasedTerm) ||
                tool.description.toLowerCase().includes(lowercasedTerm) ||
                tool.category.toLowerCase().includes(lowercasedTerm) ||
                tool.shortTitle.toLowerCase().includes(lowercasedTerm)
            );
        }
        
        if (activeCategory) {
            return studioTools.filter(tool => tool.category === activeCategory);
        }
        
        return studioTools;
    }, [activeCategory, studioTools, searchTerm]);
    
    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newSearchTerm = e.target.value;
        setSearchTerm(newSearchTerm);
        if (newSearchTerm.trim() !== '' && activeCategory !== '') {
            setActiveCategory('');
        }
    };

    const handleCategoryClick = (category: string) => {
        const newCategory = category === 'Todos' ? '' : category;
        setActiveCategory(prev => prev === newCategory ? '' : newCategory);
        if (searchTerm) {
            setSearchTerm('');
        }
    };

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
                rootMargin: '0px 0px -10% 0px',
                threshold: 0.1,
            }
        );
        
        const currentElements = animatedElementsRef.current;
        currentElements.forEach((el) => {
            if (el) observer.observe(el);
        });

        return () => {
            currentElements.forEach((el) => {
                if (el) observer.unobserve(el);
            });
        };
    }, [filteredTools]); // Re-observe when tools filter changes
    
    return (
        <>
            <HeroSection onNavigate={onNavigate} />
            
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-32 relative z-10">
                <div 
                    ref={(el) => { animatedElementsRef.current[0] = el; }} 
                    className="scroll-animate bg-white/70 dark:bg-slate-900/40 backdrop-blur-2xl p-6 sm:p-10 rounded-3xl shadow-2xl border border-white/80 dark:border-slate-800/80"
                >
                    <ToolIconsBar tools={studioTools} onNavigate={onNavigate} />
                    
                    <section id="tools" className="text-center pt-10">
                        <div ref={(el) => { animatedElementsRef.current[1] = el; }} className="scroll-animate">
                            <ProfessionalsFilter
                                professionals={professionals}
                                onNavigate={onNavigate}
                            />
                        </div>
                        
                        <div ref={(el) => { animatedElementsRef.current[2] = el; }} className="scroll-animate">
                            <h2 className="text-4xl font-bold text-[var(--text-headings)] mt-2">O Estúdio de IA Completo</h2>
                            <p className="mt-4 text-[var(--text-secondary)] max-w-2xl mx-auto">Tudo o que precisa para criar, gerir e escalar o seu marketing, num só lugar.</p>
                        </div>
                        
                        <div ref={(el) => { animatedElementsRef.current[3] = el; }} className="relative max-w-2xl mx-auto mt-12 scroll-animate" style={{ transitionDelay: '100ms' }}>
                            <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-purple-200 pointer-events-none"></i>
                            <input
                                type="text"
                                placeholder="Pesquisar por nome ou categoria..."
                                value={searchTerm}
                                onChange={handleSearchChange}
                                className="w-full form-input p-4 pl-12 text-base search-input-main"
                                aria-label="Pesquisar ferramentas"
                            />
                        </div>

                        <div ref={(el) => { animatedElementsRef.current[4] = el; }} className="flex justify-center flex-wrap gap-3 mt-8 mb-12 scroll-animate" style={{ transitionDelay: '200ms' }}>
                            {categories.map(category => {
                                const isSelected = (activeCategory === '' && category === 'Todos') || activeCategory === category;
                                return (
                                <button
                                    key={category}
                                    onClick={() => handleCategoryClick(category)}
                                    className={`flex items-center justify-center px-5 py-2.5 text-sm font-semibold rounded-lg transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-transparent dark:focus:ring-offset-gray-900 focus:ring-purple-500 ${
                                        isSelected
                                            ? 'bg-gradient-to-r from-purple-500 to-fuchsia-500 text-white shadow-lg shadow-purple-500/30 border-transparent'
                                            : 'bg-slate-100 dark:bg-slate-800/50 dark:backdrop-blur-sm border border-slate-200 dark:border-white/10 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-white/20'
                                    }`}
                                >
                                    <i className={`fas ${categoryIcons[category] || 'fa-tag'} mr-2 w-4 text-center`}></i>
                                    <span>{category}</span>
                                </button>
                                );
                            })}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                            {filteredTools.length > 0 ? (
                                filteredTools.map((tool, index) => (
                                    <div
                                        key={tool.page}
                                        ref={(el) => { animatedElementsRef.current[5 + index] = el; }}
                                        className="scroll-animate h-full"
                                        style={{ transitionDelay: `${(index % 4) * 100}ms` }}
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
                </div>
            </div>

            <div>
                {/* Stats Section - Alternate Color Band */}
                <div className="section-band-alternate mt-24">
                    <section className="container mx-auto px-6 py-24">
                        <div ref={(el) => { animatedElementsRef.current[50] = el; }} className="text-center mb-12 scroll-animate">
                            <h2 className="text-4xl font-bold text-[var(--text-headings)]">Resultados que Falam por Si</h2>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                            <div ref={(el) => { animatedElementsRef.current[51] = el; }} className="scroll-animate" style={{ transitionDelay: '100ms' }}>
                                <StatsCard icon="fas fa-rocket" value="120+" label="Projetos de Sucesso" />
                            </div>
                             <div ref={(el) => { animatedElementsRef.current[52] = el; }} className="scroll-animate" style={{ transitionDelay: '200ms' }}>
                                <StatsCard icon="fas fa-users" value="180+" label="Clientes Felizes" />
                            </div>
                            <div ref={(el) => { animatedElementsRef.current[53] = el; }} className="scroll-animate" style={{ transitionDelay: '300ms' }}>
                                <StatsCard icon="fas fa-cogs" value="500k+" label="Conteúdos Gerados" />
                            </div>
                        </div>
                    </section>
                </div>

                {/* Pricing Section - White Band */}
                <div className="section-band-white">
                    <section id="pricing" className="py-24">
                        <div className="container mx-auto px-6 text-center">
                            <div ref={(el) => { animatedElementsRef.current[54] = el; }} className="scroll-animate">
                                <h2 className="text-7xl md:text-9xl font-black text-gray-500/10 dark:text-white/5 select-none uppercase tracking-widest">
                                    Preços
                                </h2>
                                <div className="-mt-12 md:-mt-20">
                                    <h3 className="text-4xl font-bold text-[var(--text-headings)]">Encontre o Plano Perfeito</h3>
                                    <p className="mt-4 text-[var(--text-secondary)] max-w-2xl mx-auto">
                                        Preços flexíveis para equipas de todos os tamanhos. Escolha o plano certo para si e liberte o seu potencial de marketing.
                                    </p>
                                </div>
                            </div>
                            <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
                                {pricingPlans.map((plan, index) => (
                                    <div key={plan.name} ref={(el) => { animatedElementsRef.current[55 + index] = el; }} className="h-full scroll-animate" style={{ transitionDelay: `${index * 150}ms` }}>
                                        <PricingCard plan={plan} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>
                </div>

                {/* Testimonials Section - Alternate Color Band */}
                <div ref={(el) => { animatedElementsRef.current[58] = el; }} className="section-band-alternate py-24 scroll-animate">
                    <TestimonialSlider testimonials={testimonials} />
                </div>
            </div>
        </>
    );
};

export default HomePage;