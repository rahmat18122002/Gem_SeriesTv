import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';
import { motion } from 'motion/react';
import { UserPlus, CheckCircle2 } from 'lucide-react';

interface RegistrationScreenProps {
  onRegistrationComplete: () => void;
}

const RegistrationScreen: React.FC<RegistrationScreenProps> = ({ onRegistrationComplete }) => {
  const { t } = useLanguage();
  const [isRegistering, setIsRegistering] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const handleAutomaticRegistration = () => {
    const hasRegistered = localStorage.getItem('hasRegistered');
    if (hasRegistered) {
      onRegistrationComplete();
      return;
    }

    setIsRegistering(true);
    // Simulate registration process
    setTimeout(() => {
      localStorage.setItem('hasRegistered', 'true');
      setIsRegistering(false);
      setIsCompleted(true);
      setTimeout(() => {
        onRegistrationComplete();
      }, 1500);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center p-6 bg-black">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-primary/20 to-black opacity-50" />
      
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 w-full max-w-md bg-brand-surface/90 backdrop-blur-xl p-8 rounded-2xl border border-brand-border shadow-2xl text-center"
      >
        <div className="w-20 h-20 bg-brand-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
          {isCompleted ? (
            <CheckCircle2 className="w-10 h-10 text-green-500 animate-bounce" />
          ) : (
            <UserPlus className="w-10 h-10 text-brand-primary" />
          )}
        </div>

        <h2 className="text-3xl font-bold text-white mb-2">
          {isCompleted ? 'Registration Successful!' : 'Welcome to GEM SERIES TV'}
        </h2>
        <p className="text-gray-400 mb-8">
          {isCompleted 
            ? 'Your account has been created automatically. Enjoy your streaming!' 
            : 'To provide you with the best experience, we need to register your device.'}
        </p>

        <button
          onClick={handleAutomaticRegistration}
          disabled={isRegistering || isCompleted}
          className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-300 flex items-center justify-center space-x-3 ${
            isRegistering || isCompleted
              ? 'bg-gray-700 text-gray-400 cursor-not-allowed'
              : 'bg-brand-primary text-white hover:bg-brand-primary/90 hover:scale-[1.02] active:scale-[0.98]'
          }`}
        >
          {isRegistering ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Registering...</span>
            </>
          ) : isCompleted ? (
            <>
              <CheckCircle2 className="w-5 h-5" />
              <span>Completed</span>
            </>
          ) : (
            <>
              <UserPlus className="w-5 h-5" />
              <span>Automatic Registration</span>
            </>
          )}
        </button>

        {!isRegistering && !isCompleted && (
          <p className="mt-6 text-xs text-gray-500">
            By clicking "Automatic Registration", you agree to our Terms of Service and Privacy Policy.
          </p>
        )}
      </motion.div>
    </div>
  );
};

export default RegistrationScreen;
