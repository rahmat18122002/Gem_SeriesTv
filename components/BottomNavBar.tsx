
import React from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';
import { useTheme } from '../context/ThemeContext.tsx';
import { useSettings } from '../context/SettingsContext.tsx';
import { useApp } from '../context/AppContext.tsx';

// Icons
const LanguageIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 21l5.25-11.25L21 21m-9-3h7.5M3 5.621a48.474 48.474 0 016-.371m0 0c1.12 0 2.233.038 3.334.114M9 5.25V3m3.334 2.364C13.18 7.061 14.1 7.5 15 7.5h6M9 15V9.75M15 9.75c0-4.418-3.582-8-8-8s-8 3.582-8 8 3.582 8 8 8c1.398 0 2.742-.36 3.99-1.008A8.903 8.903 0 0115 9.75z" />
    </svg>
);

const SunIcon: React.FC<{ className?: string }> = ({ className = "h-5 w-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m6.364.386-1.591 1.591M21 12h-2.25m-.386 6.364-1.591-1.591M12 18.75V21m-6.364-.386 1.591-1.591M3 12h2.25m.386-6.364 1.591 1.591" />
    </svg>
);

const MoonIcon: React.FC<{ className?: string }> = ({ className = "h-5 w-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.752 15.002A9.72 9.72 0 0 1 18 15.75c-5.385 0-9.75-4.365-9.75-9.75 0-1.33.266-2.597.748-3.752A9.753 9.753 0 0 0 3 11.25c0 5.385 4.365 9.75 9.75 9.75 2.138 0 4.123-.693 5.752-1.848Z" />
    </svg>
);

const PlusIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
    </svg>
);

const ShareIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 1 0 0 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186 9.566-5.314m-9.566 7.5 9.566 5.314m0 0a2.25 2.25 0 1 0 3.935 2.186 2.25 2.25 0 0 0-3.935-2.186Zm0-12.814a2.25 2.25 0 1 0 3.933-2.185 2.25 2.25 0 0 0-3.933 2.185Z" />
    </svg>
);

interface BottomNavBarProps {
  onShowLanguage: () => void;
  onShowLive: () => void;
}

const BottomNavBar: React.FC<BottomNavBarProps> = ({ onShowLanguage, onShowLive }) => {
    const { language, t } = useLanguage();
    const { theme, toggleTheme } = useTheme();
    const { appNamePart1, appNamePart2 } = useSettings();
    const { showCreateBotButton, createBotUrl } = useApp();

    const handleShare = async () => {
        const appName = `${appNamePart1} ${appNamePart2}`;
        const shareData = {
            title: appName,
            text: t('shareText', { appName }),
            url: window.location.href,
        };

        try {
            if (navigator.share) {
                await navigator.share(shareData);
            } else {
                await navigator.clipboard.writeText(shareData.url);
                alert(t('shareSuccess'));
            }
        } catch (err) {
            console.error('Share failed:', err);
        }
    };
    
    const handleCreateBotClick = () => {
        if (createBotUrl) {
            window.open(createBotUrl, '_blank', 'noopener,noreferrer');
        }
    };

    const isRussian = language === 'ru';

    return (
        <div className="fixed bottom-0 left-0 right-0 z-40 bg-brand-surface/90 backdrop-blur-sm border-t border-brand-border">
            <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 h-16 flex items-center justify-around">

                <button onClick={onShowLanguage} className="flex flex-col items-center justify-center w-1/5 text-brand-text-dim hover:text-brand-primary transition-colors text-center" aria-label={t('language')}>
                    <LanguageIcon className="w-6 h-6" />
                    <span className="text-xs mt-1 truncate">{t('language')}</span>
                </button>
                
                {showCreateBotButton && createBotUrl && (
                    <button data-tour-id="create-bot-button" onClick={handleCreateBotClick} className="flex flex-col items-center justify-center w-1/5 text-brand-text-dim hover:text-brand-primary transition-colors text-center" aria-label={t('createBot')}>
                        <PlusIcon className="w-6 h-6" />
                        <span className={`text-xs mt-1 ${isRussian ? 'leading-tight' : 'truncate'}`}>{t('createBot')}</span>
                    </button>
                )}
                
                <button data-tour-id="live-button" onClick={onShowLive} className="flex flex-col items-center justify-center w-1/5 text-red-500 hover:text-red-400 transition-colors font-semibold text-center" aria-label={t('live')}>
                    <div className="relative w-7 h-7 flex items-center justify-center">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                        <span className="relative text-lg font-bold">Live</span>
                    </div>
                    <span className="text-xs mt-0.5">{t('live')}</span>
                </button>

                <button data-tour-id="share-button" onClick={handleShare} className="flex flex-col items-center justify-center w-1/5 text-brand-text-dim hover:text-brand-primary transition-colors text-center" aria-label={t('share')}>
                    <ShareIcon className="w-6 h-6" />
                    <span className="text-xs mt-1 truncate">{t('share')}</span>
                </button>
                
                <button onClick={toggleTheme} className="flex flex-col items-center justify-center w-1/5 text-brand-text-dim hover:text-brand-primary transition-colors text-center" aria-label={t('theme')}>
                    {theme === 'light' ? <MoonIcon className="w-6 h-6" /> : <SunIcon className="w-6 h-6" />}
                    <span className="text-xs mt-1 truncate">{t('theme')}</span>
                </button>

            </div>
        </div>
    );
};

export default BottomNavBar;
