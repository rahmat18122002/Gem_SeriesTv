
import React from 'react';

const SplashScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 bg-brand-bg flex flex-col items-center justify-center z-[100]">
      <div className="text-center">
        {/* Animated App Name */}
        <div className="overflow-hidden mb-8">
            <h1 
                className="text-5xl md:text-7xl font-bold text-brand-text opacity-0 animate-fadeInUp"
                style={{ animationDelay: '0.2s' }}
            >
               GEM <span className="text-brand-primary">SERIES TV</span>
            </h1>
        </div>
        
        {/* Animated Welcome Messages */}
        <div className="flex flex-col space-y-2 md:space-y-0 md:flex-row md:space-x-6 text-lg md:text-xl text-brand-text-dim">
            <p className="opacity-0 animate-fadeIn" style={{ animationDelay: '1s' }}>Welcome</p>
            <p className="opacity-0 animate-fadeIn" style={{ animationDelay: '1.3s' }}>Добро пожаловать</p>
            <p className="opacity-0 animate-fadeIn" style={{ animationDelay: '1.6s' }}>Хуш омадед</p>
            <p className="opacity-0 animate-fadeIn" style={{ animationDelay: '1.9s', direction: 'rtl', fontFamily: 'sans-serif' }}>خوش آمدید</p>
        </div>
      </div>
    </div>
  );
};

export default SplashScreen;
