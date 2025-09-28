import React from 'react';
import { Page } from '../types';

interface FooterProps {
    onNavigate: (page: string) => void;
}

const FooterLink: React.FC<{ page: string; onNavigate: (page: string) => void; children: React.ReactNode }> = ({ page, onNavigate, children }) => (
    <li>
        <a 
            href={`#${page}`} 
            onClick={(e) => { e.preventDefault(); onNavigate(page); }}
            className="text-slate-400 hover:text-white transition-colors"
        >
            {children}
        </a>
    </li>
);

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
    return (
        <footer className="text-white section-dark">
            {/* CTA Section */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 border-b border-white/10">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                    <div>
                        <h2 className="text-3xl lg:text-4xl font-bold">Leve o Seu Negócio Mais Longe — Hoje!</h2>
                        <p className="text-slate-400 mt-4">Junte-se à nossa newsletter para receber as últimas notícias e ofertas especiais.</p>
                    </div>
                    <form className="flex flex-col sm:flex-row gap-2" onSubmit={e => e.preventDefault()}>
                        <label htmlFor="newsletter-email" className="sr-only">Digite o seu e-mail</label>
                        <input 
                            id="newsletter-email"
                            type="email" 
                            placeholder="Digite o seu e-mail" 
                            className="w-full form-input bg-white/10 border-white/20 text-white placeholder-slate-400 focus:ring-purple-500 focus:border-purple-500 rounded-full py-3 px-6" 
                        />
                        <button type="submit" className="btn-primary whitespace-nowrap !py-3 !px-6">
                            <i className="fas fa-paper-plane mr-2"></i>
                            Pedir Demonstração
                        </button>
                    </form>
                </div>
            </div>

            {/* Main Footer Links */}
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {/* Column 1: About */}
                    <div className="space-y-4">
                         <a href="#home" onClick={(e) => { e.preventDefault(); onNavigate(Page.Home); }}>
                            <img src="https://rmjconcept.com/logotipo.png" className="w-24" alt="Publixy Logo" />
                        </a>
                        <p className="text-slate-400 text-sm">
                            A Publixy é uma plataforma de marketing completa, impulsionada por IA, para ajudar o seu negócio a crescer.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" aria-label="Facebook" className="text-slate-400 hover:text-white"><i className="fab fa-facebook-f"></i></a>
                            <a href="#" aria-label="Twitter" className="text-slate-400 hover:text-white"><i className="fab fa-twitter"></i></a>
                            <a href="#" aria-label="Instagram" className="text-slate-400 hover:text-white"><i className="fab fa-instagram"></i></a>
                            <a href="#" aria-label="LinkedIn" className="text-slate-400 hover:text-white"><i className="fab fa-linkedin-in"></i></a>
                        </div>
                    </div>

                    {/* Column 2: Quick Links */}
                    <div>
                        <h3 className="font-bold text-lg mb-4">Links Rápidos</h3>
                        <ul className="space-y-3">
                           <FooterLink page={Page.Home} onNavigate={onNavigate}>Home</FooterLink>
                           <FooterLink page={Page.Home} onNavigate={onNavigate}>Como Funciona</FooterLink>
                           <FooterLink page={Page.Home} onNavigate={onNavigate}>Ferramentas</FooterLink>
                           <FooterLink page={Page.Home} onNavigate={onNavigate}>Preços</FooterLink>
                           <FooterLink page={Page.PaidTrafficService} onNavigate={onNavigate}>Serviços</FooterLink>
                        </ul>
                    </div>

                    {/* Column 3: Company */}
                     <div>
                        <h3 className="font-bold text-lg mb-4">Empresa</h3>
                        <ul className="space-y-3">
                           <FooterLink page={Page.AboutUs} onNavigate={onNavigate}>Sobre Nós</FooterLink>
                           <FooterLink page={Page.Home} onNavigate={onNavigate}>Soluções</FooterLink>
                           <FooterLink page={Page.Home} onNavigate={onNavigate}>Tutoriais</FooterLink>
                           <FooterLink page={Page.Contact} onNavigate={onNavigate}>Fale Conosco</FooterLink>
                           <FooterLink page={Page.Affiliates} onNavigate={onNavigate}>Parceiros</FooterLink>
                        </ul>
                    </div>

                    {/* Column 4: Contact */}
                    <div>
                        <h3 className="font-bold text-lg mb-4">Pronto para Começar?</h3>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-start">
                                <i className="fas fa-envelope mt-1 mr-3 text-slate-400"></i>
                                <div>
                                    <a href="mailto:contato@publixy.app" className="text-slate-400 hover:text-white">contato@publixy.app</a><br/>
                                    <a href="mailto:suporte@publixy.app" className="text-slate-400 hover:text-white">suporte@publixy.app</a>
                                </div>
                            </li>
                            <li className="flex items-start">
                                <i className="fas fa-phone mt-1 mr-3 text-slate-400"></i>
                                <div>
                                     <a href="tel:+5527998870668" className="text-slate-400 hover:text-white">+55 (27) 99887-0668</a><br/>
                                     <a href="tel:+552731411032" className="text-slate-400 hover:text-white">+55 (27) 3141-1032</a>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Subfooter */}
            <div className="subfooter">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col sm:flex-row justify-between items-center text-center sm:text-left gap-4">
                         <p className="text-slate-500 text-sm">Copyright© {new Date().getFullYear()} Publixy AI Studio</p>
                         <div className="flex space-x-6">
                            <a href={`#${Page.TermsOfService}`} onClick={(e) => { e.preventDefault(); onNavigate(Page.TermsOfService); }} className="text-slate-500 hover:text-white text-sm">Termos e Condições</a>
                            <a href={`#${Page.PrivacyPolicy}`} onClick={(e) => { e.preventDefault(); onNavigate(Page.PrivacyPolicy); }} className="text-slate-500 hover:text-white text-sm">Política de Privacidade</a>
                            <a href={`#${Page.Contact}`} onClick={(e) => { e.preventDefault(); onNavigate(Page.Contact); }} className="text-slate-500 hover:text-white text-sm">Contato</a>
                         </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;