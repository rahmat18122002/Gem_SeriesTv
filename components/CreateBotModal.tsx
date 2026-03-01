

import React from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';
import { useApp } from '../context/AppContext.tsx';

interface CreateBotModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CreateBotModal: React.FC<CreateBotModalProps> = ({ isOpen, onClose }) => {
    const { t } = useLanguage();
    // FIX: Replaced `createBotContactInfo` with `contactInfo` which is available in the context.
    const { contactInfo } = useApp();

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
                    <div className="text-brand-primary inline-block">
                        <span className="text-5xl animate-spin-glow" role="img" aria-hidden="true">🤖</span>
                    </div>
                    <h2 className="text-2xl font-bold text-brand-text mt-2">{t('createBotModalTitle')}</h2>
                </div>

                <p className="text-brand-text-dim my-4 text-center">
                    {t('createBotModalContent')}
                </p>

                <div className="mt-4 text-center p-4 bg-brand-bg rounded-lg">
                   <p className="text-brand-text font-semibold text-lg">
                        {contactInfo || t('noContactInfo')}
                   </p>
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

export default CreateBotModal;