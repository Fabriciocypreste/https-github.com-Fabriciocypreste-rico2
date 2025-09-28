import React, { useState, useEffect } from 'react';
import { Page } from '../types';

interface HeroSectionProps {
    onNavigate: (page: string) => void;
}

const slogans = [
    "Publixy: o poder de 5 funcionários, por uma assinatura.",
    "De leigo a profissional em poucos cliques.",
    "Sua agência de marketing digital em forma de assinatura.",
    "Publixy: design, anúncios e conteúdo sem complicação.",
    "Mais barato que um café por dia. Mais poderoso que uma equipe inteira.",
    "Economize tempo, dinheiro e dor de cabeça. Escolha Publixy.",
    "Publixy: qualidade de agência, preço de assinatura.",
    "O atalho inteligente para empresas que querem crescer.",
    "Com poucos cliques, resultados de alto nível.",
    "Publixy: onde sua marca vira gigante com custo mínimo."
];

const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
    const [sloganIndex, setSloganIndex] = useState(0);
    const [sloganVisible, setSloganVisible] = useState(true);

    useEffect(() => {
        const DISPLAY_MS = 5000;
        const TRANS_MS = 450;

        const intervalId = setInterval(() => {
            if (document.hidden) return;
            setSloganVisible(false);
            setTimeout(() => {
                setSloganIndex(prevIndex => (prevIndex + 1) % slogans.length);
                setSloganVisible(true);
            }, TRANS_MS);
        }, DISPLAY_MS);

        return () => clearInterval(intervalId);
    }, []);

    const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, page: string) => {
        e.preventDefault();
        onNavigate(page);
    };

    return (
        <section id="section-hero" className="banner">
            <video autoPlay muted loop playsInline className="banner-video">
                <source src="https://rmjconcept.com/videosite/2.mp4" type="video/mp4" />
                <source src="https://rmjconcept.com/videosite/1.mp4" type="video/mp4" />
                Seu navegador não suporta vídeo de fundo.
            </video>
            <div className="banner-overlay"></div>
            <div className="banner-content animate-fadeInUp">
                <div
                    aria-live="polite"
                    id="publixy-slogan"
                    className="h-32 sm:h-24 md:h-20 flex items-center justify-center min-h-[80px]"
                    style={{
                        fontSize: 'clamp(20px, 4.5vw, 40px)',
                        fontWeight: 700,
                        maxWidth: '1200px',
                        lineHeight: 1.1,
                        fontFamily: 'Vercetti, sans-serif'
                    }}
                >
                    <span
                        className={sloganVisible ? 'publixy-fade-enter publixy-fade-active' : 'publixy-fade-exit publixy-fade-active'}
                    >
                        {slogans[sloganIndex]}
                    </span>
                </div>

                <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
                    <a
                        href="#pricing"
                        className="btn-main fx-slide text-base sm:text-lg !py-3 !px-8"
                    >
                        <span>Assinar</span>
                    </a>
                    <a
                        href={`#${Page.AboutUs}`}
                        onClick={(e) => handleNavClick(e, Page.AboutUs)}
                        className="btn-main btn-line text-base sm:text-lg !py-3 !px-8"
                    >
                        <span>Saiba mais</span>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;