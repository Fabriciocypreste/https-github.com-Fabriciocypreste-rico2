import React from 'react';
import { Page } from '../types';

interface FooterProps {
    onNavigate: (page: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
    return (
        <footer className="text-light section-dark">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center justify-between text-center gap-8 lg:gap-4">
                    {/* Address Column */}
                    <div className="lg:w-1/3">
                        <h3 className="fs-20">Endereço</h3>
                        <p className="text-sm text-[var(--text-secondary)]">
                            Escritório Virtual<br />
                            Brasil
                        </p>
                    </div>

                    {/* Logo & Social Icons Column */}
                    <div className="lg:w-1/3">
                        <a href="#home" onClick={(e) => { e.preventDefault(); onNavigate(Page.Home); }}>
                            <img src="https://rmjconcept.com/logotipo.png" className="w-150px mx-auto" alt="Publixy Logo" />
                        </a>
                        <div className="social-icons mt-4">
                            <a href="#" aria-label="Facebook"><i className="fa-brands fa-facebook-f"></i></a>
                            <a href="#" aria-label="Instagram"><i className="fa-brands fa-instagram"></i></a>
                            <a href="#" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in"></i></a>
                            <a href="#" aria-label="YouTube"><i className="fa-brands fa-youtube"></i></a>
                        </div>
                    </div>

                    {/* Contact Column */}
                    <div className="lg:w-1/3">
                        <h3 className="fs-20">Contato</h3>
                        <p className="text-sm text-[var(--text-secondary)]">
                            T. +55 (27) 99887-0668<br />
                            M. contato@publixy.app
                        </p>
                    </div>
                </div>
            </div>
            <div className="subfooter">
                <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                         &copy; {new Date().getFullYear()} Publixy AI Studio. Todos os direitos reservados.
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;