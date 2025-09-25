import React from 'react';
// FIX: Changed import to a relative path.
import { Page } from '../types';

interface FooterProps {
    onNavigate: (page: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
    
    const FooterLink: React.FC<{ page: string; children: React.ReactNode }> = ({ page, children }) => (
        <li>
            <a 
                href={`#${page}`} 
                onClick={(e) => { e.preventDefault(); onNavigate(page); }} 
                className="hover:text-[var(--text-primary)] transition-colors"
            >
                {children}
            </a>
        </li>
    );

    return (
        <footer className="bg-[var(--bg-secondary)] text-[var(--text-secondary)] border-t border-[var(--border-primary)]">
            <div className="container mx-auto py-16 px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Column 1: Logo & Social */}
                    <div className="space-y-4">
                        <a href="#home" onClick={(e) => { e.preventDefault(); onNavigate(Page.Home); }}>
                            <img src="https://rmjconcept.com/logotipo.png" alt="Publixy Logo" className="h-9"/>
                        </a>
                        <p className="text-sm">Uma agência inteira na sua mão. Simplifique seu marketing com o poder da IA.</p>
                        <div className="flex items-center space-x-4">
                            <a href="#" aria-label="Facebook" className="hover:text-purple-500 transition-colors"><i className="fab fa-facebook-f text-xl fa-fw"></i></a>
                            <a href="#" aria-label="Instagram" className="hover:text-purple-500 transition-colors"><i className="fab fa-instagram text-xl fa-fw"></i></a>
                            <a href="#" aria-label="LinkedIn" className="hover:text-purple-500 transition-colors"><i className="fab fa-linkedin-in text-xl fa-fw"></i></a>
                        </div>
                    </div>

                    {/* Column 2: Ferramentas */}
                    <div>
                        <h4 className="font-semibold text-[var(--text-headings)] mb-4">Ferramentas Populares</h4>
                        <ul className="space-y-2 text-sm">
                            <FooterLink page={Page.MetaAdsGenerator}>Anúncios Meta</FooterLink>
                            <FooterLink page={Page.VideoGenerator}>Gerador de Vídeo</FooterLink>
                            <FooterLink page={Page.LandingPage}>Landing Pages</FooterLink>
                            <FooterLink page={Page.LogoGenerator}>Gerador de Logomarca</FooterLink>
                        </ul>
                    </div>
                    
                    {/* Column 3: Empresa */}
                    <div>
                        <h4 className="font-semibold text-[var(--text-headings)] mb-4">Empresa</h4>
                        <ul className="space-y-2 text-sm">
                            <FooterLink page={Page.AboutUs}>Quem Somos</FooterLink>
                            <FooterLink page={Page.Affiliates}>Afiliados</FooterLink>
                            <FooterLink page={Page.Contact}>Contato</FooterLink>
                            <FooterLink page={Page.FAQ}>FAQ</FooterLink>
                        </ul>
                    </div>

                    {/* Column 4: Legal */}
                     <div>
                        <h4 className="font-semibold text-[var(--text-headings)] mb-4">Legal</h4>
                        <ul className="space-y-2 text-sm">
                            <FooterLink page={Page.TermsOfService}>Termos de Serviço</FooterLink>
                            <FooterLink page={Page.PrivacyPolicy}>Política de Privacidade</FooterLink>
                        </ul>
                    </div>
                </div>
                
                <div className="mt-12 pt-8 border-t border-[var(--border-primary)] text-center text-sm">
                    <p>&copy; {new Date().getFullYear()} Publixy AI Studio. Todos os direitos reservados.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;