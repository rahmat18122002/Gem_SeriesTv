
import React from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';

// Icons
const DiamondIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
        <path fillRule="evenodd" d="M10 2a.75.75 0 01.707.443l2.5 5a.75.75 0 010 .665l-2.5 5A.75.75 0 0110 13.5a.75.75 0 01-.707-.443l-2.5-5a.75.75 0 010-.665l2.5-5A.75.75 0 0110 2zm.98 12.91l2.25-4.5-2.25-4.5-4.46 8.92 2.21 4.58a.75.75 0 001.364-.666l-1.364-2.834zM3.408 7.56l-1.364 2.834a.75.75 0 001.364.666l2.21-4.58-4.46-8.92-2.25 4.5 2.25 4.5z" clipRule="evenodd" />
    </svg>
);
const CreditCardIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
        <path d="M2.5 4A1.5 1.5 0 001 5.5v1A1.5 1.5 0 002.5 8v4A1.5 1.5 0 001 13.5v1A1.5 1.5 0 002.5 16h15a1.5 1.5 0 001.5-1.5v-1a1.5 1.5 0 00-1.5-1.5v-4A1.5 1.5 0 0019 5.5v-1A1.5 1.5 0 0017.5 4h-15zM17.5 6.5h-15v5h15v-5z" />
    </svg>
);


interface GetVipModalProps {
  isOpen: boolean;
  onClose: () => void;
  onShowEarnCoins: () => void;
  onShowSubscription: () => void;
}

const GetVipModal: React.FC<GetVipModalProps> = ({ isOpen, onClose, onShowEarnCoins, onShowSubscription }) => {
    const { t } = useLanguage();
    if (!isOpen) return null;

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
                <div className="text-center mb-6">
                    <div className="text-yellow-400 animate-pulse-gold inline-block">
                        <span className="text-5xl" role="img" aria-hidden="true">👑</span>
                    </div>
                    <h2 className="text-2xl font-bold text-brand-text mt-2">{t('getVipModalTitle')}</h2>
                </div>

                <div className="space-y-3">
                    <button 
                        onClick={onShowEarnCoins}
                        className="w-full text-left p-4 bg-brand-bg rounded-lg flex items-center gap-4 transition-all hover:bg-brand-primary/20 hover:scale-105"
                    >
                        <DiamondIcon className="w-8 h-8 text-cyan-400 flex-shrink-0" />
                        <div>
                            <h3 className="font-semibold text-brand-text text-lg">{t('earnVipOptionTitle')}</h3>
                            <p className="text-sm text-brand-text-dim">{t('earnVipOptionDesc')}</p>
                        </div>
                    </button>
                    <button 
                        onClick={onShowSubscription}
                        className="w-full text-left p-4 bg-brand-bg rounded-lg flex items-center gap-4 transition-all hover:bg-brand-primary/20 hover:scale-105"
                    >
                        <CreditCardIcon className="w-8 h-8 text-green-400 flex-shrink-0" />
                        <div>
                            <h3 className="font-semibold text-brand-text text-lg">{t('subscribeOptionTitle')}</h3>
                            <p className="text-sm text-brand-text-dim">{t('subscribeOptionDesc')}</p>
                        </div>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default GetVipModal;