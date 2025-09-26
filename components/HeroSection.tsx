import React from 'react';
import { Page } from '../types';

interface HeroSectionProps {
    onNavigate: (page: string) => void;
}

const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
    return (
        <section id="section-hero" className="banner">
            <video autoPlay muted loop playsInline className="banner-video">
                <source src="https://rmjconcept.com/videosite/2.mp4" type="video/mp4" />
                <source src="https://rmjconcept.com/videosite/1.mp4" type="video/mp4" />
                Seu navegador não suporta vídeo de fundo.
            </video>
            <div className="banner-overlay"></div>
            <div className="banner-content animate-fadeInUp">
                <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white !leading-tight" style={{ fontFamily: 'Vercetti, sans-serif' }}>
                    Deixe a Publixy fazer em minutos o que levaria dias.
                </h1>
                <p className="mt-6 text-lg sm:text-xl text-slate-300 max-w-3xl mx-auto" style={{ animationDelay: '0.2s' }}>
                    Gere anúncios, vídeos, landing pages e artes sociais com o poder da inteligência artificial.
                </p>
                <div className="mt-10 animate-fadeInUp" style={{ animationDelay: '0.4s' }}>
                    <button onClick={() => onNavigate(Page.User)} className="btn-main fx-slide text-base sm:text-lg !py-4 !px-10">
                        <span>Comece a Criar Gratuitamente</span>
                    </button>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;