import React, { createContext, useState, useContext, useEffect, ReactNode } from 'react';

const getInitialState = <T,>(key: string, defaultValue: T): T => {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
        console.warn(`Error reading localStorage key "${key}":`, error);
        return defaultValue;
    }
};

interface SettingsContextType {
  appNamePart1: string;
  setAppNamePart1: (name: string) => void;
  appNamePart2: string;
  setAppNamePart2: (name: string) => void;
  primaryColor: string;
  setPrimaryColor: (color: string) => void;
}

const SettingsContext = createContext<SettingsContextType | undefined>(undefined);

export const SettingsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [appNamePart1, setAppNamePart1] = useState<string>(() => getInitialState('appNamePart1', 'GEM'));
  const [appNamePart2, setAppNamePart2] = useState<string>(() => getInitialState('appNamePart2', 'SERIES TV'));
  const [primaryColor, setPrimaryColor] = useState<string>(() => getInitialState('primaryColor', '#3b82f6'));

  useEffect(() => { localStorage.setItem('appNamePart1', JSON.stringify(appNamePart1)); }, [appNamePart1]);
  useEffect(() => { localStorage.setItem('appNamePart2', JSON.stringify(appNamePart2)); }, [appNamePart2]);
  
  useEffect(() => { 
    localStorage.setItem('primaryColor', JSON.stringify(primaryColor));
    document.documentElement.style.setProperty('--color-primary', primaryColor);

    // Also set RGB version for animations
    if (primaryColor.startsWith('#')) {
        const hex = primaryColor.replace('#', '');
        const r = parseInt(hex.substring(0, 2), 16);
        const g = parseInt(hex.substring(2, 4), 16);
        const b = parseInt(hex.substring(4, 6), 16);
        if (!isNaN(r) && !isNaN(g) && !isNaN(b)) {
            document.documentElement.style.setProperty('--color-primary-rgb', `${r}, ${g}, ${b}`);
        }
    }
  }, [primaryColor]);

  const value = {
    appNamePart1,
    setAppNamePart1,
    appNamePart2,
    setAppNamePart2,
    primaryColor,
    setPrimaryColor,
  };

  return (
    <SettingsContext.Provider value={value}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = (): SettingsContextType => {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
};