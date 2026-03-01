
import React, { useState } from 'react';
import type { Movie, Episode } from '../types.ts';
import { useLanguage } from '../context/LanguageContext.tsx';
import { useApp } from '../context/AppContext.tsx';
import SubscriptionModal from '../components/SubscriptionModal.tsx';

// --- ICONS ---
const PlayCircleIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.91 11.672a.375.375 0 0 1 0 .656l-5.603 3.113a.375.375 0 0 1-.557-.328V8.887c0-.286.307-.466.557-.327l5.603 3.112Z" />
    </svg>
);

const ClockIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
    </svg>
);


// --- VIP LOCK SCREEN COMPONENT ---
const VipLockScreen: React.FC<{ movie: Movie; onSubscribe: () => void; }> = ({ movie, onSubscribe }) => {
    const { t } = useLanguage();
    const { subscription, userBalance, purchaseVipWithCoins, vipCostInCoins } = useApp();
    const [purchaseSuccess, setPurchaseSuccess] = useState(false);
    
    const canAfford = userBalance >= vipCostInCoins;

    const handleCoinPurchase = () => {
        if (purchaseVipWithCoins()) {
            setPurchaseSuccess(true);
        }
    }

    if(purchaseSuccess) {
        return (
            <div className="relative text-center py-10 px-4 bg-brand-surface rounded-lg animate-fadeIn">
                <div className="text-green-400 inline-block mb-4"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg></div>
                <h3 className="text-2xl font-bold text-brand-text">{t('vipUnlockedWithCoins')}</h3>
            </div>
        )
    }

    return (
        <div className="relative text-center py-10 px-4 bg-brand-surface rounded-lg overflow-hidden animate-fadeIn">
            <div 
                className="absolute inset-0 bg-cover bg-center opacity-20 blur-sm scale-110"
                style={{ backgroundImage: `url(${movie.posterUrl})` }}
            ></div>
            <div className="relative z-10">
                <div className={`inline-block ${subscription.status !== 'pending' ? 'text-yellow-400 animate-pulse-gold' : 'text-brand-primary'}`}>
                    {subscription.status === 'pending' 
                        ? <ClockIcon className="w-16 h-16" />
                        : <span className="text-6xl" role="img" aria-hidden="true">👑</span>
                    }
                </div>
                <h3 className="text-3xl font-bold text-brand-text mt-2">
                    {subscription.status === 'pending' ? t('pendingReviewTitle') : t('vipContent')}
                </h3>
                <p className="text-brand-text-dim my-4">
                    {subscription.status === 'pending' ? t('pendingReviewBody') : t('vipContentLocked')}
                </p>

                {subscription.status === 'none' && (
                     <div className="mt-4 flex flex-col sm:flex-row gap-3 justify-center">
                        <button 
                            onClick={onSubscribe}
                            className="bg-gradient-to-r from-yellow-500 to-amber-400 hover:from-yellow-400 hover:to-amber-300 text-black font-bold py-3 px-6 rounded-md transition-all duration-300 transform hover:scale-105"
                        >
                            {t('becomeVip')}
                        </button>
                        <button 
                            onClick={handleCoinPurchase}
                            disabled={!canAfford}
                            title={!canAfford ? t('insufficientCoins') : ''}
                            className="bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-bold py-3 px-6 rounded-md transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none disabled:from-gray-500 disabled:to-gray-600 flex items-center justify-center gap-2"
                        >
                           <span className="text-lg">💎</span>
                           <span>{t('unlockWithCoins', { count: vipCostInCoins.toLocaleString() })}</span>
                        </button>
                     </div>
                )}
            </div>
        </div>
    );
};


// --- MAIN PLAYLIST SCREEN ---
interface PlaylistScreenProps {
  movie: Movie;
  onSelectEpisode: (episode: Episode) => void;
  onBack: () => void;
}

const PlaylistScreen: React.FC<PlaylistScreenProps> = ({ movie, onSelectEpisode, onBack }) => {
  const { t } = useLanguage();
  const { subscription, createBotUrl } = useApp();
  const [isSubscriptionModalOpen, setSubscriptionModalOpen] = useState(false);

  const isLocked = movie.isVip && subscription.status !== 'active';

  const handleEpisodeClick = (episode: Episode) => {
    if (episode.telegramUrl) {
        window.open(episode.telegramUrl, '_blank');
    } else if (createBotUrl) {
      // Construct a deep link to the Telegram bot with movie and episode info
      // We use the 'start' parameter which is common for Telegram bots
      const botUsername = createBotUrl.split('/').pop();
      const startParam = `movie_${movie.id}_ep_${episode.episodeNumber}`;
      const telegramUrl = `https://t.me/${botUsername}?start=${startParam}`;
      window.open(telegramUrl, '_blank');
    } else {
      onSelectEpisode(episode);
    }
  };

  return (
    <>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <button 
            onClick={onBack}
            className="mb-6 flex items-center text-brand-text-dim hover:text-brand-primary transition-colors group"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5 mr-2 group-hover:-translate-x-1 transition-transform">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
            </svg>
            <span className="font-medium">{t('back')}</span>
          </button>

          <div className="flex flex-col md:flex-row gap-8">
            <div className="md:w-1/3 flex-shrink-0">
              <img src={movie.posterUrl} alt={movie.title} className="rounded-lg shadow-2xl w-full" />
            </div>
            <div className="md:w-2/3">
              <h1 className="text-4xl font-bold text-brand-text">{movie.title}</h1>
              <p className="text-brand-text-dim mt-2">{isLocked ? t('vipContentLocked') : t('selectEpisode')}</p>
              
              <div className="mt-6 border-t border-brand-border pt-6">
                {isLocked ? (
                    <VipLockScreen movie={movie} onSubscribe={() => setSubscriptionModalOpen(true)} />
                ) : (
                 <>
                    {movie.trailerUrl && (
                        <div className="mb-8">
                            <h2 className="text-2xl font-semibold text-brand-text mb-4">{t('trailer')}</h2>
                            <div className="aspect-video bg-black rounded-lg overflow-hidden shadow-2xl shadow-brand-primary/20">
                                <video
                                    key={movie.trailerUrl}
                                    src={movie.trailerUrl}
                                    className="w-full h-full"
                                    controls
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                />
                            </div>
                        </div>
                    )}

                    <h2 className="text-2xl font-semibold text-brand-text mb-4">{t('episodes')}</h2>
                    {movie.episodes.length > 0 ? (
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 max-h-[60vh] overflow-y-auto pr-2">
                        {movie.episodes.map(episode => (
                          <button 
                            key={episode.id} 
                            onClick={() => handleEpisodeClick(episode)}
                            className="flex flex-col items-center justify-center p-4 bg-brand-surface border border-brand-border rounded-xl cursor-pointer transition-all duration-300 hover:bg-brand-primary hover:text-white hover:scale-105 group shadow-lg"
                          >
                            <span className="text-lg font-bold text-center">{episode.title}</span>
                            {episode.description && (
                                <span className="text-xs text-brand-text-dim mt-1 group-hover:text-white/80 line-clamp-1">{episode.description}</span>
                            )}
                          </button>
                        ))}
                      </div>
                    ) : (
                        <div className="text-center py-10 px-4 bg-brand-surface rounded-lg">
                            <p className="text-brand-text-dim">{t('noEpisodesForMovie')}</p>
                        </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
        <SubscriptionModal
            isOpen={isSubscriptionModalOpen}
            onClose={() => setSubscriptionModalOpen(false)}
        />
    </>
  );
};

export default PlaylistScreen;