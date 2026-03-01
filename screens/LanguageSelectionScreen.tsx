import React from 'react';
import { useLanguage } from '../context/LanguageContext.tsx';
import { MOCK_MOVIES } from '../data/mockData.ts';

type Language = 'en' | 'ru' | 'tg' | 'fa';

interface LanguageSelectionScreenProps {
  onLanguageSelected: () => void;
}

// Helper function to shuffle array
const shuffleArray = <T,>(array: T[]): T[] => {
    const newArray = [...array];
    for (let i = newArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
    }
    return newArray;
};

// Prepare poster URLs for the marquee
const allPosterUrls = MOCK_MOVIES.map(movie => movie.posterUrl);
const shuffledPosters = shuffleArray(allPosterUrls);
const postersRow1 = shuffledPosters.slice(0, 20);
const postersRow2 = shuffledPosters.slice(20, 40);


// Marquee component for scrolling posters
const MarqueeRow: React.FC<{ images: string[], duration: number, reverse?: boolean }> = ({ images, duration, reverse = false }) => {
    if (!images || images.length === 0) return null;
    
    return (
        <div className="flex w-full overflow-hidden">
            <div 
                className={`flex flex-shrink-0 items-center ${reverse ? 'animate-marquee-reverse' : 'animate-marquee'}`}
                style={{ '--marquee-duration': `${duration}s` } as React.CSSProperties}
            >
                {[...images, ...images].map((src, index) => (
                    <img
                        key={index}
                        src={src}
                        alt=""
                        className="w-auto h-48 sm:h-56 md:h-64 object-cover aspect-[2/3] mx-2 rounded-lg"
                        aria-hidden="true"
                        loading="lazy"
                    />
                ))}
            </div>
        </div>
    );
};


const AnimatedEmojis: React.FC = () => {
    const emojis = ['🎬', '🎥', '📺', '🍿', '🎟️', '🎞️'];
    const numEmojis = 20;

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
            {Array.from({ length: numEmojis }).map((_, i) => {
                const style = {
                    position: 'absolute',
                    top: '-10vh',
                    left: `${Math.random() * 100}vw`,
                    fontSize: `${Math.random() * 2 + 2}rem`, // 2rem to 4rem
                    animationDuration: `${Math.random() * 15 + 10}s`,
                    animationDelay: `${Math.random() * 10}s`,
                    '--start-x': `${(Math.random() - 0.5) * 20}vw`,
                    '--end-x': `${(Math.random() - 0.5) * 20}vw`,
                    '--drift-rotate': `${(Math.random() - 0.5) * 720}deg`,
                } as React.CSSProperties;

                return (
                    <span
                        key={i}
                        className="animate-drift opacity-0"
                        style={style}
                    >
                        {emojis[i % emojis.length]}
                    </span>
                );
            })}
        </div>
    );
};

const LanguageSelectionScreen: React.FC<LanguageSelectionScreenProps> = ({ onLanguageSelected }) => {
  const { setLanguage } = useLanguage();

  const handleSelect = (lang: Language) => {
    setLanguage(lang);
    onLanguageSelected();
  };

  const languages: { code: Language; name: string; welcome: string; }[] = [
    { code: 'en', name: 'English', welcome: 'Welcome' },
    { code: 'ru', name: 'Русский', welcome: 'Добро пожаловать' },
    { code: 'tg', name: 'Тоҷикӣ', welcome: 'Хуш омадед' },
    { code: 'fa', name: 'فارسی', welcome: 'خوش آمدید' },
  ];

  return (
    <div 
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center p-4 overflow-hidden bg-black"
    >
      <div className="absolute inset-0 flex flex-col justify-center gap-4 opacity-30 transform -rotate-12 scale-125">
        <MarqueeRow images={postersRow1} duration={150} />
        <MarqueeRow images={postersRow2} duration={150} reverse />
      </div>

      <div className="absolute inset-0 bg-black/75"></div>
      <AnimatedEmojis />

      <div className="relative z-10 text-center w-full max-w-md animate-fadeIn">
        <div className="overflow-hidden mb-8">
            <h1 
                className="text-5xl md:text-7xl font-bold text-white opacity-0 animate-fadeInUp"
                style={{ animationDelay: '0.2s', textShadow: '0 2px 8px rgba(0,0,0,0.5)' }}
            >
               GEM <span className="text-brand-primary">SERIES TV</span>
            </h1>
        </div>

        <div className="flex flex-col space-y-2 md:space-y-0 md:flex-row md:space-x-6 text-lg md:text-xl text-gray-300 items-center justify-center mb-8">
            {languages.map((lang, index) => (
                <p key={lang.code} className="opacity-0 animate-fadeIn" style={{ animationDelay: `${1 + index * 0.3}s` }}>{lang.welcome}</p>
            ))}
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 opacity-0 animate-fadeInUp" style={{ animationDelay: '1.8s' }}>
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleSelect(lang.code)}
              className="w-full text-lg font-semibold p-4 bg-brand-surface/90 backdrop-blur-md text-white rounded-lg shadow-lg transition-all duration-300 hover:bg-brand-primary hover:text-white hover:scale-105 border border-brand-border"
            >
              {lang.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LanguageSelectionScreen;