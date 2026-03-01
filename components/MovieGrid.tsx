
import React, { useState, useRef, useEffect } from 'react';
import type { Movie } from '../types.ts';
import MovieCard from './MovieCard.tsx';
import { useLanguage } from '../context/LanguageContext.tsx';

interface MovieGridProps {
  movies: Movie[];
  onSelectMovie: (movie: Movie) => void;
  title: string;
  speed: number;
}

const ChevronLeftIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5 8.25 12l7.5-7.5" />
    </svg>
);

const ChevronRightIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m8.25 4.5 7.5 7.5-7.5 7.5" />
    </svg>
);


const MovieGrid: React.FC<MovieGridProps> = ({ movies, onSelectMovie, title, speed }) => {
  const { t } = useLanguage();
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const autoScrollIntervalRef = useRef<number | null>(null);

  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);
  const [isInteracting, setIsInteracting] = useState(false);

  const checkScrollability = () => {
    const container = scrollContainerRef.current;
    if (container) {
        const { scrollLeft, scrollWidth, clientWidth } = container;
        setCanScrollLeft(scrollLeft > 1);
        setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 1);
    }
  };

  const handleArrowScroll = (direction: 'left' | 'right') => {
    const container = scrollContainerRef.current;
    if (container) {
      const scrollAmount = container.clientWidth * 0.9;
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      checkScrollability();
      container.addEventListener('scroll', checkScrollability);
      window.addEventListener('resize', checkScrollability);

      return () => {
        container.removeEventListener('scroll', checkScrollability);
        window.removeEventListener('resize', checkScrollability);
      };
    }
  }, [movies]);


  useEffect(() => {
    const startAutoScroll = () => {
        if (autoScrollIntervalRef.current) clearInterval(autoScrollIntervalRef.current);
        
        autoScrollIntervalRef.current = window.setInterval(() => {
            if (!scrollContainerRef.current) return;

            if (!canScrollRight) {
                 scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' });
            } else {
                handleArrowScroll('right');
            }
        }, (speed || 5) * 1000);
    };

    const stopAutoScroll = () => {
        if (autoScrollIntervalRef.current) {
            clearInterval(autoScrollIntervalRef.current);
            autoScrollIntervalRef.current = null;
        }
    };
    
    // Auto-scroll only if there are enough movies to scroll
    const container = scrollContainerRef.current;
    const canScroll = container ? container.scrollWidth > container.clientWidth : false;

    if (!isInteracting && canScroll) {
        startAutoScroll();
    } else {
        stopAutoScroll();
    }

    return () => stopAutoScroll();
  }, [isInteracting, speed, movies, canScrollRight, handleArrowScroll]);

  const renderContent = () => {
    if (movies.length === 0) {
      return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center py-10 px-4 bg-brand-surface rounded-lg">
            <p className="text-brand-text-dim">{t('noMovies')}</p>
          </div>
        </div>
      );
    }

    return (
      <div 
        className="relative group"
        onMouseEnter={() => setIsInteracting(true)}
        onMouseLeave={() => setIsInteracting(false)}
        onTouchStart={() => setIsInteracting(true)}
      >
        {canScrollLeft && (
            <button 
                onClick={() => handleArrowScroll('left')}
                className="absolute top-1/2 left-0 -translate-y-1/2 z-20 w-12 h-full bg-gradient-to-r from-brand-bg to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-start pl-1"
                aria-label="Scroll left"
            >
                <span className="bg-brand-surface/70 backdrop-blur-sm text-brand-text rounded-full p-2 shadow-lg">
                    <ChevronLeftIcon className="w-6 h-6" />
                </span>
            </button>
        )}
        <div 
          ref={scrollContainerRef}
          className="flex overflow-x-auto scroll-smooth scrollbar-hide space-x-4 md:space-x-6 px-4 sm:px-6 lg:px-8 py-2"
        >
          {movies.map((movie, index) => (
            <div key={movie.id} className="flex-shrink-0 w-40 sm:w-44 md:w-48" data-tour-id={index === 0 ? 'movie-card' : undefined}>
              <MovieCard movie={movie} onSelectMovie={onSelectMovie} />
            </div>
          ))}
        </div>
        {canScrollRight && (
             <button 
                onClick={() => handleArrowScroll('right')}
                className="absolute top-1/2 right-0 -translate-y-1/2 z-20 w-12 h-full bg-gradient-to-l from-brand-bg to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-end pr-1"
                aria-label="Scroll right"
            >
                 <span className="bg-brand-surface/70 backdrop-blur-sm text-brand-text rounded-full p-2 shadow-lg">
                    <ChevronRightIcon className="w-6 h-6" />
                </span>
            </button>
        )}
      </div>
    );
  };
  
  return (
    <div className="py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-brand-text mb-4">{title}</h2>
      </div>
      {renderContent()}
    </div>
  );
};

export default MovieGrid;
