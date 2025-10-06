import React from 'react';
import { Page } from '../types';

interface FooterProps {
    onNavigate: (page: string) => void;
}

const FooterLink: React.FC<{ page: string; onNavigate: (page: string) => void; children: React.ReactNode }> = ({ page, onNavigate, children }) => {
    const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
        e.preventDefault();
        onNavigate(page);
    };
    return (
        <li>
            <a href={`#${page}`} onClick={handleClick} className="text-slate-400 hover:text-white transition-colors text-sm">
                {children}
            </a>
        </li>
    );
};

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
    return (
        <footer className="section-dark">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Column 1: About */}
                    <div className="space-y-4">
                        <img src="https://rmjconcept.com/logotipo.png" alt="Publixy Logo" className="h-8"/>
                        <p className="text-slate-400 text-sm">O Estúdio de IA Completo para criar, gerir e escalar o seu marketing, num só lugar.</p>
                        <div className="social-icons !justify-start">
                            <a href="https://www.facebook.com/publixy" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
                            <a href="https://www.instagram.com/publixy" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
                            <a href="https://www.youtube.com/publixy" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><i className="fab fa-youtube"></i></a>
                            <a href="https://www.linkedin.com/company/publixy" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><i className="fab fa-linkedin-in"></i></a>
                        </div>
                    </div>
                    {/* Column 2: Ferramentas */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-4">Ferramentas</h3>
                        <ul className="space-y-2">
                           <FooterLink page={Page.MetaAdsGenerator} onNavigate={onNavigate}>Anúncios Meta</FooterLink>
                           <FooterLink page={Page.ImageGenerator} onNavigate={onNavigate}>Gerador de Imagens</FooterLink>
                           <FooterLink page={Page.VideoGenerator} onNavigate={onNavigate}>Gerador de Vídeos</FooterLink>
                           <FooterLink page={Page.LandingPage} onNavigate={onNavigate}>Landing Pages</FooterLink>
                        </ul>
                    </div>
                    {/* Column 3: Empresa */}
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-4">Empresa</h3>
                        <ul className="space-y-2">
                           <FooterLink page={Page.AboutUs} onNavigate={onNavigate}>Quem Somos</FooterLink>
                           <FooterLink page={Page.Community} onNavigate={onNavigate}>Comunidade</FooterLink>
                           <FooterLink page={Page.Affiliates} onNavigate={onNavigate}>Dashboard de Afiliados</FooterLink>
                           <FooterLink page={Page.Contact} onNavigate={onNavigate}>Contato</FooterLink>
                           <FooterLink page={Page.FAQ} onNavigate={onNavigate}>FAQ</FooterLink>
                        </ul>
                    </div>
                    {/* Column 4: Newsletter */}
                    <div>
                         <h3 className="text-lg font-semibold text-white mb-4">Newsletter</h3>
                        <p className="text-slate-400 text-sm mb-4">Receba as últimas novidades e dicas de marketing com IA.</p>
                        <form className="flex">
                            <input type="email" placeholder="seu@email.com" className="form-input !rounded-r-none flex-grow" />
                            <button type="submit" className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded-r-md transition-colors">
                                <i className="fas fa-paper-plane"></i>
                            </button>
                        </form>
                    </div>
                </div>
            </div>
            <div className="subfooter">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    &copy; {new Date().getFullYear()} Publixy. Todos os direitos reservados.
                </div>
            </div>
        </footer>
    );
};

export default Footer;