
import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';
import { useApp } from '../context/AppContext.tsx';
import CensoredAdComponent from './CensoredAdComponent.tsx';

interface EarnCoinsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type AdState = 'idle' | 'showingAd' | 'rewarding' | 'rewarded';

const EarnCoinsModal: React.FC<EarnCoinsModalProps> = ({ isOpen, onClose }) => {
    const { t } = useLanguage();
    const { userBalance, addUserBalance, coinsPerAd, vipCostInCoins } = useApp();
    const [adState, setAdState] = useState<AdState>('idle');
    const [coinsEarnedMessage, setCoinsEarnedMessage] = useState<string | null>(null);

    const handleWatchAdClick = () => {
        setAdState('showingAd');
        setCoinsEarnedMessage(null);
    };

    const handleAdRevealed = () => {
        setAdState('rewarding');

        // Simulate the time it takes to "watch" the ad before getting a reward
        setTimeout(() => {
            addUserBalance(coinsPerAd);
            setCoinsEarnedMessage(t('coinsEarned', { count: coinsPerAd }));
            setAdState('rewarded');

            // Reset to idle after showing the success message
            setTimeout(() => {
                setAdState('idle');
                setCoinsEarnedMessage(null);
            }, 2000);

        }, 8000); // 8 seconds after revealing the ad
    };

    if (!isOpen) return null;

    const progressPercentage = Math.min((userBalance / vipCostInCoins) * 100, 100);

    const renderContent = () => {
        if (adState === 'showingAd' || adState === 'rewarding') {
            return (
                <div>
                    <CensoredAdComponent onAdRevealed={handleAdRevealed} />
                    {adState === 'rewarding' && (
                        <p className="text-center text-brand-text-dim animate-pulse mt-4">{t('adInProgress')}</p>
                    )}
                </div>
            );
        }

        return (
            <>
                <div className="my-6 text-center">
                    <p className="text-sm text-brand-text-dim">{t('yourBalance')}</p>
                    <p className="text-4xl font-bold text-brand-text">{userBalance.toLocaleString()}</p>
                </div>

                <div className="my-6">
                    <p className="text-xs text-brand-text-dim text-center mb-2">
                        {t('vipCostInCoins', { count: vipCostInCoins.toLocaleString() })}
                    </p>
                    <div className="w-full bg-brand-bg rounded-full h-2.5">
                        <div 
                            className="bg-cyan-500 h-2.5 rounded-full transition-all duration-500" 
                            style={{ width: `${progressPercentage}%` }}
                        ></div>
                    </div>
                </div>

                <div className="h-10 text-center flex items-center justify-center">
                    {coinsEarnedMessage && (
                        <p className="text-green-400 font-semibold animate-fadeInUp">
                            {coinsEarnedMessage}
                        </p>
                    )}
                </div>

                <button 
                    onClick={handleWatchAdClick}
                    disabled={adState !== 'idle'}
                    className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white font-bold py-3 px-4 rounded-md transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
                >
                    {t('watchAdAndEarn', { count: coinsPerAd })}
                </button>
            </>
        );
    }

    return (
        <div 
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn"
            onClick={onClose}
            aria-modal="true"
            role="dialog"
        >
            <div 
                className="bg-brand-surface rounded-lg shadow-2xl p-6 w-full max-w-sm m-4 transform transition-all duration-300"
                onClick={e => e.stopPropagation()}
            >
                <div className="text-center">
                    <div className="text-cyan-400 inline-block">
                        <span className="text-5xl" role="img" aria-hidden="true">💎</span>
                    </div>
                    <h2 className="text-2xl font-bold text-brand-text mt-2">{t('earnFreeVip')}</h2>
                </div>

                {renderContent()}
            </div>
        </div>
    );
};

export default EarnCoinsModal;
