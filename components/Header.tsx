import React, { useState } from 'react';
import { Page } from '../types';
import LanguageSwitcher from './LanguageSwitcher';

interface HeaderProps {
    onNavigate: (page: string) => void;
}

const menuItems = [
    { label: 'Home', page: Page.Home },
    { label: 'Comunidade', page: Page.Community },
    { label: 'Afiliados', page: Page.Affiliates },
    { label: 'Quem Somos', page: Page.AboutUs },
    { label: 'FAQ', page: Page.FAQ },
    { label: 'Contato', page: Page.Contact },
];


const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
    const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

    const NavLink: React.FC<{ page: string; children: React.ReactNode; isMobile?: boolean }> = ({ page, children, isMobile }) => {
        const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
            e.preventDefault();
            onNavigate(page);
            if (isMobile) setMobileMenuOpen(false);
        };
        
        return (
            <a href={`#${page}`} onClick={handleClick} className="menu-item">
                {children}
            </a>
        );
    };

    return (
        <header className="navbar">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    
                    <div className="flex-1 flex justify-start">
                        <a href="#home" onClick={(e) => { e.preventDefault(); onNavigate(Page.Home); }} className="flex-shrink-0">
                             <img src="https://rmjconcept.com/logotipo.png" alt="Publixy Logo" className="h-9"/>
                        </a>
                    </div>
                    
                    <nav className="hidden lg:flex flex-none justify-center">
                         <ul className="flex items-center space-x-8">
                            {menuItems.map(item => (
                                <li key={item.label}><NavLink page={item.page}>{item.label}</NavLink></li>
                            ))}
                        </ul>
                    </nav>

                    <div className="flex-1 flex justify-end items-center">
                         <div className="hidden lg:flex items-center space-x-4">
                            <LanguageSwitcher />
                            <div id="google_translate_element" style={{display: 'none'}}></div>
                            <div className="hidden sm:block">
                                 <button onClick={() => onNavigate(Page.User)} className="btn-main fx-slide"><span>Comece a Criar</span></button>
                            </div>
                        </div>
                        <button onClick={() => setMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden text-white text-2xl menu-toggle ml-4">
                            <i className="fas fa-bars"></i>
                        </button>
                    </div>

                </div>
            </div>

            <div className={`mobile-nav ${isMobileMenuOpen ? 'open' : ''}`}>
                {menuItems.map(item => (
                     <NavLink key={item.page} page={item.page} isMobile={true}>{item.label}</NavLink>
                ))}
                 <div className="w-full mt-4">
                     <button onClick={() => { onNavigate(Page.User); setMobileMenuOpen(false); }} className="btn-main fx-slide w-full"><span>Comece a Criar</span></button>
                 </div>
            </div>
        </header>
    );
};

export default Header;