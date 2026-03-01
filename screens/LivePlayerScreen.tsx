import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext.tsx';
import { useLanguage } from '../context/LanguageContext.tsx';
import CensoredAdComponent from '../components/CensoredAdComponent.tsx';
import SubscriptionModal from '../components/SubscriptionModal.tsx';
import { toggleFullscreen as robustToggleFullscreen } from '../utils/fullscreen.ts';
import type { TVChannel, LiveStreamInfo, VideoQuality } from '../types.ts';

interface LivePlayerScreenProps {
  onBack: () => void;
  mode: 'channels' | 'episode';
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


const Countdown: React.FC<{ targetDate: string }> = ({ targetDate }) => {
    const { t } = useLanguage();
    const calculateTimeLeft = () => {
        const difference = +new Date(targetDate) - +new Date();
        let timeLeft: { [key: string]: number } = {};

        if (difference > 0) {
            timeLeft = {
                days: Math.floor(difference / (1000 * 60 * 60 * 24)),
                hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
                minutes: Math.floor((difference / 1000 / 60) % 60),
                seconds: Math.floor((difference / 1000) % 60)
            };
        }
        return timeLeft;
    };

    const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

    useEffect(() => {
        const timer = setTimeout(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);
        return () => clearTimeout(timer);
    });

    const timerComponents: string[] = [];
    Object.keys(timeLeft).forEach(interval => {
        if (!timeLeft[interval] && interval !== 'seconds' && timerComponents.length === 0 && interval !== 'days') {
            return;
        }
        timerComponents.push(
            `${timeLeft[interval]}${t(interval)}`
        );
    });
    
    if(timerComponents.length === 0) return null;

    return <span className="text-xl md:text-2xl font-mono tracking-widest">{timerComponents.join(' ')}</span>;
}

const ScheduledStreamCard: React.FC<{ liveStreamInfo: LiveStreamInfo | null, onPlay: () => void }> = ({ liveStreamInfo, onPlay }) => {
    const { t } = useLanguage();
    const [isLive, setIsLive] = useState(false);
    
    useEffect(() => {
        if (!liveStreamInfo) {
            setIsLive(false);
            return;
        }

        const checkStatus = () => {
            const now = new Date();
            const scheduled = new Date(liveStreamInfo.scheduledTime);
            setIsLive(now >= scheduled);
        };

        checkStatus();
        const interval = setInterval(checkStatus, 1000);
        return () => clearInterval(interval);
    }, [liveStreamInfo]);

    if (!liveStreamInfo) {
        return (
            <div className="text-center p-4 col-span-full bg-brand-surface/50 rounded-lg">
                <p className="text-brand-text-dim">{t('liveStreamOffline')}</p>
            </div>
        );
    }
    
    const cardBaseClasses = "relative aspect-video w-full bg-black rounded-lg overflow-hidden flex flex-col items-center justify-center text-white p-4 text-center transition-transform duration-300 hover:scale-105";

    if (isLive) {
        return (
            <button onClick={onPlay} className={`${cardBaseClasses} group`}>
                <img src={liveStreamInfo.thumbnailUrl} alt={liveStreamInfo.title} className="absolute inset-0 w-full h-full object-cover opacity-30 blur-sm group-hover:opacity-50 transition-opacity" />
                <div className="absolute inset-0 bg-black/50"></div>
                 <div className="relative z-10">
                    <div className="flex items-center gap-3 justify-center mb-2">
                        <div className="relative flex items-center justify-center">
                            <span className="absolute inline-flex h-3 w-3 rounded-full bg-red-500 opacity-75 animate-ping"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-600"></span>
                        </div>
                        <h1 className="text-xl font-bold text-white uppercase tracking-wider">{t('live')}</h1>
                    </div>
                    <h2 className="text-lg md:text-xl font-bold">{liveStreamInfo.title}</h2>
                 </div>
            </button>
        )
    }

    return (
        <div className={cardBaseClasses}>
            <img src={liveStreamInfo.thumbnailUrl} alt={liveStreamInfo.title} className="absolute inset-0 w-full h-full object-cover opacity-30 blur-sm" />
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="relative z-10">
                <h2 className="text-lg md:text-xl font-bold mb-2">{liveStreamInfo.title}</h2>
                <p className="text-sm text-brand-text-dim mb-4">{t('streamStartingSoon')}</p>
                <div className="bg-black/30 backdrop-blur-md p-2 rounded-lg">
                    <p className="text-xs uppercase tracking-widest text-brand-text-dim mb-1">{t('startsIn')}</p>
                    <Countdown targetDate={liveStreamInfo.scheduledTime} />
                </div>
            </div>
        </div>
    )
};


const LivePlayerScreen: React.FC<LivePlayerScreenProps> = ({ onBack, mode }) => {
    const { liveStreamInfo, tvChannels, subscription } = useApp();
    const { t } = useLanguage();
    const isVip = subscription.status === 'active';
    
    const [playingStream, setPlayingStream] = useState<{ title: string; urls: VideoQuality[] } | null>(null);
    const [currentStreamUrl, setCurrentStreamUrl] = useState<string>('');
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [showQualityMenu, setShowQualityMenu] = useState(false);
    const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);

