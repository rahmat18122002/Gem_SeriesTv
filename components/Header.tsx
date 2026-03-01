import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';
import { useSettings } from '../context/SettingsContext.tsx';
import { useApp } from '../context/AppContext.tsx';

interface HeaderProps {
    onNavigateHome: () => void;
    onAdminIconClick: () => void;
    onShowContact: () => void;
    onShowGetVip: () => void;
    onShowDmca: () => void;
    onShowFavorites: () => void;
}

const MenuIcon: React.FC<{ className?: string }> = ({ className = "h-6 w-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
    </svg>
);

const HeartIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
    </svg>
);

const Header: React.FC<HeaderProps> = ({ onNavigateHome, onAdminIconClick, onShowContact, onShowGetVip, onShowDmca, onShowFavorites }) => {
    const { t } = useLanguage();
    const { appNamePart1, appNamePart2 } = useSettings();
    const { userBalance, subscription, showCoinBalance, showOnlineUsers } = useApp();
    const isVip = subscription.status === 'active';
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const menuRef = useRef<HTMLDivElement>(null);
    const [userCount, setUserCount] = useState(Math.floor(Math.random() * 50) + 120);

    useEffect(() => {
        const userCountInterval = setInterval(() => {
            setUserCount(prev => {
                const change = Math.floor(Math.random() * 7) - 3; // Fluctuate by -3 to +3
                const newCount = prev + change;
                return newCount < 50 ? 50 : newCount; // Ensure it doesn't go below a minimum
            });
        }, 3000);

        const handleClickOutside = (event: MouseEvent) => {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setIsMenuOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        
        return () => {
            clearInterval(userCountInterval);
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [menuRef]);
    
    const handleMenuClick = (action: 'contact' | 'getVip' | 'dmca' | 'favorites') => {
      if (action === 'contact') onShowContact();
      else if (action === 'getVip') onShowGetVip();
      else if (action === 'dmca') onShowDmca();
      else if (action === 'favorites') onShowFavorites();
      setIsMenuOpen(false);
    };

    return (
        <header className="bg-brand-bg/80 backdrop-blur-sm fixed top-0 left-0 right-0 z-50 border-b border-brand-border">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center gap-2">
                         <div className="relative" ref={menuRef}>
                            <button data-tour-id="menu-button" onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 rounded-full hover:bg-brand-surface transition-colors">
                                <MenuIcon className="h-6 w-6 text-brand-text" />
                            </button>
                            {isMenuOpen && (
                                <div className="absolute top-12 left-0 w-48 bg-brand-surface rounded-md shadow-lg py-1 z-50 border border-brand-border">
                                    <button onClick={() => handleMenuClick('getVip')} className="block w-full text-left px-4 py-2 text-sm text-amber-600 dark:text-yellow-400 hover:bg-brand-primary/20 flex items-center gap-2">
                                        <span role="img" aria-hidden="true">👑</span>
                                        <span>{t('getVip')}</span>
                                    </button>
                                     <button onClick={() => handleMenuClick('favorites')} className="block w-full text-left px-4 py-2 text-sm text-brand-text hover:bg-brand-primary/20 flex items-center gap-2">
                                        <HeartIcon className="w-4 h-4" />
                                        <span>{t('myFavorites')}</span>
                                    </button>
                                    <div className="border-t border-brand-border my-1"></div>
                                    <button onClick={() => handleMenuClick('contact')} className="block w-full text-left px-4 py-2 text-sm text-brand-text hover:bg-brand-primary/20">{t('contactAdmin')}</button>
                                    <button onClick={() => handleMenuClick('dmca')} className="block w-full text-left px-4 py-2 text-sm text-brand-text hover:bg-brand-primary/20">{t('dmca')}</button>
                                </div>
                            )}
                        </div>
                        <h1 className="text-3xl font-bold text-brand-text cursor-pointer font-oswald tracking-wide" onClick={onNavigateHome}>
                           {appNamePart1} <span className="text-brand-primary">{appNamePart2}</span>
                        </h1>
                        <button onClick={onAdminIconClick} className="w-8 h-10 rounded-full" aria-label={t('adminPanelAria')}></button>
                    </div>
                    <div className="flex items-center gap-3 md:gap-4">
                        {showCoinBalance && !isVip && (
                            <button 
                                onClick={onShowGetVip}
                                className="flex items-center gap-1.5 text-brand-text-dim bg-brand-surface px-3 py-1.5 rounded-full hover:bg-brand-border transition-colors"
                                title={t('coinBalanceTooltip')}
                            >
                               <span className="text-lg" role="img" aria-hidden="true">💎</span>
                               <span className="font-mono text-sm font-semibold">{userBalance.toLocaleString()}</span>
                            </button>
                        )}
                        {showOnlineUsers && (
                            <div className="flex items-center gap-1.5 text-brand-text-dim" title={`${userCount} ${t('usersOnline')}`}>
                               <span className="animate-blink text-lg">👀</span>
                               <span className="font-mono text-sm font-semibold">{userCount}</span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;