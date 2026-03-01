
import React from 'react';
import { useApp } from '../context/AppContext.tsx';
import { useLanguage } from '../context/LanguageContext.tsx';
import MovieCard from '../components/MovieCard.tsx';
import type { Movie } from '../types.ts';

interface FavoritesScreenProps {
  onSelectMovie: (movie: Movie) => void;
}

const FavoritesScreen: React.FC<FavoritesScreenProps> = ({ onSelectMovie }) => {
    const { t } = useLanguage();
    const { movies, favoriteMovieIds } = useApp();

    const favoriteMovies = movies.filter(movie => favoriteMovieIds.includes(movie.id));

    return (
        <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
            <h1 className="text-3xl font-bold mb-6 text-brand-text">{t('myFavorites')}</h1>
            
            {favoriteMovies.length > 0 ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-x-4 gap-y-8">
                    {favoriteMovies.map(movie => (
                        <MovieCard key={movie.id} movie={movie} onSelectMovie={onSelectMovie} />
                    ))}
                </div>
            ) : (
                <div className="text-center py-20 px-4 bg-brand-surface rounded-lg">
                    <p className="text-lg text-brand-text-dim">{t('noFavorites')}</p>
                </div>
            )}
        </div>
    );
};

export default FavoritesScreen;
