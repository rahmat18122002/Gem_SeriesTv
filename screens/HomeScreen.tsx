

import React from 'react';
import type { Movie, Slide } from '../types.ts';
import Slider from '../components/Slider.tsx';
import MovieGrid from '../components/MovieGrid.tsx';
import { NEWLY_ADDED_KEY } from '../data/mockData.ts';
import { useLanguage } from '../context/LanguageContext.tsx';
import { useApp } from '../context/AppContext.tsx';

interface HomeScreenProps {
    slides: Slide[];
    movies: Movie[];
    onSelectMovie: (movie: Movie) => void;
}

const HomeScreen: React.FC<HomeScreenProps> = ({ slides, movies, onSelectMovie }) => {
    const { t } = useLanguage();
    const { carouselSpeeds, categories } = useApp();
    
    const twentyFourHoursAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);

    const recentlyAddedMovies = movies.filter(movie => {
        const movieIsNew = new Date(movie.createdAt) > twentyFourHoursAgo;
        const newEpisodeExists = movie.episodes.some(ep => new Date(ep.createdAt) > twentyFourHoursAgo);
        return movieIsNew || newEpisodeExists;
    }).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

    return (
        <div>
            <div>
                <Slider slides={slides} />
            </div>
            
            {recentlyAddedMovies.length > 0 && (
                 <MovieGrid
                    title={t('newlyAdded')}
                    movies={recentlyAddedMovies}
                    onSelectMovie={onSelectMovie}
                    speed={carouselSpeeds[NEWLY_ADDED_KEY] || 5}
                />
            )}

            {categories.map(category => {
                const moviesInCategory = movies.filter(movie => movie.category === category);
                if (moviesInCategory.length === 0) {
                    return null; // Don't render empty categories
                }
                return (
                    <MovieGrid
                        key={category}
                        title={category}
                        movies={moviesInCategory}
                        onSelectMovie={onSelectMovie}
                        speed={carouselSpeeds[category] || 5}
                    />
                );
            })}
        </div>
    );
};

export default HomeScreen;