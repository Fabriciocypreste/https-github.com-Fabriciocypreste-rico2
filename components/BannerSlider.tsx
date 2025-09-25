import React, { useState, useEffect, useCallback } from 'react';
// FIX: Changed import to a relative path.
import { Banner } from '../types';

interface BannerSliderProps {
    slides: Banner[];
    onOpenModal: () => void;
}

const BannerSlider: React.FC<BannerSliderProps> = ({ slides, onOpenModal }) => {
    const [currentBanner, setCurrentBanner] = useState(0);

    const showBanner = useCallback((index: number) => {
        const totalBanners = slides.length;
        if (totalBanners === 0) return;
        let nextIndex = index;
        if (index >= totalBanners) {
            nextIndex = 0;
        } else if (index < 0) {
            nextIndex = totalBanners - 1;
        }
        setCurrentBanner(nextIndex);
    }, [slides.length]);

    useEffect(() => {
        if (slides.length > 1) {
            const timer = setInterval(() => {
                showBanner(currentBanner + 1);
            }, 7000);
            return () => clearInterval(timer);
        }
    }, [currentBanner, showBanner, slides.length]);

    if (slides.length === 0) {
        return (
            <section className="relative banner-slider-container w-full overflow-hidden flex items-center justify-center bg-gray-900 h-[70vh]">
                <div className="text-center">
                    <p className="text-xl text-gray-400 mb-4">O seu banner está vazio.</p>
                    <button
                        onClick={onOpenModal}
                        className="main-cta-btn text-white font-bold py-3 px-6 rounded-md"
                    >
                        <i className="fas fa-magic-wand-sparkles mr-2"></i>Comece a Criar
                    </button>
                </div>
            </section>
        );
    }

    return (
        <section id="banner-section" className="group relative banner-slider-container w-full overflow-hidden h-[70vh]">
            <button
                onClick={onOpenModal}
                className="absolute top-4 right-4 z-20 bg-black/50 text-white font-semibold py-2 px-4 rounded-md opacity-0 group-hover:opacity-100 transition-opacity"
            >
                <i className="fas fa-magic-wand-sparkles mr-2"></i>Personalizar Banner
            </button>
            <div
                id="banner-slider"
                className="banner-slider h-full"
                style={{ transform: `translateX(${-currentBanner * 100}%)`, transition: 'transform 0.5s ease-in-out', display: 'flex', width: `${slides.length * 100}%` }}
            >
                {slides.map((banner) => (
                    <div key={banner.id} className="banner-slide w-full relative flex-shrink-0">
                        {banner.type === 'video' ? (
                            <video src={banner.src} className="absolute inset-0 w-full h-full object-cover" autoPlay loop muted playsInline />
                        ) : (
                            <img src={banner.src} alt={banner.title} className="absolute inset-0 w-full h-full object-cover" />
                        )}
                        <div className="absolute inset-0 bg-black/60 flex flex-col items-center justify-center text-center p-4">
                            <h2 className="text-3xl md:text-5xl font-bold text-white">{banner.title}</h2>
                            <p className="text-lg text-gray-200 mt-4 max-w-2xl">{banner.text}</p>
                        </div>
                    </div>
                ))}
            </div>
            {slides.length > 1 && (
                <>
                    <button
                        id="prev-banner-btn"
                        onClick={() => showBanner(currentBanner - 1)}
                        className="absolute top-1/2 left-4 -translate-y-1/2 bg-black/30 text-white p-2 rounded-full hover:bg-black/50 z-10 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                        <i className="fas fa-chevron-left"></i>
                    </button>
                    <button
                        id="next-banner-btn"
                        onClick={() => showBanner(currentBanner + 1)}
                        className="absolute top-1/2 right-4 -translate-y-1/2 bg-black/30 text-white p-2 rounded-full hover:bg-black/50 z-10 opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                        <i className="fas fa-chevron-right"></i>
                    </button>
                </>
            )}
        </section>
    );
};

export default BannerSlider;