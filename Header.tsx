import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Page } from '../types';
// FIX: Corrected import path for Theme type.
import { Theme } from './App';
import LanguageSwitcher from './components/LanguageSwitcher';
import { professions } from './constants/professionsData';

interface HeaderProps {
    onNavigate: (page: string) => void;
    theme: Theme;
    toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, theme, toggleTheme }) => {
    const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isProfessionsOpen, setProfessionsOpen] = useState(false);
    const [professionsSearch, setProfessionsSearch] = useState('');
    const professionsRef = useRef<HTMLDivElement>(null);

    const NavLink: React.FC<{ page: string; children: React.ReactNode; className?: string }> = ({ page, children, className }) => (
        <a href={`#${page}`} onClick={(e) => { e.preventDefault(); onNavigate(page); setMobileMenuOpen(false); }} className={`text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium transition-colors ${className}`}>
            {children}
        </a>
    );

    const filteredProfessions = useMemo(() => {
        if (!professions) return [];
        return professions.filter(p => p.name.toLowerCase().includes(professionsSearch.toLowerCase()));
    }, [professionsSearch]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (professionsRef.current && !professionsRef.current.contains(event.target as Node)) {
                setProfessionsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleProfessionNav = (slug: string) => {
        onNavigate(`profession/${slug}`);
        setProfessionsOpen(false);
        setMobileMenuOpen(false);
    };


    return (
        <header className="bg-white/75 dark:bg-[#0D0924]/80 backdrop-blur-lg fixed top-0 left-0 right-0 z-40 border-b border-black/10 dark:border-white/10">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <a href="#home" onClick={(e) => { e.preventDefault(); onNavigate(Page.Home); }} className="flex-shrink-0">
                         <img src="https://rmjconcept.com/logotipo.png" alt="Publixy Logo" className="h-9"/>
                    </a>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center space-x-8">
                        <NavLink page={Page.Home}>Home</NavLink>
                        {/* Professions Dropdown */}
                        <div className="relative" ref={professionsRef}>
                            <button onClick={() => setProfessionsOpen(!isProfessionsOpen)} className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium transition-colors flex items-center">
                                Profissões <i className={`fas fa-chevron-down text-xs ml-2 transition-transform ${isProfessionsOpen ? 'rotate-180' : ''}`}></i>
                            </button>
                            {isProfessionsOpen && (
                                <div className="absolute top-full mt-3 w-80 bg-white/90 dark:bg-[#1C163A]/95 backdrop-blur-md border border-black/10 dark:border-white/10 rounded-lg shadow-2xl p-2 z-50">
                                    <input 
                                        type="text"
                                        placeholder="Pesquisar profissão..."
                                        value={professionsSearch}
                                        onChange={(e) => setProfessionsSearch(e.target.value)}
                                        className="w-full form-input p-2 text-sm mb-2"
                                    />
                                    <ul className="max-h-72 overflow-y-auto space-y-1">
                                        {filteredProfessions.map(prof => (
                                            <li key={prof.slug}>
                                                <a href={`#profession/${prof.slug}`} onClick={(e) => { e.preventDefault(); handleProfessionNav(prof.slug); }} className="block px-3 py-2 text-sm rounded-md text-[var(--text-secondary)] hover:bg-gray-100 dark:hover:bg-white/5 hover:text-[var(--text-primary)]">
                                                    {prof.name}
                                                </a>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                        <NavLink page={Page.Community}>Comunidade</NavLink>
                        <NavLink page={Page.Affiliates}>Afiliados</NavLink>
                        <NavLink page={Page.AboutUs}>Quem Somos</NavLink>
                        <NavLink page={Page.FAQ}>FAQ</NavLink>
                        <NavLink page={Page.Contact}>Contato</NavLink>
                    </nav>

                    {/* Right side controls */}
                    <div className="flex items-center space-x-4">
                        <LanguageSwitcher />
                        <div id="google_translate_element" style={{display: 'none'}}></div>
                        <button onClick={toggleTheme} className="w-10 h-10 rounded-full flex items-center justify-center bg-gray-200/70 dark:bg-slate-800 text-gray-600 dark:text-gray-300 transition-colors" aria-label="Toggle theme">
                            {theme === 'light' ? <i className="fas fa-moon"></i> : <i className="fas fa-sun"></i>}
                        </button>
                        <div className="hidden sm:flex items-center gap-2">
                            <button onClick={() => onNavigate(Page.User)} className="btn-primary text-sm">Minha Conta</button>
                        </div>
                        <button onClick={() => setMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden text-[var(--text-primary)] text-2xl">
                            <i className="fas fa-bars"></i>
                        </button>
                    </div>
                </div>
            </div>

             {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <div className="lg:hidden bg-white/95 dark:bg-[#0D0924]/95 backdrop-blur-md border-t border-black/10 dark:border-gray-700">
                    <nav className="flex flex-col p-4 space-y-3 max-h-[80vh] overflow-y-auto">
                       <NavLink page={Page.Home}>Home</NavLink>
                       <details className="group">
                           <summary className="font-medium text-[var(--text-secondary)] group-hover:text-[var(--text-primary)] transition-colors cursor-pointer py-1 list-none flex justify-between items-center">
                               Profissões
                               <i className="fas fa-chevron-down text-xs transition-transform group-open:rotate-180"></i>
                           </summary>
                           <div className="pl-4 mt-2 space-y-2 border-l border-gray-200 dark:border-slate-700">
                               {professions?.map(p => (
                                   <a key={p.slug} href={`#profession/${p.slug}`} onClick={(e) => { e.preventDefault(); handleProfessionNav(p.slug); }} className="block text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
                                       {p.name}
                                   </a>
                               ))}
                           </div>
                       </details>
                        <NavLink page={Page.Community}>Comunidade</NavLink>
                        <NavLink page={Page.Affiliates}>Afiliados</NavLink>
                        <NavLink page={Page.AboutUs}>Quem Somos</NavLink>
                        <NavLink page={Page.FAQ}>FAQ</NavLink>
                        <NavLink page={Page.Contact}>Contato</NavLink>
                        <div className="border-t border-black/10 dark:border-white/10 pt-4 flex flex-col gap-3">
                            <button onClick={() => { onNavigate(Page.User); setMobileMenuOpen(false); }} className="btn-primary w-full text-center">Minha Conta</button>
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;