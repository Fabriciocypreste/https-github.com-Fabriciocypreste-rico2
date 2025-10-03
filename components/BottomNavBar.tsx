import React from 'react';
import { Page } from '../types';

interface BottomNavBarProps {
    onNavigate: (page: string) => void;
    currentPage: string;
}

const navItems = [
    { page: Page.Home, label: 'Início', icon: 'fas fa-home' },
    { page: Page.CreativeStudio, label: 'Criar', icon: 'fas fa-magic-wand-sparkles' },
    { page: Page.MyContent, label: 'Conteúdo', icon: 'fas fa-folder' },
    { page: Page.User, label: 'Conta', icon: 'fas fa-user' },
];

const BottomNavBar: React.FC<BottomNavBarProps> = ({ onNavigate, currentPage }) => {
    
    const handleNav = (e: React.MouseEvent<HTMLButtonElement>, page: string) => {
        e.preventDefault();
        onNavigate(page);
    };

    return (
        <nav className="bottom-nav">
            {navItems.map(item => {
                const isActive = currentPage === item.page;
                return (
                    <button 
                        key={item.page}
                        onClick={(e) => handleNav(e, item.page)}
                        className={`bottom-nav-item ${isActive ? 'active' : ''}`}
                        aria-current={isActive ? 'page' : undefined}
                    >
                        <i className={`${item.icon} text-xl icon-interactive`}></i>
                        <span className="text-xs mt-1">{item.label}</span>
                    </button>
                );
            })}
        </nav>
    );
};

export default BottomNavBar;