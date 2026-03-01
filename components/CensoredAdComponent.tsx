
import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';
import AdComponent from './AdComponent.tsx';
import ErrorBoundary from './ErrorBoundary.tsx';

interface CensoredAdComponentProps {
  onAdRevealed?: () => void;
}

const CensoredAdComponent: React.FC<CensoredAdComponentProps> = ({ onAdRevealed }) => {
    const [isRevealed, setIsRevealed] = useState(false);
    const { t } = useLanguage();

    const handleReveal = () => {
        setIsRevealed(true);
        onAdRevealed?.();
    };

    if (isRevealed) {
        return (
            <ErrorBoundary>
                <AdComponent />
            </ErrorBoundary>
        );
    }

    return (
        <div className="my-8 flex justify-center">
            <div className="relative w-full max-w-3xl p-4 border border-brand-border rounded-lg bg-brand-surface overflow-hidden">
                <div className="absolute inset-0 backdrop-blur-xl z-0"></div>
                <div className="relative z-10 text-center text-brand-text">
                    <h4 className="font-bold text-lg">{t('adWarningTitle')}</h4>
                    <p className="text-sm text-brand-text-dim my-2">{t('adWarningMessage')}</p>
                    <button
                        onClick={handleReveal}
                        className="mt-2 px-4 py-2 bg-brand-primary hover:bg-blue-500 text-white font-semibold rounded-lg transition-colors"
                    >
                        {t('showAdButton')}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CensoredAdComponent;
