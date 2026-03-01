import React from 'react';
import type { Movie } from '../types.ts';
import { useLanguage } from '../context/LanguageContext.tsx';
import { useApp } from '../context/AppContext.tsx';
import { useSettings } from '../context/SettingsContext.tsx';

interface MovieCardProps {
  movie: Movie;
  onSelectMovie: (movie: Movie) => void;
}

const PlayIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M4.5 5.653c0-1.426 1.529-2.33 2.779-1.643l11.54 6.647c1.295.742 1.295 2.545 0 3.286L7.279 20.99c-1.25.717-2.779-.217-2.779-1.643V5.653Z" clipRule="evenodd" />
    </svg>
);

const HeartIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
    </svg>
);

const SolidHeartIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M11.645 20.91a.75.75 0 0 1-1.29 0C8.632 19.512 3.32 16.03 3.32 10.55c0-4.116 3.1-7.44 7.18-7.44a6.76 6.76 0 0 1 4.5 1.948 6.759 6.759 0 0 1 4.5-1.948c4.08 0 7.18 3.324 7.18 7.44 0 5.48-5.312 8.962-7.035 10.36Z" />
    </svg>
);

const ShareIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
    </svg>
);

const FilmIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 20.25h12m-7.5-3.75v3.75m-3.75-3.75v3.75m-3.75-3.75h15m-15 0v-3.75m0 3.75v-3.75m0 0h15m-15 0v-3.75m0 0h15m-15 0V6a2.25 2.25 0 0 1 2.25-2.25h10.5A2.25 2.25 0 0 1 18 6v3.75m-15 0v-3.75" />
    </svg>
);

const EyeIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />
    </svg>
);

const formatViews = (views: number): string => {
    if (views >= 1000000) return `${(views / 1000000).toFixed(1)}M`;
    if (views >= 1000) return `${(views / 1000).toFixed(1)}k`;
    return views.toString();
};

const MovieCard: React.FC<MovieCardProps> = ({ movie, onSelectMovie }) => {
  const { t } = useLanguage();
  const { favoriteMovieIds, toggleFavoriteMovie, showQualityBadge, showEpisodeCount, showViewCount, showLikeButton, showShareButton } = useApp();
  const { appNamePart1, appNamePart2 } = useSettings();
  const isLiked = favoriteMovieIds.includes(movie.id);

  const handleLikeClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavoriteMovie(movie.id);
  };

  const handleShareClick = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const appName = `${appNamePart1} ${appNamePart2}`;
    
    const shareData: { title: string, text: string, url?: string } = {
      title: movie.title,
      text: t('shareMovieText', { movieTitle: movie.title, appName }),
    };

    const canonicalUrl = window.location.origin && window.location.origin !== 'null' 
      ? window.location.origin 
      : window.location.href;
      
    if (canonicalUrl && canonicalUrl.startsWith('http')) {
      shareData.url = canonicalUrl;
    }

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          console.log('User cancelled the share dialog.');
        } else {
          console.error('Share failed:', err);
        }
      }
    } else {
      try {
        const textToCopy = shareData.url 
          ? `${shareData.text}\n${shareData.url}` 
          : shareData.text;
        await navigator.clipboard.writeText(textToCopy);
        alert(t('shareSuccess'));
      } catch (err) {
        alert(t('shareError'));
        console.error('Failed to copy to clipboard:', err);
      }
    }
  };


  return (
    <div 
      className="group cursor-pointer"
      onClick={() => onSelectMovie(movie)}
      aria-label={movie.title}
    >
      <div className="relative aspect-[2/3] transform transition-transform duration-300 group-hover:scale-105">
        
        <div 
          className="absolute inset-0 bg-cover bg-center rounded-xl opacity-50"
          style={{ 
            backgroundImage: `url(${movie.posterUrl})`,
            transform: 'translateY(-12px) scale(0.92)',
            zIndex: 1,
          }}
        ></div>
        
        <div 
          className="absolute inset-0 bg-cover bg-center rounded-xl opacity-75"
          style={{ 
            backgroundImage: `url(${movie.posterUrl})`,
            transform: 'translateY(-6px) scale(0.96)',
            zIndex: 2,
          }}
        ></div>
        
        <div 
          className="relative w-full h-full bg-cover bg-center rounded-xl" 
          style={{ 
            backgroundImage: `url(${movie.posterUrl})`,
            zIndex: 3,
          }}
        >
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center rounded-xl">
            <PlayIcon className="w-16 h-16 text-white/80" />
          </div>
          {movie.isVip && (
             <div 
                className="absolute top-2 right-2 bg-gradient-to-br from-yellow-400 to-amber-500 text-white rounded-md shadow-lg z-10 flex items-center gap-1.5 px-2.5 py-1"
                title={t('vipAccess')}
            >
                <span className="animate-pulse-gold text-base" role="img" aria-hidden="true">👑</span>
                <span className="text-xs font-bold uppercase tracking-wider">VIP</span>
            </div>
          )}
           {showQualityBadge && movie.maxQuality && (
             <div 
                className={`absolute top-2 left-2 rounded-md shadow-lg z-10 px-2 py-0.5 text-xs font-bold uppercase tracking-wider
                ${movie.maxQuality === '4K' ? 'bg-gradient-to-br from-amber-400 to-yellow-500 text-black' : 'bg-gradient-to-br from-cyan-400 to-blue-500 text-white'}`}
             >
                {movie.maxQuality}
            </div>
          )}
        </div>

      </div>
      <div className="mt-4 px-1">
        <h3 className="text-brand-text text-sm font-semibold truncate">{movie.title}</h3>
        
        {(showEpisodeCount || showViewCount) && (
            <div className="mt-2 flex items-center justify-between text-xs text-brand-text-dim">
                {showEpisodeCount ? (
                    <div className="flex items-center gap-1.5" title={`${movie.episodes.length} ${t('episodes')}`}>
                        <FilmIcon className="w-4 h-4"/>
                        <span>{movie.episodes.length} {t('episodesShort')}</span>
                    </div>
                ) : <span />}
                {showViewCount && (
                    <div className="flex items-center gap-1.5" title={`${movie.views?.toLocaleString()} ${t('views')}`}>
                        <span className="animate-blink">👀</span>
                        <span>{movie.views ? formatViews(movie.views) : '0'}</span>
                    </div>
                )}
            </div>
        )}

        {(showLikeButton || showShareButton) && (
          <div className="mt-2 flex items-center justify-between">
              {showLikeButton ? (
                  <button 
                      onClick={handleLikeClick} 
                      className="text-brand-text-dim hover:text-red-500 transition-colors"
                      aria-label={isLiked ? t('unlikeButtonAria') : t('likeButtonAria')}
                  >
                      {isLiked ? <SolidHeartIcon className="w-5 h-5 text-red-500" /> : <HeartIcon className="w-5 h-5" />}
                  </button>
              ) : <span />}
              {showShareButton ? (
                  <button 
                      onClick={handleShareClick} 
                      className="text-brand-text-dim hover:text-brand-primary transition-colors"
                      aria-label={t('shareButtonAria')}
                  >
                      <ShareIcon className="w-5 h-5" />
                  </button>
              ) : <span />}
          </div>
        )}
      </div>
    </div>
  );
};

export default MovieCard;