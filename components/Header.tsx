import React, { useState } from 'react';
import { Page } from '../types';
import { Theme } from '../App';
import LanguageSwitcher from './LanguageSwitcher';

interface HeaderProps {
    onNavigate: (page: string) => void;
    theme: Theme;
    toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ onNavigate, theme, toggleTheme }) => {
    const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

    const NavLink: React.FC<{ page: string; children: React.ReactNode }> = ({ page, children }) => (
        <a href={`#${page}`} onClick={(e) => { e.preventDefault(); onNavigate(page); setMobileMenuOpen(false); }} className="text-[var(--text-secondary)] hover:text-[var(--text-primary)] font-medium transition-colors">
            {children}
        </a>
    );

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
                            <button onClick={() => onNavigate(Page.MetaAdsGenerator)} className="btn-primary text-sm">Comece a Criar</button>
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
                    <nav className="flex flex-col p-4 space-y-3">
                       <NavLink page={Page.Home}>Home</NavLink>
                        <NavLink page={Page.Community}>Comunidade</NavLink>
                        <NavLink page={Page.Affiliates}>Afiliados</NavLink>
                        <NavLink page={Page.AboutUs}>Quem Somos</NavLink>
                        <NavLink page={Page.FAQ}>FAQ</NavLink>
                        <NavLink page={Page.Contact}>Contato</NavLink>
                        <div className="border-t border-black/10 dark:border-white/10 pt-4 flex flex-col gap-3">
                            <button onClick={() => { onNavigate(Page.MetaAdsGenerator); setMobileMenuOpen(false); }} className="btn-primary w-full text-center">Comece a Criar</button>
                        </div>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;