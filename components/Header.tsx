import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Page, Theme } from '../types';
import LanguageSwitcher from './LanguageSwitcher';
import { professions } from '../constants/professionsData';

interface HeaderProps {
    onNavigate: (page: string) => void;
    theme: Theme;
    toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, theme, toggleTheme }) => {
    const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);

    const professionsRef = useRef<HTMLLIElement>(null);
    const pagesRef = useRef<HTMLLIElement>(null);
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
                professionsRef.current && !professionsRef.current.contains(event.target as Node) &&
                pagesRef.current && !pagesRef.current.contains(event.target as Node)
            ) {
                setOpenDropdown(null);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const toggleDropdown = (name: string) => {
        setOpenDropdown(openDropdown === name ? null : name);
    };
    
    const handleProfessionNav = (slug: string) => {
        onNavigate(`profession/${slug}`);
        setOpenDropdown(null);
        setMobileMenuOpen(false);
    };

    const handlePageNav = (page: Page | string) => {
        onNavigate(page);
        setOpenDropdown(null);
        setMobileMenuOpen(false);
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
    
    // Placeholder for pages that don't exist yet
    const PlaceholderLink: React.FC<{ children: React.ReactNode }> = ({ children }) => (
         <a href="#" onClick={(e) => { e.preventDefault(); alert('Página em construção!'); setOpenDropdown(null); setMobileMenuOpen(false); }}>
            {children}
        </a>
    );


    return (
        <>
            <header className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-20">
                        <div className="flex-1 flex justify-start">
                            <a href="#home" onClick={(e) => { e.preventDefault(); onNavigate(Page.Home); }} className="flex-shrink-0">
                                <img src="https://rmjconcept.com/logotipo.png" alt="Publixy Logo" className="h-9"/>
                            </a>
                        </div>
                        
                        <nav className="hidden lg:flex flex-none justify-center">
                            <ul className="flex items-center space-x-8">
                                <li><NavLink page={Page.Home}>Home</NavLink></li>
                                <li className="relative" ref={professionsRef}>
                                    <button onClick={() => toggleDropdown('professions')} className="menu-item flex items-center">
                                        Profissões <i className={`fas fa-chevron-down text-xs ml-2 transition-transform ${openDropdown === 'professions' ? 'rotate-180' : ''}`}></i>
                                    </button>
                                    {openDropdown === 'professions' && (
                                        <div className="navbar-dropdown">
                                            <ul>
                                                {professions.map(prof => (
                                                    <li key={prof.slug}>
                                                        <a href={`#profession/${prof.slug}`} onClick={(e) => { e.preventDefault(); handleProfessionNav(prof.slug); }}>
                                                            <i className={`fas ${prof.icon} w-6 text-center mr-3 text-purple-400`}></i>
                                                            <span>{prof.name}</span>
                                                        </a>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    )}
                                </li>
                                <li className="relative" ref={pagesRef}>
                                     <button onClick={() => toggleDropdown('pages')} className="menu-item flex items-center">
                                        Páginas <i className={`fas fa-chevron-down text-xs ml-2 transition-transform ${openDropdown === 'pages' ? 'rotate-180' : ''}`}></i>
                                    </button>
                                    {openDropdown === 'pages' && (
                                        <div className="navbar-dropdown">
                                             <ul>
                                                <li><PlaceholderLink>Ingressos Estilo 1</PlaceholderLink></li>
                                                <li><PlaceholderLink>Ingressos Estilo 2</PlaceholderLink></li>
                                                <li><PlaceholderLink>Notícias</PlaceholderLink></li>
                                                <li><PlaceholderLink>Notícias Single</PlaceholderLink></li>
                                                <li><a href={`#${Page.Contact}`} onClick={(e) => { e.preventDefault(); handlePageNav(Page.Contact)}}>Contato</a></li>
                                            </ul>
                                        </div>
                                    )}
                                </li>
                                <li><NavLink page={Page.Community}>Comunidade</NavLink></li>
                                <li><NavLink page={Page.Affiliates}>Afiliados</NavLink></li>
                                <li><NavLink page={Page.AboutUs}>Quem Somos</NavLink></li>
                                <li><NavLink page={Page.FAQ}>FAQ</NavLink></li>
                            </ul>
                        </nav>

                        <div className="flex-1 flex justify-end items-center space-x-4">
                            <div className="hidden lg:flex items-center space-x-4">
                                <LanguageSwitcher />
                                <div id="google_translate_element" style={{display: 'none'}}></div>
                                <button onClick={toggleTheme} className="w-10 h-10 rounded-full flex items-center justify-center bg-white/10 text-white/80 hover:bg-white/20 transition-colors" aria-label="Toggle theme">
                                    {theme === 'light' ? <i className="fas fa-moon"></i> : <i className="fas fa-sun"></i>}
                                </button>
                                <button onClick={() => onNavigate(Page.User)} className="btn-main fx-slide"><span>Minha Conta</span></button>
                            </div>
                            <button onClick={() => setMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden text-white text-2xl menu-toggle">
                                <i className={`fas ${isMobileMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
                            </button>
                        </div>
                    </div>
                </div>
            </header>
            
            <div className={`mobile-nav lg:hidden ${isMobileMenuOpen ? 'open' : ''}`}>
                <NavLink page={Page.Home} isMobile>Home</NavLink>
                <details>
                    <summary>
                        Profissões
                        <i className="fas fa-chevron-down text-sm transition-transform"></i>
                    </summary>
                    <div className="submenu">
                        {professions?.map(p => (
                            <a key={p.slug} href={`#profession/${p.slug}`} onClick={(e) => { e.preventDefault(); handleProfessionNav(p.slug); }}>
                                <i className={`fas ${p.icon} w-6 text-center mr-3 text-purple-400`}></i>
                                {p.name}
                            </a>
                        ))}
                    </div>
                </details>
                 <details>
                    <summary>
                        Páginas
                        <i className="fas fa-chevron-down text-sm transition-transform"></i>
                    </summary>
                    <div className="submenu">
                        <PlaceholderLink>Ingressos Estilo 1</PlaceholderLink>
                        <PlaceholderLink>Ingressos Estilo 2</PlaceholderLink>
                        <PlaceholderLink>Notícias</PlaceholderLink>
                        <PlaceholderLink>Notícias Single</PlaceholderLink>
                        <a href={`#${Page.Contact}`} onClick={(e) => { e.preventDefault(); handlePageNav(Page.Contact)}}>Contato</a>
                    </div>
                </details>
                <NavLink page={Page.Community} isMobile>Comunidade</NavLink>
                <NavLink page={Page.Affiliates} isMobile>Afiliados</NavLink>
                <NavLink page={Page.AboutUs} isMobile>Quem Somos</NavLink>
                <NavLink page={Page.FAQ} isMobile>FAQ</NavLink>
                <div className="border-t border-white/10 pt-4 mt-4 flex flex-col gap-4">
                     <button onClick={() => { onNavigate(Page.User); setMobileMenuOpen(false); }} className="btn-main fx-slide w-full"><span>Minha Conta</span></button>
                     <div className="flex items-center justify-center gap-4">
                        <LanguageSwitcher />
                        <button onClick={toggleTheme} className="w-12 h-12 rounded-full flex items-center justify-center bg-white/10 text-white/80" aria-label="Toggle theme">
                            {theme === 'light' ? <i className="fas fa-moon"></i> : <i className="fas fa-sun"></i>}
                        </button>
                     </div>
                </div>
            </div>
        </>
    );
};

export default Header;