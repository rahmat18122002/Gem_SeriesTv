
import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';
import { useApp } from '../context/AppContext.tsx';

interface VipModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CrownIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className={className}>
      <path d="M10 2a.75.75 0 01.682.433l2.25 4.5a.75.75 0 01-.682 1.067H7.75a.75.75 0 01-.682-1.067l2.25-4.5A.75.75 0 0110 2zM4 14a.75.75 0 01.75-.75h10.5a.75.75 0 010 1.5H4.75A.75.75 0 014 14zM4.79 8.356a.75.75 0 00-.682 1.067l2.25 4.5a.75.75 0 001.364 0l2.25-4.5a.75.75 0 00-.682-1.067H4.79zm10.42 0a.75.75 0 00-.682 1.067l2.25 4.5a.75.75 0 001.364 0l2.25-4.5a.75.75 0 00-.682-1.067h-4.5z" />
    </svg>
);

const VipModal: React.FC<VipModalProps> = ({ isOpen, onClose }) => {
    const [code, setCode] = useState('');
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const { t } = useLanguage();
    const { unlockVip } = useApp();

    useEffect(() => {
        if (isOpen) {
            setCode('');
            setError('');
            setSuccess('');
        }
    }, [isOpen]);
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        if (unlockVip(code)) {
            setSuccess(t('vipSuccess'));
            setTimeout(() => {
                onClose();
            }, 1500);
        } else {
            setError(t('incorrectVipCode'));
            setCode('');
        }
    };

    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 transition-opacity duration-300 animate-fadeIn"
            onClick={onClose}
            aria-modal="true"
            role="dialog"
        >
            <div 
                className="bg-brand-surface rounded-lg shadow-2xl p-8 w-full max-w-sm m-4 transform transition-all duration-300"
                onClick={e => e.stopPropagation()}
            >
                <div className="text-center">
                    <div className="text-yellow-400 animate-pulse-gold inline-block">
                        <CrownIcon className="w-12 h-12" />
                    </div>
                    <h2 className="text-2xl font-bold text-brand-text mt-2">{t('vipAccess')}</h2>
                </div>

                <p className="text-brand-text-dim my-4 text-center">{t('enterVipCodePrompt')}</p>
                
                <form onSubmit={handleSubmit}>
                    <input 
                        type="text"
                        value={code}
                        onChange={(e) => setCode(e.target.value)}
                        className="w-full bg-brand-bg border border-yellow-400/50 rounded-md p-3 text-brand-text focus:ring-2 focus:ring-yellow-400 focus:border-yellow-400 transition text-center text-lg tracking-widest placeholder-brand-text-dim"
                        placeholder="••••"
                        autoFocus
                    />
                    {error && <p className="text-red-400 text-sm mt-2 text-center">{error}</p>}
                    {success && <p className="text-green-400 text-sm mt-2 text-center">{success}</p>}
                    <button 
                        type="submit"
                        className="w-full mt-6 bg-gradient-to-r from-yellow-500 to-amber-400 hover:from-yellow-400 hover:to-amber-300 text-black font-bold py-3 px-4 rounded-md transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105"
                        disabled={!code || !!success}
                    >
                        {t('unlock')}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default VipModal;
