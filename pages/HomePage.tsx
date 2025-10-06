import React, { useState, useMemo, useEffect, useRef } from 'react';
import { Page, StudioTool, PricingPlan, Testimonial } from '../types';
import PricingCard from '../components/PricingCard';
import TestimonialSlider from '../components/TestimonialSlider';
import ToolCard from '../components/ToolCard';
import HeroSection from '../components/HeroSection';
import { specialists } from '../constants/professionsData';
import ProfessionalsFilter from '../components/ProfessionalsFilter';
import { getTools } from '../services/firebaseService';
import ToolIconsBar from '../components/ToolIconsBar';

const pricingPlans: PricingPlan[] = [
    { name: 'Essencial', description: '', price: '49,90', period: '/mês', features: ['50 créditos de IA/mês', 'Acesso a todas as ferramentas', 'Suporte por e-mail'], isPopular: false, ctaLink: '#', availability: 'Para iniciantes', ctaText: 'Começar Agora' },
    { name: 'Profissional', description: '', price: '99,90', period: '/mês', features: ['200 créditos de IA/mês', 'Acesso a todas as ferramentas', 'Kit de Marca', 'Suporte prioritário'], isPopular: true, ctaLink: '#', availability: 'Mais popular', ctaText: 'Assinar Agora' },
    { name: 'Agência', description: '', price: '249,90', period: '/mês', features: ['1000 créditos de IA/mês', 'Múltiplos utilizadores', 'Kit de Marca', 'API de acesso', 'Suporte dedicado'], isPopular: false, ctaLink: '#', availability: 'Para equipas', ctaText: 'Contactar Vendas' },
];

const testimonials: Testimonial[] = [
    { id: 1, quote: 'A Publixy transformou a forma como criamos conteúdo. O que antes levava dias, agora fazemos em minutos. É revolucionário!', author: 'Ana Silva', title: 'CEO da InovaTech', avatar: 'https://i.pravatar.cc/150?img=1' },
    { id: 2, quote: 'Como freelancer, esta ferramenta é indispensável. Consigo atender mais clientes com uma qualidade incrível. Recomendo!', author: 'Carlos Pereira', title: 'Consultor de Marketing', avatar: 'https://i.pravatar.cc/150?img=2' },
    { id: 3, quote: 'A geração de criativos para anúncios é simplesmente fantástica. Aumentamos nossa taxa de conversão em 30% desde que começámos a usar.', author: 'Beatriz Costa', title: 'Gerente de E-commerce', avatar: 'https://i.pravatar.cc/150?img=3' },
];

