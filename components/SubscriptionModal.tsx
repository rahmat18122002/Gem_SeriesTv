
import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';
import { useApp } from '../context/AppContext.tsx';
import type { SubscriptionPlan, Currency } from '../types.ts';

// --- ICONS ---
const ArrowLeftIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" /></svg>
);
const CopyIcon: React.FC<{ className?: string }> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 0 1-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 0 1 1.5.124m7.5 10.376h3.375c.621 0 1.125-.504 1.125-1.125V11.25c0-4.46-3.243-8.161-7.5-8.876a9.06 9.06 0 0 0-1.5-.124H9.375c-.621 0-1.125.504-1.125 1.125v3.5m7.5 10.375H9.375a1.125 1.125 0 0 1-1.125-1.125v-9.25m12 6.625v-1.875a3.375 3.375 0 0 0-3.375-3.375h-1.5a1.125 1.125 0 0 1-1.125-1.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H9.75" /></svg>
);

// --- HELPER HOOK ---
const useCopyToClipboard = () => {
    const { t } = useLanguage();
    const [copiedText, setCopiedText] = useState<string | null>(null);

    const copy = async (text: string) => {
        if (!navigator?.clipboard) {
            console.warn('Clipboard not supported');
            return false;
        }
        try {
            await navigator.clipboard.writeText(text);
            setCopiedText(t('copied'));
            setTimeout(() => setCopiedText(null), 1500);
            return true;
        } catch (error) {
            console.warn('Copy failed', error);
            setCopiedText('Failed to copy');
            return false;
        }
    };
    return [copiedText, copy] as const;
};

// --- MODAL STEPS ---
type Step = 'PLANS' | 'BANK_SELECTION' | 'PAYMENT' | 'SUCCESS';

const getPlanPrice = (plan: SubscriptionPlan, t: (key: string) => string) => {
    const currency = (Object.keys(plan.prices) as Currency[]).find(c => plan.prices[c] > 0);
    if (!currency) return 'Free';
    const price = plan.prices[currency];
    const currencySymbol = t(`currency${currency}`);
    return `${price.toLocaleString()} ${currencySymbol}`;
};

interface SubscriptionModalProps { isOpen: boolean; onClose: () => void; }

