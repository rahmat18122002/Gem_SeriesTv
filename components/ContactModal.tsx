

import React from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';
import { useApp } from '../context/AppContext.tsx';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
    const { t } = useLanguage();
    const { contactInfo } = useApp();

    if (!isOpen) return null;

    const isEmail = contactInfo && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactInfo);

    return (
        <div 
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 transition-opacity duration-300"
            onClick={onClose}
            aria-modal="true"
            role="dialog"
        >
            <div 
                className="bg-brand-surface rounded-lg shadow-2xl p-8 w-full max-w-sm m-4 transform transition-all duration-300"
                onClick={e => e.stopPropagation()}
            >
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-brand-text">{t('contactAdminTitle')}</h2>
                    <button onClick={onClose} className="text-brand-text-dim hover:text-brand-text text-2xl">&times;</button>
                </div>
                <div className="mt-4 text-center p-4 bg-brand-bg rounded-lg">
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
                            <p className="text-brand-text-dim">{contactInfo}</p>
                        )
                    ) : (
                        <p className="text-brand-text-dim">{t('noContactInfo')}</p>
                    )}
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

export default ContactModal;
