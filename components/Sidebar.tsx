import React from 'react';
import { Page } from '../types';

interface SidebarProps {
    onNavigate: (page: string) => void;
    currentPage: string;
    isOpen: boolean;
    onClose: () => void;
}

const sidebarLinks = [
    { page: Page.Home, label: 'Product Studio', icon: 'fas fa-store' },
    { page: Page.User, label: 'My Team', icon: 'fas fa-users' },
    { page: Page.Affiliates, label: 'Affiliate Program', icon: 'fas fa-handshake' },
    { page: Page.PaidTrafficService, label: 'Services', icon: 'fas fa-concierge-bell' },
];

const Sidebar: React.FC<SidebarProps> = ({ onNavigate, currentPage, isOpen, onClose }) => {
    const navLinkClasses = (page: string) => 
        `flex items-center w-full text-left px-3 py-2.5 rounded-lg transition-colors text-sm ${
            currentPage === page 
            ? 'bg-purple-100 text-purple-700 font-semibold' 
            : 'text-gray-600 hover:bg-gray-100 hover:text-gray-900'
        }`;

    return (
        <>
            {/* Overlay for mobile */}
            <div 
                className={`fixed inset-0 bg-black/40 z-30 lg:hidden transition-opacity ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
                onClick={onClose}
            ></div>

            <aside className={`fixed lg:relative lg:translate-x-0 top-0 left-0 h-full w-64 bg-white border-r border-gray-200 z-40 flex-shrink-0 transform transition-transform ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                <div className="p-4 space-y-4 h-full flex flex-col">
                    <nav className="space-y-2 flex-grow">
                        {sidebarLinks.map(link => (
                             <a href={`#${link.page}`} key={link.page} onClick={(e) => { e.preventDefault(); onNavigate(link.page); }} className={navLinkClasses(link.page)}>
                                <i className={`${link.icon} w-6 text-center mr-3 text-base`}></i>
                                <span>{link.label}</span>
                             </a>
                        ))}
                    </nav>
                    <div className="flex-shrink-0 p-4 bg-purple-50 rounded-lg text-center">
                        <img src="https://picsum.photos/80/80?random=99" alt="promo" className="w-16 h-16 rounded-full mx-auto mb-3 border-2 border-purple-200" />
                        <h4 className="font-bold text-purple-800">Save 80%</h4>
                        <p className="text-sm text-purple-600">Upgrade your plan now!</p>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;