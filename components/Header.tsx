import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Page, Theme } from '../types';
import LanguageSwitcher from './LanguageSwitcher';
import { studioTools } from '../constants';
import { professions } from '../constants/professionsData';

interface HeaderProps {
    onNavigate: (page: string) => void;
    theme: Theme;
    toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, theme, toggleTheme }) => {
    const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);
    const [professionsSearch, setProfessionsSearch] = useState('');

    const toolsRef = useRef<HTMLLIElement>(null);
    const professionalsRef = useRef<HTMLLIElement>(null);
    const [isScrolled, setIsScrolled] = useState(false);

    // Scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // Check on initial load
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close dropdown on click outside
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
             if (
                (professionalsRef.current && !professionalsRef.current.contains(event.target as Node)) &&
                (toolsRef.current && !toolsRef.current.contains(event.target as Node))
            ) {
                setOpenDropdown(null);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);
    
    const filteredProfessions = useMemo(() => {
        if (!professions) return [];
        return professions.filter(p => p.name.toLowerCase().includes(professionsSearch.toLowerCase()));
    }, [professionsSearch]);

    const toggleDropdown = (name: string) => {
        setOpenDropdown(openDropdown === name ? null : name);
    };
    
    const handleNav = (page: string) => {
        onNavigate(page);
        setOpenDropdown(null);
        setMobileMenuOpen(false);
    };

    const handleProfessionNav = (slug: string) => {
        handleNav(`profession/${slug}`);
    };

    const NavLink: React.FC<{ page: string; children: React.ReactNode; isMobile?: boolean }> = ({ page, children, isMobile }) => {
        const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
            e.preventDefault();
            onNavigate(page);
            if (isMobile) setMobileMenuOpen(false);
            setOpenDropdown(null);
        };
        return (
            <a href={`#${page}`} onClick={handleClick} className="menu-item">
                {children}
            </a>
        );
    };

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
                        
                        <nav className="hidden lg:flex flex-none justify-center">
                            <ul className="flex items-center space-x-8">
                                <li><NavLink page={Page.Home}>Home</NavLink></li>
                                <li className="relative" ref={toolsRef}>
                                    <button onClick={() => toggleDropdown('tools')} className="menu-item flex items-center">
                                        Todas as Ferramentas <i className={`fas fa-chevron-down text-xs ml-2 transition-transform ${openDropdown === 'tools' ? 'rotate-180' : ''}`}></i>
                                    </button>
                                    {openDropdown === 'tools' && (
                                        <div className="navbar-dropdown">
                                            <ul>
                                                {studioTools.map(tool => (
                                                    <li key={tool.page}>
                                                        <a href={`#${tool.page}`} onClick={(e) => { e.preventDefault(); handleNav(tool.page); }}>
                                                            <i className={`fas ${tool.icon} w-6 text-center mr-3 text-purple-400 icon-interactive`}></i>
                                                            <span>{tool.shortTitle}</span>
                                                        </a>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </li>
                                <li className="relative" ref={professionalsRef}>
                                    <button onClick={() => toggleDropdown('professionals')} className="menu-item flex items-center">
                                        Para Profissionais <i className={`fas fa-chevron-down text-xs ml-2 transition-transform ${openDropdown === 'professionals' ? 'rotate-180' : ''}`}></i>
                                    </button>
                                    {openDropdown === 'professionals' && (
                                        <div className="navbar-dropdown">
                                            <ul>
                                                <li>
                                                    <a href={`#${Page.Agencies}`} onClick={(e) => { e.preventDefault(); handleNav(Page.Agencies); }}>
                                                        <i className={`fas fa-briefcase w-6 text-center mr-3 text-purple-400 icon-interactive`}></i>
                                                        <span>Para Agências</span>
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href={`#${Page.Freelancers}`} onClick={(e) => { e.preventDefault(); handleNav(Page.Freelancers); }}>
                                                        <i className={`fas fa-user-ninja w-6 text-center mr-3 text-purple-400 icon-interactive`}></i>
                                                        <span>Para Freelancers</span>
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href={`#${Page.Youtubers}`} onClick={(e) => { e.preventDefault(); handleNav(Page.Youtubers); }}>
                                                        <i className={`fab fa-youtube w-6 text-center mr-3 text-purple-400 icon-interactive`}></i>
                                                        <span>Para Youtubers</span>
                                                    </a>
                                                </li>
                                                <li>
                                                    <a href={`#${Page.Influencers}`} onClick={(e) => { e.preventDefault(); handleNav(Page.Influencers); }}>
                                                        <i className={`fas fa-camera-retro w-6 text-center mr-3 text-purple-400 icon-interactive`}></i>
                                                        <span>Para Influencers</span>
                                                    </a>
                                                </li>
                                                <li className="px-3 pt-3 mt-2 border-t border-slate-700">
                                                    <span className="text-xs font-bold text-slate-400 uppercase">Por Profissão</span>
                                                </li>
                                                <li className="px-2 pt-1 pb-2">
                                                    <input 
                                                        type="text"
                                                        placeholder="Pesquisar profissão..."
                                                        className="w-full form-input bg-slate-800 border-slate-600 text-white px-3 py-2 text-sm rounded-md"
                                                        value={professionsSearch}
                                                        onChange={(e) => setProfessionsSearch(e.target.value)}
                                                        onClick={(e) => e.stopPropagation()}
                                                    />
                                                </li>
                                                {filteredProfessions.map(prof => (
                                                    <li key={prof.slug}>
                                                        <a href={`#profession/${prof.slug}`} onClick={(e) => { e.preventDefault(); handleProfessionNav(prof.slug); }}>
                                                            <i className={`fas ${prof.icon} w-6 text-center mr-3 text-purple-400 icon-interactive`}></i>
                                                            <span>{prof.name}</span>
                                                        </a>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </li>
                                <li><NavLink page={Page.Community}>Comunidade</NavLink></li>
                                <li><NavLink page={Page.Affiliates}>Afiliados</NavLink></li>
                                <li><NavLink page={Page.AboutUs}>Quem Somos</NavLink></li>
                            </ul>
                        </nav>

                        <div className="flex-1 flex justify-end items-center space-x-4">
                            <div className="hidden lg:flex items-center space-x-4">
                                <LanguageSwitcher />
                                <div id="google_translate_element" style={{display: 'none'}}></div>
                                <button onClick={toggleTheme} className="w-10 h-10 rounded-full flex items-center justify-center bg-white/10 text-white/80 hover:bg-white/20 transition-colors" aria-label="Toggle theme">
                                    {theme === 'light' ? <i className="fas fa-moon icon-interactive"></i> : <i className="fas fa-sun icon-interactive"></i>}
                                </button>
                                <button onClick={() => onNavigate(Page.User)} className="btn-main fx-slide"><span>LOGIN</span></button>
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
                        {studioTools.map(tool => (
                            <a key={tool.page} href={`#${tool.page}`} onClick={(e) => { e.preventDefault(); handleNav(tool.page); }}>
                                <i className={`fas ${tool.icon} w-6 text-center mr-3 text-purple-400 icon-interactive`}></i>
                                {tool.shortTitle}
                            </a>
                        ))}
                    </div>
                </details>
                 <details>
                    <summary>
                        Para Profissionais
                        <i className="fas fa-chevron-down text-sm transition-transform"></i>
                    </summary>
                    <div className="submenu">
                        <a href={`#${Page.Agencies}`} onClick={(e) => { e.preventDefault(); handleNav(Page.Agencies); }}>
                            <i className={`fas fa-briefcase w-6 text-center mr-3 text-purple-400 icon-interactive`}></i>
                            Para Agências
                        </a>
                        <a href={`#${Page.Freelancers}`} onClick={(e) => { e.preventDefault(); handleNav(Page.Freelancers); }}>
                            <i className={`fas fa-user-ninja w-6 text-center mr-3 text-purple-400 icon-interactive`}></i>
                            Para Freelancers
                        </a>
                        <a href={`#${Page.Youtubers}`} onClick={(e) => { e.preventDefault(); handleNav(Page.Youtubers); }}>
                            <i className={`fab fa-youtube w-6 text-center mr-3 text-purple-400 icon-interactive`}></i>
                            Para Youtubers
                        </a>
                        <a href={`#${Page.Influencers}`} onClick={(e) => { e.preventDefault(); handleNav(Page.Influencers); }}>
                            <i className={`fas fa-camera-retro w-6 text-center mr-3 text-purple-400 icon-interactive`}></i>
                            Para Influencers
                        </a>
                        <div className="pt-2 mt-2 border-t border-white/10">
                            <p className="px-2 pb-1 text-xs font-bold text-slate-400 uppercase">Por Profissão</p>
                            {professions.map(prof => (
                                <a key={prof.slug} href={`#profession/${prof.slug}`} onClick={(e) => { e.preventDefault(); handleProfessionNav(prof.slug); }}>
                                    <i className={`fas ${prof.icon} w-6 text-center mr-3 text-purple-400 icon-interactive`}></i>
                                    {prof.name}
                                </a>
                            ))}
                        </div>
                    </div>
                </details>
                <NavLink page={Page.Community} isMobile>Comunidade</NavLink>
                <NavLink page={Page.Affiliates} isMobile>Afiliados</NavLink>
                <NavLink page={Page.AboutUs} isMobile>Quem Somos</NavLink>
                <div className="border-t border-white/10 pt-4 mt-4 flex flex-col gap-4">
                     <button onClick={() => { onNavigate(Page.User); setMobileMenuOpen(false); }} className="btn-main fx-slide w-full"><span>LOGIN</span></button>
                     <div className="flex items-center justify-center gap-4">
                        <LanguageSwitcher />
                        <button onClick={toggleTheme} className="w-12 h-12 rounded-full flex items-center justify-center bg-white/10 text-white/80" aria-label="Toggle theme">
                            {theme === 'light' ? <i className="fas fa-moon icon-interactive"></i> : <i className="fas fa-sun icon-interactive"></i>}
                        </button>
                     </div>
                </div>
            </div>
        </>
    );
};

export default Header;