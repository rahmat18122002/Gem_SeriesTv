
import React, { createContext, useState, useContext, ReactNode, useEffect, useCallback } from 'react';

const translationsData = {
    en: { "loading": "Loading..." } // Minimal fallback
};

type Language = 'en' | 'ru' | 'tg' | 'fa';
type Translations = { [key: string]: string };

interface LanguageContextType {
    language: Language;
    setLanguage: (lang: Language) => void;
    t: (key: string, values?: { [key: string]: string | number }) => string;
    isReady: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
    const [language, setLanguageState] = useState<Language>(() => {
        return (localStorage.getItem('language') as Language) || 'en';
    });
    const [translations, setTranslations] = useState<Translations>(translationsData.en);
    const [isReady, setIsReady] = useState(false);

    const setLanguage = (lang: Language) => {
        try {
            localStorage.setItem('language', lang);
        } catch (e) {
            console.error("Could not save language to localStorage", e);
        }
        setLanguageState(lang);
    };

    useEffect(() => {
        const loadTranslations = async (lang: Language) => {
            setIsReady(false);
            try {
                // Assuming translation files are in public/locales/
                const response = await fetch(`/locales/${lang}.json`);
                if (!response.ok) throw new Error('Failed to load translations');
                const data = await response.json();
                setTranslations(data);
            } catch (error) {
                console.error(`Could not load translations for ${lang}, falling back to English.`, error);
                const response = await fetch(`/locales/en.json`);
                const data = await response.json();
                setTranslations(data);
            } finally {
                setIsReady(true);
            }
        };

        loadTranslations(language);
        document.documentElement.lang = language;
        document.documentElement.dir = language === 'fa' ? 'rtl' : 'ltr';

    }, [language]);

    const t = useCallback((key: string, values?: { [key: string]: string | number }): string => {
        let translation = translations[key] || key;
        if (values) {
            Object.keys(values).forEach(valueKey => {
                const regex = new RegExp(`{${valueKey}}`, 'g');
                translation = translation.replace(regex, String(values[valueKey]));
            });
        }
        return translation;
    }, [translations]);
    
    const value = { language, setLanguage, t, isReady };

    return (
        <LanguageContext.Provider value={value}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = (): LanguageContextType => {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
};
