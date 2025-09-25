import React, { useState, useEffect } from 'react';

const slogans = [
    "Publixy: uma agência inteira na sua mão.",
    "Economize tempo e dinheiro, entregue mais com a Publixy.",
    "Todo o poder de uma equipe criativa, sem os custos de uma agência.",
    "Deixe a Publixy fazer em minutos o que levaria dias.",
    "Sua marca crescendo, seus custos caindo.",
    "Publixy: mais resultados, menos complicação."
];

const HeroSection: React.FC = () => {
    const [currentSloganIndex, setCurrentSloganIndex] = useState(0);
    const [isFading, setIsFading] = useState(false);

    useEffect(() => {
        const intervalId = setInterval(() => {
            setIsFading(true); // Start fading out
            setTimeout(() => {
                setCurrentSloganIndex((prevIndex) => (prevIndex + 1) % slogans.length);
                setIsFading(false); // Start fading in
            }, 500); // Duration of the fade-out transition
        }, 4000); // Time each slogan is displayed + transition time

        return () => clearInterval(intervalId);
    }, []);

    const videoSrc = "https://www.youtube.com/embed/P68V3iH4TeE?autoplay=1&controls=0&mute=1&loop=1&playlist=P68V3iH4TeE&showinfo=0&rel=0&enablejsapi=1&disablekb=1&modestbranding=1&iv_load_policy=3";

    return (
        <section className="relative bg-[#0D0924] w-full overflow-hidden h-screen flex items-center justify-center text-center">
            {/* Animated Blobs Background */}
            <div className="absolute inset-0 z-0 opacity-40">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500 rounded-full mix-blend-screen filter blur-3xl animate-blob"></div>
                <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-pink-500 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-2000"></div>
                <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-blue-500 rounded-full mix-blend-screen filter blur-3xl animate-blob animation-delay-4000"></div>
            </div>

            {/* YouTube Video Overlay */}
            <div className="absolute top-0 left-0 w-full h-full z-10 opacity-30 mix-blend-screen overflow-hidden">
                <iframe
                    className="absolute top-1/2 left-1/2 min-w-full min-h-full w-auto h-auto transform -translate-x-1/2 -translate-y-1/2 scale-[1.5] pointer-events-none"
                    src={videoSrc}
                    frameBorder="0"
                    allow="autoplay; encrypted-media"
                    allowFullScreen
                    title="Background Video"
                ></iframe>
            </div>

            {/* Darkening Overlay */}
            <div className="absolute inset-0 bg-black/30 z-20"></div>
            
            <div className="relative z-30 p-4 max-w-4xl text-white">
                <div className="min-h-[150px] sm:min-h-[200px] flex items-center justify-center">
                    <h1 
                        className={`text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight transition-opacity duration-500 ease-in-out ${isFading ? 'opacity-0' : 'opacity-100'}`}
                    >
                       {slogans[currentSloganIndex]}
                    </h1>
                </div>
                <p className="mt-6 text-lg md:text-xl font-medium text-gray-200">
                    Gere anúncios, vídeos, landing pages e artes sociais com o poder da inteligência artificial.
                </p>
                <a 
                    href="#tools" 
                    className="mt-10 inline-block btn-primary text-lg font-bold py-4 px-10"
                >
                    Comece a Criar Gratuitamente
                </a>
            </div>
        </section>
    );
};

export default HeroSection;