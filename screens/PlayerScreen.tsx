import React, { useRef, useState, useEffect, useMemo } from 'react';
import type { Episode } from '../types.ts';
import { useLanguage } from '../context/LanguageContext.tsx';
import { useApp } from '../context/AppContext.tsx';
import CensoredAdComponent from '../components/CensoredAdComponent.tsx';
import SubscriptionModal from '../components/SubscriptionModal.tsx';
import { toggleFullscreen as robustToggleFullscreen } from '../utils/fullscreen.ts';

interface PlayerScreenProps {
  episode: Episode;
  onBack: () => void;
}

const FullscreenEnterIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15m11.25-6-5.25 5.25m5.25-5.25v4.5m0-4.5h-4.5" />
    </svg>
);

const FullscreenExitIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 9V4.5M9 9H4.5M9 9 3.75 3.75M9 15v4.5M9 15H4.5M9 15l-5.25 5.25M15 9h4.5M15 9V4.5M15 9l5.25-5.25M15 15h4.5M15 15v4.5M15 15l5.25 5.25" />
    </svg>
);

const SettingsIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.325.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.43.992a6.759 6.759 0 010 1.25c.008.379.138.752.43.992l1.003.827c.424.35.534.955.26 1.431l-1.296 2.247a1.125 1.125 0 01-1.37.49l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.51 6.51 0 01-.22.127c-.331.183-.581.495-.644.87l-.213 1.281c-.09.543-.56.94-1.11.94h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.063-.374-.313-.686-.645-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.37-.49l-1.296-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.759 6.759 0 010-1.25c-.007-.379-.137-.752-.43-.992l-1.004-.827a1.125 1.125 0 01-.26-1.431l1.296-2.247a1.125 1.125 0 011.37-.49l1.217.456c.355.133.75.072 1.076-.124.072-.044.146-.087.22-.127.332-.183.582-.495.644-.87l.213-1.281z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

const VipQualityLock: React.FC<{ onSubscribe: () => void; onBack: () => void; }> = ({ onSubscribe, onBack }) => {
    const { t } = useLanguage();
    return (
        <div className="w-full min-h-[calc(100vh-4rem)] bg-black flex flex-col items-center justify-center relative p-4">
            <div className="relative text-center py-10 px-4 bg-brand-surface rounded-lg overflow-hidden animate-fadeIn max-w-lg w-full">
                <div className="absolute inset-0 bg-black/50"></div>
                <div className="relative z-10">
                    <div className="inline-block text-yellow-400 animate-pulse-gold">
                      <span className="text-6xl" role="img" aria-hidden="true">👑</span>
                    </div>
                    <h3 className="text-3xl font-bold text-brand-text mt-2">{t('vipQualityAccess')}</h3>
                    <p className="text-brand-text-dim my-4">{t('vipQualityMessage')}</p>
                    <div className="mt-4 flex flex-col sm:flex-row gap-3 justify-center">
                      <button onClick={onSubscribe} className="bg-gradient-to-r from-yellow-500 to-amber-400 hover:from-yellow-400 hover:to-amber-300 text-black font-bold py-3 px-6 rounded-md transition-all duration-300 transform hover:scale-105">
                        {t('becomeVip')}
                      </button>
                    </div>
                    <button onClick={onBack} className="mt-6 text-sm text-brand-text-dim hover:text-brand-text">
                        {t('backToPlaylist')}
                    </button>
                </div>
            </div>
        </div>
    );
};

