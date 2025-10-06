import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Page, Theme, StudioTool } from '../types';
import LanguageSwitcher from './LanguageSwitcher';
import { professions } from '../constants/professionsData';
import { getTools } from '../services/firebaseService';

interface HeaderProps {
    onNavigate: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
    const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [allTools, setAllTools] = useState<StudioTool[]>([]);
    const [isScrolled, setIsScrolled] = useState(false);
    const [openMenu, setOpenMenu] = useState<string | null>(null);
    const menuRef = useRef<HTMLElement>(null);

    useEffect(() => {
        const fetchTools = async () => {
            try {
                const tools = await getTools();
                setAllTools(tools);
            } catch (error) {
                console.error("Failed to fetch tools for header:", error);
            }
        };
        fetchTools();
    }, []);

    // Scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // Check on initial load
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Click outside to close menu
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setOpenMenu(null);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);
    
    const handleNav = (page: string) => {
        onNavigate(page);
        setMobileMenuOpen(false);
        setOpenMenu(null); // Close mega menu on navigation
    };

    const handleProfessionNav = (slug: string) => {
        handleNav(`profession/${slug}`);
    };

    const NavLink: React.FC<{ page: string; children: React.ReactNode; isMobile?: boolean }> = ({ page, children, isMobile }) => {
        const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
            e.preventDefault();
            handleNav(page);
        };
        return (
            <a href={`#${page}`} onClick={handleClick} className="menu-item">
                {children}
            </a>
        );
    };

    const toggleMenu = (menu: string) => {
        setOpenMenu(prev => (prev === menu ? null : menu));
    };
    
    const sobreItems = [
        { 
            page: Page.AboutUs, 
            imageSrc: 'https://rmjconcept.com/quemsomos/nossa.png', 
            title: 'Nossa História',
            description: 'Descubra a nossa missão de democratizar o marketing com o poder da IA.'
        },
        { 
            page: Page.Community, 
            imageSrc: 'https://rmjconcept.com/quemsomos/comu.png', 
            title: 'Comunidade',
            description: 'Conecte-se, inspire-se e partilhe as suas criações com outros membros.'
        },
        { 
            page: Page.Affiliates, 
            imageSrc: 'https://rmjconcept.com/quemsomos/afi.png', 
            title: 'Programa de Afiliados',
            description: 'Monetize a sua influência e cresça connosco como parceiro oficial.'
        },
        { 
            page: Page.Contact, 
            imageSrc: 'https://rmjconcept.com/quemsomos/fale.png', 
            title: 'Fale Conosco',
            description: 'Tem alguma dúvida? A nossa equipa está pronta para o ajudar a ter sucesso.'
        },
        { 
            page: Page.FAQ, 
            imageSrc: 'https://rmjconcept.com/quemsomos/faq.png', 
            title: 'FAQ',
            description: 'Encontre respostas rápidas para as perguntas mais comuns.'
        },
    ];

    return (
        <>
            <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        <div className="flex-1 flex justify-start">
                            <a href="#home" onClick={(e) => { e.preventDefault(); onNavigate(Page.Home); }} className="flex-shrink-0 logo-link">
                                <img src="https://rmjconcept.com/logotipo.png" alt="Publixy Logo" className="h-9"/>
                            </a>
                        </div>
                        
                        <nav ref={menuRef} className="hidden lg:flex flex-none justify-center">
                            <ul className="flex items-center space-x-8">
                                <li><NavLink page={Page.Home}>Home</NavLink></li>
                                <li>
                                    <button onClick={() => toggleMenu('tools')} className="menu-item flex items-center">
                                        Todas as Ferramentas <i className={`fas fa-chevron-down text-xs ml-2 transition-transform ${openMenu === 'tools' ? 'rotate-180' : ''}`}></i>
                                    </button>
                                     <div className={`mega-menu mega-menu-glass w-screen max-w-none ${openMenu === 'tools' ? 'opacity-100 visible scale-100 pointer-events-auto' : ''}`}>
                                        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                                            <div className="flex flex-row flex-wrap gap-x-6 gap-y-8 justify-center">
                                                {allTools.map(tool => (
                                                    <a
                                                        key={tool.page}
                                                        href={`#${tool.page}`}
                                                        onClick={(e) => { e.preventDefault(); handleNav(tool.page); }}
                                                        className="flex flex-col items-center gap-2 p-2 rounded-lg hover:bg-white/10 transition-colors w-28 text-center group"
                                                    >
                                                        <div className={`flex h-16 w-16 items-center justify-center rounded-full text-3xl text-white shadow-lg transition-all duration-300 group-hover:scale-105 group-hover:shadow-purple-500/30 ${tool.color || 'bg-purple-500'}`}>
                                                            <i className={`fas ${tool.icon} icon-interactive`}></i>
                                                        </div>
                                                        <span className="text-sm font-medium text-white h-10 flex items-center justify-center">{tool.shortTitle}</span>
                                                    </a>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <button onClick={() => toggleMenu('profissionais')} className="menu-item flex items-center">
                                        Profissionais <i className={`fas fa-chevron-down text-xs ml-2 transition-transform ${openMenu === 'profissionais' ? 'rotate-180' : ''}`}></i>
                                    </button>
                                    <div className={`mega-menu mega-menu-glass w-screen max-w-none ${openMenu === 'profissionais' ? 'opacity-100 visible scale-100 pointer-events-auto' : ''}`}>
                                        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                                            <div className="flex flex-row flex-wrap gap-x-6 gap-y-8 justify-center">
                                                {[
                                                    { page: Page.Agencies, icon: 'fa-briefcase', title: 'Agências', color: 'bg-sky-500' },
                                                    { page: Page.Freelancers, icon: 'fa-user-ninja', title: 'Freelancers', color: 'bg-slate-500' },
                                                    { page: Page.Youtubers, icon: 'fa-youtube', title: 'Youtubers', color: 'bg-red-600' },
                                                    { page: Page.Influencers, icon: 'fa-camera-retro', title: 'Influencers', color: 'bg-pink-500' },
                                                ].map(item => (
                                                    <a
                                                        key={item.page}
                                                        href={`#${item.page}`}
                                                        onClick={(e) => { e.preventDefault(); handleNav(item.page); }}
                                                        className="flex flex-col items-center gap-2 p-2 rounded-lg hover:bg-white/10 transition-colors w-28 text-center group"
                                                    >
                                                        <div className={`flex h-16 w-16 items-center justify-center rounded-full text-3xl text-white shadow-lg transition-all duration-300 group-hover:scale-105 group-hover:shadow-purple-500/30 ${item.color || 'bg-purple-500'}`}>
                                                            <i className={`${item.icon.startsWith('fa-') ? 'fas' : 'fab'} ${item.icon} icon-interactive`}></i>
                                                        </div>
                                                        <span className="text-sm font-medium text-white h-10 flex items-center justify-center">{item.title}</span>
                                                    </a>
                                                ))}
                                                {professions.map(prof => (
                                                     <a
                                                        key={prof.slug}
                                                        href={`#profession/${prof.slug}`}
                                                        onClick={(e) => { e.preventDefault(); handleProfessionNav(prof.slug); }}
                                                        className="flex flex-col items-center gap-2 p-2 rounded-lg hover:bg-white/10 transition-colors w-28 text-center group"
                                                    >
                                                        <div className={`flex h-16 w-16 items-center justify-center rounded-full text-3xl text-white shadow-lg transition-all duration-300 group-hover:scale-105 group-hover:shadow-purple-500/30 ${prof.color || 'bg-purple-500'}`}>
                                                          <i className={`fas ${prof.icon} icon-interactive`}></i>
                                                        </div>
                                                        <span className="text-sm font-medium text-white h-10 flex items-center justify-center">{prof.name}</span>
                                                    </a>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </li>
                                <li>
                                    <button onClick={() => toggleMenu('sobre')} className="menu-item flex items-center">
                                        Sobre a Publixy <i className={`fas fa-chevron-down text-xs ml-2 transition-transform ${openMenu === 'sobre' ? 'rotate-180' : ''}`}></i>
                                    </button>
                                    <div className={`mega-menu mega-menu-glass w-screen max-w-none ${openMenu === 'sobre' ? 'opacity-100 visible scale-100 pointer-events-auto' : ''}`}>
                                         <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
                                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                                                {sobreItems.map(item => {
                                                    return (
                                                        <a 
                                                            key={item.page}
                                                            href={`#${item.page}`} 
                                                            onClick={(e) => { e.preventDefault(); handleNav(item.page); }} 
                                                            className="group block rounded-lg overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/20"
                                                        >
                                                            <div className="relative">
                                                                <img src={item.imageSrc} alt={item.title} className="w-full h-40 object-cover object-bottom" />
                                                                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors"></div>
                                                            </div>
                                                            <div className="p-4 bg-slate-800/50">
                                                                <h3 className="font-bold text-white group-hover:text-purple-300 transition-colors">{item.title}</h3>
                                                                <p className="text-sm text-slate-400 mt-1">{item.description}</p>
                                                            </div>
                                                        </a>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                </li>
                            </ul>
                        </nav>

                        <div className="flex-1 flex justify-end items-center space-x-4">
                            <div className="hidden lg:flex items-center space-x-4">
                                <LanguageSwitcher />
                                <div id="google_translate_element" style={{display: 'none'}}></div>
                                <button onClick={() => onNavigate(Page.Home)} className="btn-main fx-slide"><span>LOGIN</span></button>
                            </div>
                            <button 
                                onClick={() => setMobileMenuOpen(!isMobileMenuOpen)} 
                                className="lg:hidden text-white text-2xl menu-toggle"
                                aria-controls="mobile-menu"
                                aria-expanded={isMobileMenuOpen}
                            >
                                <span className="sr-only">{isMobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}</span>
                                <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'} icon-interactive`}></i>
                            </button>
                        </div>
                    </div>
                </div>
            </header>
            
            <div id="mobile-menu" className={`mobile-nav lg:hidden ${isMobileMenuOpen ? 'open' : ''}`}>
                <NavLink page={Page.Home} isMobile>Home</NavLink>
                 <details>
                    <summary>
                        Todas as Ferramentas
                        <i className="fas fa-chevron-down text-sm transition-transform"></i>
                    </summary>
                    <div className="submenu">
                        {allTools.map(tool => (
                            <a key={tool.page} href={`#${tool.page}`} onClick={(e) => { e.preventDefault(); handleNav(tool.page); }}>
                                <i className={`fas ${tool.icon} w-6 text-center mr-3 ${tool.color?.replace('bg-', 'text-') || 'text-purple-400'} icon-interactive`}></i>
                                {tool.shortTitle}
                            </a>
                        ))}
                    </div>
                </details>
                 <details>
                    <summary>
                        Profissionais
                        <i className="fas fa-chevron-down text-sm transition-transform"></i>
                    </summary>
                    <div className="submenu">
                        <a href={`#${Page.Agencies}`} onClick={(e) => { e.preventDefault(); handleNav(Page.Agencies); }}>
                            <i className={`fas fa-briefcase w-6 text-center mr-3 text-sky-500 icon-interactive`}></i>
                            Para Agências
                        </a>
                        <a href={`#${Page.Freelancers}`} onClick={(e) => { e.preventDefault(); handleNav(Page.Freelancers); }}>
                            <i className={`fas fa-user-ninja w-6 text-center mr-3 text-slate-500 icon-interactive`}></i>
                            Para Freelancers
                        </a>
                        <a href={`#${Page.Youtubers}`} onClick={(e) => { e.preventDefault(); handleNav(Page.Youtubers); }}>
                            <i className={`fab fa-youtube w-6 text-center mr-3 text-red-600 icon-interactive`}></i>
                            Para Youtubers
                        </a>
                        <a href={`#${Page.Influencers}`} onClick={(e) => { e.preventDefault(); handleNav(Page.Influencers); }}>
                            <i className={`fas fa-camera-retro w-6 text-center mr-3 text-pink-500 icon-interactive`}></i>
                            Para Influencers
                        </a>
                        <div className="pt-2 mt-2 border-t border-white/10">
                            <p className="px-2 pb-1 text-xs font-bold text-slate-400 uppercase">Por Profissão</p>
                            {professions.map(prof => (
                                <a key={prof.slug} href={`#profession/${prof.slug}`} onClick={(e) => { e.preventDefault(); handleProfessionNav(prof.slug); }}>
                                    <i className={`fas ${prof.icon} w-6 text-center mr-3 ${prof.color?.replace('bg-', 'text-') || 'text-purple-400'} icon-interactive`}></i>
                                    {prof.name}
                                </a>
                            ))}
                        </div>
                    </div>
                </details>
                 <details>
                    <summary>
                        Sobre a Publixy
                        <i className="fas fa-chevron-down text-sm transition-transform"></i>
                    </summary>
                    <div className="submenu">
                        <a href={`#${Page.AboutUs}`} onClick={(e) => { e.preventDefault(); handleNav(Page.AboutUs); }}>
                            <i className={`fas fa-info-circle w-6 text-center mr-3 text-purple-400 icon-interactive`}></i>
                            Quem Somos
                        </a>
                        <a href={`#${Page.Community}`} onClick={(e) => { e.preventDefault(); handleNav(Page.Community); }}>
                            <i className={`fas fa-users w-6 text-center mr-3 text-purple-400 icon-interactive`}></i>
                            Comunidade
                        </a>
                        <a href={`#${Page.Affiliates}`} onClick={(e) => { e.preventDefault(); handleNav(Page.Affiliates); }}>
                            <i className={`fas fa-handshake w-6 text-center mr-3 text-purple-400 icon-interactive`}></i>
                            Afiliados
                        </a>
                        <a href={`#${Page.Contact}`} onClick={(e) => { e.preventDefault(); handleNav(Page.Contact); }}>
                            <i className={`fas fa-envelope w-6 text-center mr-3 text-purple-400 icon-interactive`}></i>
                            Contato
                        </a>
                        <a href={`#${Page.FAQ}`} onClick={(e) => { e.preventDefault(); handleNav(Page.FAQ); }}>
                            <i className={`fas fa-question-circle w-6 text-center mr-3 text-purple-400 icon-interactive`}></i>
                            FAQ
                        </a>
                    </div>
                </details>
                <div className="border-t border-white/10 pt-4 mt-4 flex flex-col gap-4">
                    <button onClick={() => { onNavigate(Page.Home); setMobileMenuOpen(false); }} className="btn-main fx-slide w-full"><span>LOGIN</span></button>
                     <div className="flex items-center justify-center gap-4">
                        <LanguageSwitcher />
                     </div>
                </div>
            </div>
        </>
    );
};

export default Header;