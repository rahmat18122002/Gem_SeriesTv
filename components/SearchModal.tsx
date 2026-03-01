
import React, { useState, useEffect, useMemo } from 'react';
import type { Movie } from '../types.ts';
import { useLanguage } from '../context/LanguageContext.tsx';

// Icons
const SearchIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
    </svg>
);
const CloseIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
);

interface SearchModalProps {
    isOpen: boolean;
    onClose: () => void;
    movies: Movie[];
    onSelectMovie: (movie: Movie) => void;
}

const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose, movies, onSelectMovie }) => {
    const { t } = useLanguage();
    const [query, setQuery] = useState('');

    useEffect(() => {
        if (isOpen) {
            setQuery(''); // Reset query when modal opens
        }
    }, [isOpen]);
    
    const filteredMovies = useMemo(() => {
        if (!query) {
            return [];
        }
        const lowerCaseQuery = query.toLowerCase();
        return movies.filter(movie => movie.title.toLowerCase().includes(lowerCaseQuery));
    }, [query, movies]);

    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 animate-fadeIn"
            onClick={onClose}
            role="dialog"
            aria-modal="true"
        >
            <div 
                className="bg-brand-surface w-full h-full flex flex-col"
                onClick={e => e.stopPropagation()}
            >
                {/* Header */}
                <div className="flex-shrink-0 p-4 border-b border-brand-border flex items-center gap-4">
                    <div className="relative flex-grow">
                        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-brand-text-dim" />
                        <input
                            type="text"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder={t('searchPlaceholder')}
                            className="w-full bg-brand-bg border border-brand-border rounded-full py-2 px-3 pl-10 text-brand-text focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition"
                            autoFocus
                        />
                    </div>
                    <button onClick={onClose} className="text-brand-text-dim hover:text-brand-text">
                        <CloseIcon />
                    </button>
                </div>

                {/* Content */}
                <div className="flex-grow overflow-y-auto p-4">
                    {query && filteredMovies.length === 0 && (
                        <div className="text-center py-10 text-brand-text-dim">
                            <p>{t('noResultsFound')}</p>
                        </div>
                    )}
                    
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
                        {filteredMovies.map(movie => (
                            <div 
                                key={movie.id} 
                                className="group cursor-pointer"
                                onClick={() => onSelectMovie(movie)}
                            >
                                <div className="aspect-[2/3] bg-brand-bg rounded-lg overflow-hidden transform transition-transform duration-300 group-hover:scale-105">
                                    <img src={movie.posterUrl} alt={movie.title} className="w-full h-full object-cover" />
                                </div>
                                <h3 className="text-sm font-semibold text-brand-text mt-2 truncate">{movie.title}</h3>
                                <p className="text-xs text-brand-text-dim">{movie.category}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SearchModal;