const PlayerScreen: React.FC<PlayerScreenProps> = ({ episode, onBack }) => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const playerWrapperRef = useRef<HTMLDivElement>(null);
    const qualityMenuRef = useRef<HTMLDivElement>(null);
    const timeRef = useRef(0);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [showQualityMenu, setShowQualityMenu] = useState(false);
    const { t } = useLanguage();
    const { subscription } = useApp();
    const isVip = subscription.status === 'active';
    const [isSubscriptionModalOpen, setSubscriptionModalOpen] = useState(false);

    const availableVideoUrls = useMemo(() => {
        if (isVip) {
            return episode.videoUrls;
        }
        return episode.videoUrls.filter(v => {
            const qualityNum = parseInt(v.quality);
            return isNaN(qualityNum) || qualityNum < 720;
        });
    }, [episode.videoUrls, isVip]);

    const [currentUrl, setCurrentUrl] = useState(availableVideoUrls[0]?.url || '');
    const allQualitiesAreVip = !isVip && availableVideoUrls.length === 0 && episode.videoUrls.length > 0;

    useEffect(() => {
        setCurrentUrl(availableVideoUrls[0]?.url || '');
    }, [availableVideoUrls]);

    useEffect(() => {
        const handleFullscreenChange = () => {
            const isFs = !!(document.fullscreenElement || (document as any).webkitFullscreenElement || (document as any).mozFullScreenElement || (document as any).msFullscreenElement);
            setIsFullscreen(isFs);
        };
        
        document.addEventListener('fullscreenchange', handleFullscreenChange);
        document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
        document.addEventListener('mozfullscreenchange', handleFullscreenChange);
        document.addEventListener('MSFullscreenChange', handleFullscreenChange);
        
        return () => {
            document.removeEventListener('fullscreenchange', handleFullscreenChange);
            document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
            document.removeEventListener('mozfullscreenchange', handleFullscreenChange);
            document.removeEventListener('MSFullscreenChange', handleFullscreenChange);
        };
    }, []);

    useEffect(() => {
        const video = videoRef.current;
        if (video) {
            const restoreTime = () => {
                video.currentTime = timeRef.current;
                video.play().catch(e => console.error("Autoplay was prevented.", e));
            };
            video.addEventListener('loadedmetadata', restoreTime);
            return () => video.removeEventListener('loadedmetadata', restoreTime);
        }
    }, [currentUrl]);
    
    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (qualityMenuRef.current && !qualityMenuRef.current.contains(event.target as Node)) {
                setShowQualityMenu(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [qualityMenuRef]);

    const handleToggleFullscreen = () => {
        robustToggleFullscreen(playerWrapperRef, videoRef);
    };

    const handleQualityChange = (newUrl: string) => {
        if (videoRef.current) {
            timeRef.current = videoRef.current.currentTime;
        }
        setCurrentUrl(newUrl);
        setShowQualityMenu(false);
    };

    if (allQualitiesAreVip) {
        return (
            <>
                <VipQualityLock onSubscribe={() => setSubscriptionModalOpen(true)} onBack={onBack} />
                <SubscriptionModal isOpen={isSubscriptionModalOpen} onClose={() => setSubscriptionModalOpen(false)} />
            </>
        );
    }

    return (
        <div className="w-full min-h-[calc(100vh-4rem)] bg-black flex flex-col items-center justify-center relative p-4">
            <div className="w-full max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-4">
                    <div>
                        <h1 className="text-2xl font-bold text-white">{episode.title}</h1>
                        <p className="text-brand-text-dim">S{episode.season} E{episode.episodeNumber}</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className="relative">
                            <button onClick={() => setShowQualityMenu(!showQualityMenu)} className="p-2 bg-brand-surface/80 hover:bg-brand-primary/80 text-brand-text hover:text-white rounded-lg transition-colors" aria-label={t('qualitySettings')}>
                                <SettingsIcon />
                            </button>
                            {showQualityMenu && availableVideoUrls.length > 1 && (
                                <div ref={qualityMenuRef} className="absolute bottom-full right-0 mb-2 w-32 bg-brand-surface rounded-md shadow-lg py-1 z-50 border border-brand-border animate-fadeIn">
                                    {availableVideoUrls.map(video => (
                                        <button
                                            key={video.quality}
                                            onClick={() => handleQualityChange(video.url)}
                                            className={`block w-full text-left px-4 py-2 text-sm hover:bg-brand-primary/20 ${currentUrl === video.url ? 'font-bold text-brand-primary' : 'text-brand-text'}`}
                                        >
                                            {video.quality}
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>
                         <button onClick={handleToggleFullscreen} className="p-2 bg-brand-surface/80 hover:bg-brand-primary/80 text-brand-text hover:text-white rounded-lg transition-colors" aria-label={t(isFullscreen ? 'exitFullscreen' : 'enterFullscreen')}>
                           {isFullscreen ? <FullscreenExitIcon /> : <FullscreenEnterIcon />}
                        </button>
                        <button onClick={onBack} className="px-4 py-2 bg-brand-surface hover:bg-brand-primary text-brand-text hover:text-white rounded-lg transition-colors">
                            {t('backToPlaylist')}
                        </button>
                    </div>
                </div>
                 <div ref={playerWrapperRef} className="player-fullscreen-container w-full aspect-video bg-black rounded-lg overflow-hidden shadow-2xl shadow-brand-primary/30">
                    <video
                        ref={videoRef}
                        key={currentUrl}
                        className="w-full h-full"
                        controls
                        autoPlay
                        preload="auto"
                        src={currentUrl}
                    >
                        Your browser does not support the video tag.
                    </video>
                </div>
                {!isFullscreen && <CensoredAdComponent />}
            </div>
        </div>
    );
};

export default PlayerScreen;