const SubscriptionModal: React.FC<SubscriptionModalProps> = ({ isOpen, onClose }) => {
    const { t } = useLanguage();
    const { submitSubscriptionRequest, userId, subscriptionPlans, paymentDetails } = useApp();
    
    const [step, setStep] = useState<Step>('PLANS');
    const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan | null>(null);
    const [selectedBankKey, setSelectedBankKey] = useState<string | null>(null);
    const [receiptFile, setReceiptFile] = useState<File | null>(null);
    const [receiptPreview, setReceiptPreview] = useState<string | null>(null);
    const [copiedText, copy] = useCopyToClipboard();

    useEffect(() => {
        if(isOpen) {
            // Reset state when modal opens
            setStep('PLANS');
            setSelectedPlan(null);
            setSelectedBankKey(null);
            setReceiptFile(null);
            setReceiptPreview(null);
        }
    }, [isOpen]);

    const handleSelectPlan = (plan: SubscriptionPlan) => {
        setSelectedPlan(plan);
        setStep('BANK_SELECTION');
    };

    const handleSelectBank = (bankKey: string) => {
        setSelectedBankKey(bankKey);
        setStep('PAYMENT');
    };

    const generateDeepLink = (bankKey: string): string => {
        const bankDetails = paymentDetails[bankKey];
        const plan = selectedPlan;
        
        if (bankDetails && plan && bankDetails.deepLinkUrl) {
            const currency = (Object.keys(plan.prices) as Currency[]).find(c => plan.prices[c] > 0);
            if (!currency) return '#';
            const amount = plan.prices[currency];

            const finalUrl = bankDetails.deepLinkUrl
                .replace('{cardNumber}', bankDetails.cardNumber.replace(/\s/g, ''))
                .replace('{amount}', amount.toString());
            
            return finalUrl;
        }
        return '#'; // Fallback
    };

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setReceiptFile(file);
            setReceiptPreview(URL.createObjectURL(file));
        }
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedPlan || !receiptFile) return;
        submitSubscriptionRequest({
            userId,
            plan: selectedPlan,
            receiptImageUrl: URL.createObjectURL(receiptFile),
        });
        setStep('SUCCESS');
        setTimeout(() => {
            onClose();
        }, 3000);
    };

    if (!isOpen) return null;
    
    const selectedBankDetails = selectedBankKey ? paymentDetails[selectedBankKey] : null;

    return (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn" onClick={onClose} role="dialog">
            <div className="bg-brand-surface rounded-lg shadow-2xl p-6 w-full max-w-md m-4 transform transition-all" onClick={e => e.stopPropagation()}>
                
                {step === 'PLANS' && (<>
                    <div className="text-center mb-6">
                        <div className="text-yellow-400 animate-pulse-gold inline-block">
                            <span className="text-5xl" role="img" aria-hidden="true">👑</span>
                        </div>
                        <h2 className="text-2xl font-bold text-brand-text mt-2">{t('subscriptionPlans')}</h2>
                    </div>
                    <div className="space-y-3">{subscriptionPlans.map(plan => (
                        <button key={plan.id} onClick={() => handleSelectPlan(plan)} className="w-full text-left p-4 bg-brand-bg rounded-lg flex justify-between items-center transition-all hover:bg-brand-primary/20 hover:scale-105">
                            <span className="font-semibold text-brand-text">{t(plan.titleKey)}</span>
                            <span className="font-bold text-brand-primary">{getPlanPrice(plan, t)}</span>
                        </button>
                    ))}</div>
                </>)}

                {step === 'BANK_SELECTION' && (<>
                    <button onClick={() => setStep('PLANS')} className="text-brand-text-dim hover:text-brand-text flex items-center gap-2 mb-4"><ArrowLeftIcon className="w-5 h-5"/> {t('backToPlans')}</button>
                    <h2 className="text-xl font-bold text-brand-text mb-4 text-center">{t('selectBank')}</h2>
                    <div className="space-y-4">
                        {Object.keys(paymentDetails).map(bankKey => {
                            const bank = paymentDetails[bankKey];
                            return (
                                <a 
                                    key={bankKey}
                                    href={generateDeepLink(bankKey)}
                                    onClick={() => handleSelectBank(bankKey)} 
                                    className="w-full p-3 bg-white border-2 border-green-500 rounded-xl flex items-center gap-4 transition-transform hover:scale-105"
                                >
                                    <img src={bank.logoUrl} alt={`${bank.name} logo`} className="h-10 object-contain" />
                                    <span className="text-xl font-semibold" style={{color: '#4b5563'}}>{bank.name}</span>
                                </a>
                            );
                        })}
                    </div>
                </>)}

                {step === 'PAYMENT' && selectedBankDetails && (<>
                    <button onClick={() => setStep('BANK_SELECTION')} className="text-brand-text-dim hover:text-brand-text flex items-center gap-2 mb-4"><ArrowLeftIcon className="w-5 h-5"/> {t('backToBankSelection')}</button>
                    <h2 className="text-xl font-bold text-brand-text mb-2">{t('paymentInstructionsTitle')}</h2>
                    <p className="text-brand-text-dim text-sm mb-4">{t('paymentInstructionsBody')}</p>
                    <div className="bg-brand-bg p-4 rounded-lg space-y-3">
                        <div><label className="text-xs text-brand-text-dim">{t('cardNumber')}</label><div className="flex justify-between items-center"><span className="font-mono text-brand-text">{selectedBankDetails.cardNumber}</span><button onClick={() => copy(selectedBankDetails.cardNumber)} className="text-brand-text-dim hover:text-brand-primary text-xs flex items-center">{copiedText || <CopyIcon className="w-4 h-4"/>}</button></div></div>
                        <div><label className="text-xs text-brand-text-dim">{t('cardHolder')}</label><p className="text-brand-text font-semibold">{selectedBankDetails.cardHolder}</p></div>
                    </div>
                    <form onSubmit={handleSubmit} className="mt-4">
                        <label htmlFor="receipt" className="w-full text-center block cursor-pointer p-4 border-2 border-dashed border-brand-border rounded-lg text-brand-text-dim hover:border-brand-primary hover:text-brand-primary">
                           {receiptPreview ? <img src={receiptPreview} alt="Receipt Preview" className="max-h-32 mx-auto rounded"/> : <span>{t('uploadReceipt')}</span>}
                        </label>
                        <input type="file" id="receipt" accept="image/*" className="hidden" onChange={handleFileChange} required/>
                        <button type="submit" disabled={!receiptFile} className="w-full mt-4 bg-yellow-500 hover:bg-yellow-600 text-black font-bold py-3 px-4 rounded-md transition disabled:opacity-50 disabled:cursor-not-allowed">{t('submitForReview')}</button>
                    </form>
                </>)}

                {step === 'SUCCESS' && (<div className="text-center py-8">
                    <div className="text-green-400 inline-block mb-4"><svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-16 h-16"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg></div>
                    <h2 className="text-2xl font-bold text-brand-text">{t('requestSubmitted')}</h2>
                    <p className="text-brand-text-dim mt-2">{t('requestSubmittedBody')}</p>
                </div>)}
            </div>
        </div>
    );
};

export default SubscriptionModal;