    const playerContentRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const qualityMenuRef = useRef<HTMLDivElement>(null);
    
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
        const handleClickOutside = (event: MouseEvent) => {
            if (qualityMenuRef.current && !qualityMenuRef.current.contains(event.target as Node)) {
                setShowQualityMenu(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [qualityMenuRef]);

    const handleToggleFullscreen = () => {
        robustToggleFullscreen(playerContentRef, videoRef);
    };

    const handlePlayChannel = (channel: TVChannel) => {
        const availableUrls = isVip
            ? channel.streamUrls
            : channel.streamUrls.filter(v => !v.quality.toLowerCase().includes('hd'));
        
        if (availableUrls.length === 0 && channel.streamUrls.length > 0) {
            setShowSubscriptionModal(true);
            return;
        }

        setPlayingStream({ title: channel.name, urls: availableUrls });
        setCurrentStreamUrl(availableUrls[0]?.url || '');
    };

    const handlePlayScheduledStream = () => {
        if (liveStreamInfo) {
            const availableUrls = isVip
                ? liveStreamInfo.streamUrls
                : liveStreamInfo.streamUrls.filter(v => {
                    const qualityNum = parseInt(v.quality);
                    return isNaN(qualityNum) || qualityNum < 720;
                });
            
            if (availableUrls.length === 0 && liveStreamInfo.streamUrls.length > 0) {
                setShowSubscriptionModal(true);
                return;
            }

            setPlayingStream({ title: liveStreamInfo.title, urls: availableUrls });
            setCurrentStreamUrl(availableUrls[0]?.url || '');
        }
    };
    
    const handleBackFromPlayer = () => {
        setPlayingStream(null);
    };
    
    const handleQualityChange = (newUrl: string) => {
        setCurrentStreamUrl(newUrl);
        setShowQualityMenu(false);
    };

    const headerTitle = playingStream 
        ? playingStream.title 
        : (mode === 'channels' ? t('liveTVChannels') : t('liveEpisodeFilm'));
    
    const backButtonText = playingStream ? t('backToChannels') : t('backToHome');

    if (playingStream) {
        return (
            <div className="w-full min-h-[calc(100vh-4rem)] bg-black flex flex-col items-center justify-center relative p-4">
                <div className="w-full max-w-6xl mx-auto flex flex-col">
                    <div className="flex justify-between items-center mb-4">
                        <h1 className="text-2xl font-bold text-white truncate pr-4">{headerTitle}</h1>
                        <div className="flex items-center gap-2 flex-shrink-0">
                            <div className="relative">
                                <button onClick={() => setShowQualityMenu(!showQualityMenu)} className="p-2 bg-brand-surface/80 hover:bg-brand-primary/80 text-brand-text hover:text-white rounded-lg transition-colors" aria-label={t('qualitySettings')}>
                                    <SettingsIcon />
                                </button>
                                {showQualityMenu && playingStream.urls.length > 1 && (
                                    <div ref={qualityMenuRef} className="absolute bottom-full right-0 mb-2 w-32 bg-brand-surface rounded-md shadow-lg py-1 z-50 border border-brand-border animate-fadeIn">
                                        {playingStream.urls.map(stream => (
                                            <button
                                                key={stream.quality}
                                                onClick={() => handleQualityChange(stream.url)}
                                                className={`block w-full text-left px-4 py-2 text-sm hover:bg-brand-primary/20 ${currentStreamUrl === stream.url ? 'font-bold text-brand-primary' : 'text-brand-text'}`}
                                            >
                                                {stream.quality}
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                            <button onClick={handleToggleFullscreen} className="p-2 bg-brand-surface/80 hover:bg-brand-primary/80 text-brand-text hover:text-white rounded-lg transition-colors" aria-label={t(isFullscreen ? 'exitFullscreen' : 'enterFullscreen')}>
                               {isFullscreen ? <FullscreenExitIcon /> : <FullscreenEnterIcon />}
                            </button>
                            <button onClick={handleBackFromPlayer} className="px-4 py-2 bg-brand-surface hover:bg-brand-primary text-brand-text hover:text-white rounded-lg transition-colors">
                                {backButtonText}
                            </button>
                        </div>
                    </div>
                    <div ref={playerContentRef} className="player-fullscreen-container w-full bg-black">
                         <div className="aspect-video w-full bg-black rounded-lg overflow-hidden shadow-2xl shadow-red-500/30">
                            <video
                                ref={videoRef}
                                key={currentStreamUrl}
                                className="w-full h-full"
                                controls
                                autoPlay
                                preload="auto"
                                src={currentStreamUrl}
                            >
                                Your browser does not support the video tag.
                            </video>
                        </div>
                    </div>
                    {!isFullscreen && <CensoredAdComponent />}
                </div>
            </div>
        );
    }
    
    return (
        <>
            <div className="w-full min-h-[calc(100vh-4rem)] bg-black flex flex-col items-center p-4">
                <div className="w-full max-w-6xl mx-auto flex flex-col">
                     <div className="flex justify-between items-center mb-4">
                         <h1 className="text-2xl font-bold text-white">{headerTitle}</h1>
                         <button onClick={onBack} className="px-4 py-2 bg-brand-surface hover:bg-brand-primary text-brand-text hover:text-white rounded-lg transition-colors">
                            {t('backToHome')}
                        </button>
                    </div>
                    
                    {mode === 'channels' && (
                        <div className="py-4">
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                                {tvChannels.map(channel => (
                                    <button 
                                        key={channel.id} 
                                        onClick={() => handlePlayChannel(channel)}
                                        className="group bg-brand-surface/50 rounded-lg p-3 flex flex-col items-center justify-center gap-3 transition-all duration-300 hover:bg-brand-primary/30 hover:scale-105 aspect-[3/2]"
                                    >
                                        <img src={channel.logoUrl} alt={`${channel.name} logo`} className="h-12 object-contain group-hover:scale-110 transition-transform" />
                                        <p className="text-sm font-semibold text-brand-text text-center">{channel.name}</p>
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {mode === 'episode' && (
                        <div className="py-4">
                            <ScheduledStreamCard liveStreamInfo={liveStreamInfo} onPlay={handlePlayScheduledStream} />
                        </div>
                    )}

                </div>
            </div>
            <SubscriptionModal isOpen={showSubscriptionModal} onClose={() => setShowSubscriptionModal(false)} />
        </>
    );
};

export default LivePlayerScreen;