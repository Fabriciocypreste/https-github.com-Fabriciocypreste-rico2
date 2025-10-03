import React, { useState, useEffect, useCallback } from 'react';
// FIX: Changed import to a relative path.
import { Testimonial } from '../types';

interface TestimonialSliderProps {
    testimonials: Testimonial[];
}

const TestimonialSlider: React.FC<TestimonialSliderProps> = ({ testimonials }) => {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = useCallback(() => {
        if (testimonials.length === 0) return;
        setCurrentIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
    }, [testimonials.length]);

    const prevSlide = () => {
        if (testimonials.length === 0) return;
        setCurrentIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
    };
    
    useEffect(() => {
        const timer = setInterval(nextSlide, 5000);
        return () => clearInterval(timer);
    }, [nextSlide]);
    
    if (testimonials.length === 0) {
        return null;
    }

    return (
        <section className="overflow-hidden relative">
            <i className="fas fa-quote-left absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[12rem] text-gray-500/5 dark:text-white/5 transform -rotate-12 pointer-events-none z-0"></i>
            <div className="container mx-auto px-6 text-center relative z-10">
                <p className="font-semibold text-purple-600 dark:text-purple-400">Depoimentos</p>
                <h2 className="text-4xl font-bold text-[var(--text-headings)] mt-2">Amado por Profissionais em Todo o Mundo</h2>

                <div className="relative max-w-4xl mx-auto mt-12 h-[26rem] md:h-80">
                    <div className="relative overflow-hidden w-full h-full">
                        {testimonials.map((testimonial, index) => (
                            <div
                                key={testimonial.id || index}
                                className={`absolute w-full h-full transition-opacity duration-700 ease-in-out ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}
                            >
                                <div
                                    className="p-8 rounded-xl shadow-2xl bg-gradient-to-br from-slate-900 to-indigo-950 text-white flex flex-col items-center justify-center text-center h-full border border-slate-700"
                                >
                                    <img src={testimonial.avatar} alt={testimonial.author} className="w-20 h-20 rounded-full shadow-lg border-4 border-slate-600 mb-4" />
                                    <blockquote className="text-lg font-medium italic leading-relaxed flex-grow text-white/95">
                                        "{testimonial.quote}"
                                    </blockquote>
                                    <div className="mt-6">
                                        <p className="font-bold text-lg text-white">{testimonial.author}</p>
                                        <p className="text-white/80">{testimonial.title}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <button onClick={prevSlide} className="absolute top-1/2 -left-4 md:-left-12 transform -translate-y-1/2 bg-white/10 dark:bg-purple-900/40 backdrop-blur-sm rounded-full p-2 w-10 h-10 flex items-center justify-center shadow-md hover:bg-white/20 dark:hover:bg-purple-900/60 z-10">
                        <i className="fas fa-chevron-left text-gray-800 dark:text-white"></i>
                    </button>
                    <button onClick={nextSlide} className="absolute top-1/2 -right-4 md:-right-12 transform -translate-y-1/2 bg-white/10 dark:bg-purple-900/40 backdrop-blur-sm rounded-full p-2 w-10 h-10 flex items-center justify-center shadow-md hover:bg-white/20 dark:hover:bg-purple-900/60 z-10">
                        <i className="fas fa-chevron-right text-gray-800 dark:text-white"></i>
                    </button>

                    <div className="absolute -bottom-10 left-1/2 transform -translate-x-1/2 flex space-x-2">
                        {testimonials.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`w-3 h-3 rounded-full transition-colors ${index === currentIndex ? 'bg-purple-500' : 'bg-gray-300 dark:bg-purple-900/50 hover:bg-gray-400 dark:hover:bg-purple-900'}`}
                                aria-label={`Go to slide ${index + 1}`}
                            ></button>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default React.memo(TestimonialSlider);