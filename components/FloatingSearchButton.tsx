
import React from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';

const SearchIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
    </svg>
);

interface FloatingSearchButtonProps {
    onClick: () => void;
}

const FloatingSearchButton: React.FC<FloatingSearchButtonProps> = ({ onClick }) => {
    const { t } = useLanguage();
    return (
        <button
            onClick={onClick}
            className="fixed bottom-20 right-4 z-40 w-14 h-14 bg-brand-primary text-white rounded-full shadow-lg flex items-center justify-center transform transition-transform hover:scale-110 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary"
            aria-label={t('search')}
        >
            <SearchIcon className="w-7 h-7" />
        </button>
    );
}

export default FloatingSearchButton;
