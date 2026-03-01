
import React from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';

// Icons for buttons
const TvIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M6 20.25h12m-7.5-3.75v3.75m-3.75-3.75v3.75m-3.75-3.75h15m-15 0v-3.75m0 3.75v-3.75m0 0h15m-15 0v-3.75m0 0h15m-15 0V6.75A2.25 2.25 0 0 1 5.25 4.5h13.5A2.25 2.25 0 0 1 21 6.75v3.75m-15 0v-3.75" />
  </svg>
);
const FilmIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
    <path strokeLinecap="round" strokeLinejoin="round" d="m15.75 10.5 4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9A2.25 2.25 0 0 0 13.5 5.25h-9a2.25 2.25 0 0 0-2.25 2.25v9A2.25 2.25 0 0 0 4.5 18.75Z" />
  </svg>
);


interface LiveSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (view: 'live-channels' | 'live-episode') => void;
}

const LiveSelectionModal: React.FC<LiveSelectionModalProps> = ({ isOpen, onClose, onNavigate }) => {
    const { t } = useLanguage();

    if (!isOpen) return null;

    const handleSelect = (view: 'live-channels' | 'live-episode') => {
        onNavigate(view);
        onClose();
    };

    return (
        <div 
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn"
            onClick={onClose}
            aria-modal="true"
            role="dialog"
        >
            <div 
                className="bg-brand-surface rounded-lg shadow-2xl p-6 w-full max-w-md m-4 transform transition-all duration-300"
                onClick={e => e.stopPropagation()}
            >
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-brand-text flex items-center gap-2">
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-500 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                        </span>
                        {t('liveSelectionTitle')}
                    </h2>
                    <button onClick={onClose} className="text-brand-text-dim hover:text-brand-text text-2xl">&times;</button>
                </div>
                
                <div className="space-y-4">
                    <button 
                        onClick={() => handleSelect('live-channels')}
                        className="w-full text-left p-4 bg-brand-bg rounded-lg flex items-center gap-4 transition-all hover:bg-brand-primary/20 hover:scale-105"
                    >
                        <TvIcon className="w-10 h-10 text-brand-primary flex-shrink-0" />
                        <div>
                            <h3 className="font-semibold text-brand-text text-lg">{t('liveTVChannels')}</h3>
                            <p className="text-sm text-brand-text-dim">{t('liveSelectionChannelsDesc')}</p>
                        </div>
                    </button>
                    <button 
                        onClick={() => handleSelect('live-episode')}
                        className="w-full text-left p-4 bg-brand-bg rounded-lg flex items-center gap-4 transition-all hover:bg-brand-primary/20 hover:scale-105"
                    >
                        <FilmIcon className="w-10 h-10 text-brand-primary flex-shrink-0" />
                        <div>
                            <h3 className="font-semibold text-brand-text text-lg">{t('liveEpisodeFilm')}</h3>
                            <p className="text-sm text-brand-text-dim">{t('liveSelectionEpisodeDesc')}</p>
                        </div>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default LiveSelectionModal;