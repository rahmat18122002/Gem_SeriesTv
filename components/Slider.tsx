import React, { useState, useEffect, useCallback } from 'react';
import type { Slide } from '../types.ts';
import { useLanguage } from '../context/LanguageContext.tsx';

interface SliderProps {
  slides: Slide[];
}

const ChevronLeftIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 B24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
    </svg>
);

const ChevronRightIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
    </svg>
);


const Slider: React.FC<SliderProps> = ({ slides }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const { t } = useLanguage();

    const nextSlide = useCallback(() => {
        setCurrentIndex(prevIndex => (prevIndex === slides.length - 1 ? 0 : prevIndex + 1));
    }, [slides.length]);

    const prevSlide = () => {
        setCurrentIndex(prevIndex => (prevIndex === 0 ? slides.length - 1 : prevIndex - 1));
    };

    useEffect(() => {
        if (slides.length <= 1) {
            return; // No need to auto-slide for single or no slides
        }
        
        const duration = (slides[currentIndex]?.duration || 5) * 1000;

        const timer = setTimeout(() => {
            nextSlide();
        }, duration);

        return () => clearTimeout(timer);
    }, [currentIndex, slides, nextSlide]);

    if (!slides || slides.length === 0) {
        return (
             <div className="w-full aspect-video bg-brand-surface flex items-center justify-center text-brand-text-dim">
                {t('noSlides')}
            </div>
        )
    }

    const currentSlide = slides[currentIndex];

    return (
        <div className="relative w-full aspect-video overflow-hidden">
            {slides.map((slide, index) => (
                <div
                    key={slide.id}
                    className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === currentIndex ? 'opacity-100' : 'opacity-0'}`}
                >
                    <img src={slide.imageUrl} alt={slide.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
                </div>
            ))}
            
            <div className="absolute bottom-0 left-0 right-0 p-4 md:p-8 lg:p-12 text-white z-10">
                <h2 className="text-2xl md:text-4xl lg:text-5xl font-bold drop-shadow-lg transition-all duration-500">{currentSlide.title}</h2>
                <p className="mt-2 text-sm md:text-lg max-w-2xl drop-shadow-md transition-all duration-500">{currentSlide.subtitle}</p>
                <div className="mt-4 flex space-x-4">
                    {currentSlide.buttonText && currentSlide.buttonUrl && (
                        <a href={currentSlide.buttonUrl} className="bg-brand-primary hover:bg-blue-500 text-white font-bold py-2 px-4 rounded transition-colors duration-300">
                           {currentSlide.buttonText}
                        </a>
                    )}
                     {currentSlide.buttonUrl && !currentSlide.buttonText && (
                        <a href={currentSlide.buttonUrl} className="bg-transparent border-2 border-white hover:bg-white hover:text-black text-white font-bold py-2 px-4 rounded transition-colors duration-300">
                           {t('watchTrailer')}
                        </a>
                    )}
                </div>
            </div>

            {slides.length > 1 && (
                 <>
                    <button onClick={prevSlide} className="absolute top-1/2 left-4 -translate-y-1/2 z-20 bg-black/30 hover:bg-black/60 p-2 rounded-full text-white transition-colors duration-300">
                        <ChevronLeftIcon className="h-6 w-6" />
                    </button>
                    <button onClick={nextSlide} className="absolute top-1/2 right-4 -translate-y-1/2 z-20 bg-black/30 hover:bg-black/60 p-2 rounded-full text-white transition-colors duration-300">
                        <ChevronRightIcon className="h-6 w-6" />
                    </button>
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex space-x-2">
                        {slides.map((_, index) => (
                            <button
                                key={index}
                                onClick={() => setCurrentIndex(index)}
                                className={`w-3 h-3 rounded-full transition-colors duration-300 ${index === currentIndex ? 'bg-brand-primary' : 'bg-brand-text/50 hover:bg-brand-text'}`}
                            ></button>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default Slider;