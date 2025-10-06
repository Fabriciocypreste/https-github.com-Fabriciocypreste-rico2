import React from 'react';
import { Page } from '../types';

interface BottomNavBarProps {
    onNavigate: (page: string) => void;
    currentPage: string;
    isAuthenticated: boolean;
}

const navItems = [
    { page: Page.Home, label: 'Home', icon: 'fas fa-home' },
    { page: Page.CreativeStudio, label: 'Criar', icon: 'fas fa-magic-wand-sparkles' },
    { page: Page.MyContent, label: 'Conteúdo', icon: 'fas fa-folder' },
    { page: Page.User, label: 'Conta', icon: 'fas fa-user' },
];

const BottomNavBar: React.FC<BottomNavBarProps> = ({ onNavigate, currentPage, isAuthenticated }) => {
    
    const handleNav = (e: React.MouseEvent<HTMLButtonElement>, page: string) => {
        e.preventDefault();
        const targetPage = (page === Page.User || page === Page.MyContent) && !isAuthenticated ? Page.Login : page;
        onNavigate(targetPage);
    };

    return (
        <nav className="bottom-nav" aria-label="Navegação principal móvel">
            {navItems.map(item => {
                const isActive = currentPage === item.page;
                return (
                    <button 
                        key={item.page}
                        onClick={(e) => handleNav(e, item.page)}
                        className={`bottom-nav-item ${isActive ? 'active' : ''}`}
                        aria-current={isActive ? 'page' : undefined}
                        aria-label={item.label}
                    >
                        <i className={`${item.icon} text-xl icon-interactive`} aria-hidden="true"></i>
                        <span className="text-xs mt-1">{item.label}</span>
                    </button>
                );
            })}
        </nav>
    );
};

export default BottomNavBar;