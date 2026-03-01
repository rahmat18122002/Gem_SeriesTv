
import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';

interface PasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const PasswordModal: React.FC<PasswordModalProps> = ({ isOpen, onClose, onSuccess }) => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const { t } = useLanguage();
    const correctPassword = '1812';

    useEffect(() => {
        if (isOpen) {
            setPassword('');
            setError('');
        }
    }, [isOpen]);
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === correctPassword) {
            onSuccess();
        } else {
            setError(t('incorrectPassword'));
            setPassword('');
        }
    };

    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 transition-opacity duration-300"
            onClick={onClose}
            aria-modal="true"
            role="dialog"
        >
            <div 
                className="bg-brand-surface rounded-lg shadow-2xl p-8 w-full max-w-sm m-4 transform transition-all duration-300 scale-95 hover:scale-100"
                onClick={e => e.stopPropagation()}
            >
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-bold text-brand-text">{t('adminAccess')}</h2>
                    <button onClick={onClose} className="text-brand-text-dim hover:text-brand-text">&times;</button>
                </div>
                <p className="text-brand-text-dim mb-6">{t('enterPasswordPrompt')}</p>
                <form onSubmit={handleSubmit}>
                    <input 
                        type="password"
                        value={password}
                        onChange={(e) => {
                            setPassword(e.target.value);
                            if(error) setError('');
                        }}
                        className="w-full bg-brand-bg border border-brand-border rounded-md p-3 text-brand-text focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition text-center text-lg tracking-widest"
                        placeholder="••••"
                        autoFocus
                    />
                    {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
                    <button 
                        type="submit"
                        className="w-full mt-6 bg-brand-primary hover:bg-blue-500 text-white font-bold py-3 px-4 rounded-md transition-colors duration-300 disabled:bg-gray-500"
                        disabled={!password}
                    >
                        {t('enter')}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default PasswordModal;