interface HomePageProps {
    onNavigate: (page: string) => void;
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

const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
    const [allTools, setAllTools] = useState<StudioTool[]>([]);
    const [isLoadingTools, setIsLoadingTools] = useState(true);
    const [activeCategory, setActiveCategory] = useState<string>('Todas as categorias');
    const [searchTerm, setSearchTerm] = useState('');
    const animatedElementsRef = useRef<(HTMLElement | null)[]>([]);
    const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
    const categoryDropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (categoryDropdownRef.current && !categoryDropdownRef.current.contains(event.target as Node)) {
                setIsCategoryDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    useEffect(() => {
        const fetchTools = async () => {
            setIsLoadingTools(true);
            try {
                const tools = await getTools();
                setAllTools(tools);
            } catch (error) {
                console.error("Failed to fetch tools for homepage:", error);
            } finally {
                setIsLoadingTools(false);
            }
        };
        fetchTools();
    }, []);

    const categories = useMemo(() => {
        const uniqueCategories = [...new Set(allTools.map(tool => tool.category))];
        return ['Todas as categorias', ...uniqueCategories.sort()];
    }, [allTools]);

    const filteredTools = useMemo(() => {
        let toolsToFilter = [...allTools];

        if (searchTerm.trim()) {
            const lowercasedTerm = searchTerm.toLowerCase().trim();
            toolsToFilter = toolsToFilter.filter(tool =>
                tool.title.toLowerCase().includes(lowercasedTerm) ||
                tool.description.toLowerCase().includes(lowercasedTerm) ||
                tool.category.toLowerCase().includes(lowercasedTerm) ||
                tool.shortTitle.toLowerCase().includes(lowercasedTerm)
            );
        }
        
        if (activeCategory && activeCategory !== 'Todas as categorias') {
            toolsToFilter = toolsToFilter.filter(tool => tool.category === activeCategory);
        }
        
        return toolsToFilter;
    }, [activeCategory, searchTerm, allTools]);
    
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
    }, [filteredTools]);
    
    return (
        <>
            <HeroSection onNavigate={onNavigate} />
            
            <div className="bg-[#1A1F45] py-16">
                 <div 
                    ref={(el) => { animatedElementsRef.current[0] = el; }} 
                    className="container mx-auto px-4 sm:px-6 lg:px-8 z-10 scroll-animate"
                >
                    <section id="tools" className="text-center">
                        
                        <div ref={(el) => { animatedElementsRef.current[1] = el; }} className="scroll-animate">
                            <ProfessionalsFilter
                                specialists={specialists}
                                onNavigate={onNavigate}
                            />
                        </div>
                        
                        <div ref={(el) => { animatedElementsRef.current[2] = el; }} className="scroll-animate">
                            <h2 className="text-4xl font-bold text-[var(--text-headings)] mt-2">O Estúdio de IA Completo</h2>
                            <p className="mt-4 text-[var(--text-secondary)] max-w-2xl mx-auto">Tudo o que precisa para criar, gerir e escalar o seu marketing, num só lugar.</p>
                        </div>
                        
                        <div ref={(el) => { animatedElementsRef.current[3] = el; }} className="relative max-w-2xl mx-auto my-12 grid grid-cols-1 sm:grid-cols-3 gap-4 scroll-animate" style={{ transitionDelay: '100ms' }}>
                            <div className="relative sm:col-span-2">
                                <i className="fas fa-search absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"></i>
                                <input
                                    type="text"
                                    placeholder="Pesquisar por nome ou categoria..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full form-input p-4 pl-12 text-base"
                                    aria-label="Pesquisar ferramentas"
                                />
                            </div>
                            <div className={`relative ${isCategoryDropdownOpen ? 'z-30' : ''}`} ref={categoryDropdownRef}>
                                <i className="fas fa-filter absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none z-10"></i>
                                <button
                                    type="button"
                                    onClick={() => setIsCategoryDropdownOpen(prev => !prev)}
                                    className="w-full form-input p-4 pl-12 text-base text-left flex justify-between items-center"
                                    aria-haspopup="listbox"
                                    aria-expanded={isCategoryDropdownOpen}
                                >
                                    <span className="truncate">{activeCategory}</span>
                                    <i className={`fas fa-chevron-down text-gray-400 transition-transform duration-300 ${isCategoryDropdownOpen ? 'rotate-180' : ''}`}></i>
                                </button>
                                <div className={`form-dropdown-panel ${isCategoryDropdownOpen ? 'open' : ''}`} role="listbox">
                                    <ul>
                                        {categories.map(category => (
                                            <li key={category}>
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setActiveCategory(category);
                                                        setIsCategoryDropdownOpen(false);
                                                    }}
                                                    className="w-full"
                                                    role="option"
                                                    aria-selected={activeCategory === category}
                                                >
                                                    {category}
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>

                        {isLoadingTools ? (
                            <div className="col-span-full text-center py-16 text-[var(--text-secondary)]">A carregar ferramentas...</div>
                        ) : (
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
                        )}
                    </section>
                </div>
            </div>

            {/* Stats Section - Alternate Color Band */}
            <div className="section-band-alternate">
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
                                <div key={plan.id || plan.name} ref={(el) => { animatedElementsRef.current[55 + index] = el; }} className="h-full scroll-animate" style={{ transitionDelay: `${index * 150}ms` }}>
                                    <PricingCard plan={plan} />
                                </div>
                            )) }
                        </div>
                    </div>
                </section>
            </div>

            {/* Testimonials Section - Alternate Color Band */}
            <div ref={(el) => { animatedElementsRef.current[58] = el; }} className="section-band-alternate py-24 scroll-animate">
                <TestimonialSlider testimonials={testimonials} />
            </div>
        </>
    );
};

export default HomePage;