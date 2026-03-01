

import React from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';
import { useApp } from '../context/AppContext.tsx';

interface DmcaModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ShieldCheckIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.286Zm0 13.036h.008v.008H12v-.008Z" />
    </svg>
);

const DmcaModal: React.FC<DmcaModalProps> = ({ isOpen, onClose }) => {
    const { t } = useLanguage();
    const { contactInfo } = useApp();

    if (!isOpen) return null;

    const isEmail = contactInfo && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactInfo);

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
                <div className="text-center mb-4">
                    <div className="text-brand-primary inline-block">
                        <ShieldCheckIcon className="w-12 h-12" />
                    </div>
                    <h2 className="text-2xl font-bold text-brand-text mt-2">{t('dmcaPolicyTitle')}</h2>
                </div>

                <p className="text-brand-text-dim my-4 text-sm text-center">
                    {t('dmcaPolicyContent')}
                </p>

                <div className="mt-4 p-4 bg-brand-bg rounded-lg">
                    <p className="text-brand-text-dim text-sm mb-2">{t('dmcaContactInstruction')}</p>
                    <div className="text-center">
                        {contactInfo ? (
                            isEmail ? (
                                <a
                                    href={`mailto:${contactInfo}`}
                                    className="inline-flex items-center justify-center gap-2 bg-brand-primary text-white font-bold py-2 px-4 rounded-md transition-colors duration-300 hover:bg-blue-500 text-base"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                      <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                                      <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                                    </svg>
                                    <span>{contactInfo}</span>
                                </a>
                            ) : (
                                <p className="text-brand-text font-semibold text-lg">{contactInfo}</p>
                            )
                        ) : (
                            <p className="text-brand-text font-semibold text-lg">{t('noContactInfo')}</p>
                        )}
                    </div>
                </div>

                <button 
                    onClick={onClose}
                    className="w-full mt-6 bg-brand-primary hover:bg-blue-500 text-white font-bold py-2 px-4 rounded-md transition-colors duration-300"
                >
                    {t('close')}
                </button>
            </div>
        </div>
    );
};

export default DmcaModal;
