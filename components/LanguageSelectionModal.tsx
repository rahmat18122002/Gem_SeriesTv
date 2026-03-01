
import React from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';

type Language = 'en' | 'ru' | 'tg' | 'fa';

interface LanguageSelectionModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LanguageSelectionModal: React.FC<LanguageSelectionModalProps> = ({ isOpen, onClose }) => {
  const { setLanguage, t } = useLanguage();

  if (!isOpen) return null;

  const handleSelect = (lang: Language) => {
    setLanguage(lang);
    onClose();
  };

  const languages: { code: Language; name: string; }[] = [
    { code: 'en', name: 'English' },
    { code: 'ru', name: 'Русский' },
    { code: 'tg', name: 'Тоҷикӣ' },
    { code: 'fa', name: 'فارسی' },
  ];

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
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-brand-text">{t('selectLanguage')}</h2>
                <button onClick={onClose} className="text-brand-text-dim hover:text-brand-text text-2xl">&times;</button>
            </div>
            
            <div className="grid grid-cols-1 gap-3">
                {languages.map((lang) => (
                    <button
                        key={lang.code}
                        onClick={() => handleSelect(lang.code)}
                        className="w-full text-lg font-semibold p-4 bg-brand-bg text-brand-text rounded-lg shadow-sm transition-all duration-300 hover:bg-brand-primary hover:text-white"
                    >
                        {lang.name}
                    </button>
                ))}
            </div>
        </div>
    </div>
  );
};

export default LanguageSelectionModal;
