
import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext.tsx';
import type { Movie, Episode } from './types.ts';
import Header from './components/Header.tsx';
import HomeScreen from './screens/HomeScreen.tsx';
import PlaylistScreen from './screens/PlaylistScreen.tsx';
import PlayerScreen from './screens/PlayerScreen.tsx';
import AdminScreen from './screens/AdminScreen.tsx';
import PasswordModal from './components/PasswordModal.tsx';
import LivePlayerScreen from './screens/LivePlayerScreen.tsx';
import ContactModal from './components/ContactModal.tsx';
import SubscriptionModal from './components/SubscriptionModal.tsx';
import { LanguageProvider, useLanguage } from './context/LanguageContext.tsx';
import { ThemeProvider } from './context/ThemeContext.tsx';
import { SettingsProvider } from './context/SettingsContext.tsx';
import SplashScreen from './components/SplashScreen.tsx';
import EarnCoinsModal from './components/EarnCoinsModal.tsx';
import LanguageSelectionScreen from './screens/LanguageSelectionScreen.tsx';
import RegistrationScreen from './screens/RegistrationScreen.tsx';
import TourGuide from './components/TourGuide.tsx';
import type { TourStep } from './components/TourGuide.tsx';
import LiveSelectionModal from './components/LiveSelectionModal.tsx';
import BottomNavBar from './components/BottomNavBar.tsx';
import LanguageSelectionModal from './components/LanguageSelectionModal.tsx';
import GetVipModal from './components/GetVipModal.tsx';
import DmcaModal from './components/DmcaModal.tsx';
import FavoritesScreen from './screens/FavoritesScreen.tsx';

type View = 'home' | 'playlist' | 'player' | 'admin' | 'live-channels' | 'live-episode' | 'favorites';
type AppState = 'selecting_language' | 'registering' | 'splashing' | 'ready';

const AppContent: React.FC = () => {
    const [appState, setAppState] = useState<AppState>('splashing');
    const [view, setView] = useState<View>('home');
    const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);
    const [selectedEpisode, setSelectedEpisode] = useState<Episode | null>(null);
    const [showPasswordModal, setShowPasswordModal] = useState(false);
    const [showContactModal, setShowContactModal] = useState(false);
    const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);
    const [showEarnCoinsModal, setShowEarnCoinsModal] = useState(false);
    const [showTour, setShowTour] = useState(false);
    const [showLiveSelectionModal, setShowLiveSelectionModal] = useState(false);
    const [showLanguageModal, setShowLanguageModal] = useState(false);
    const [showGetVipModal, setShowGetVipModal] = useState(false);
    const [showDmcaModal, setShowDmcaModal] = useState(false);


    const { movies, slides, showCreateBotButton } = useApp();
    const { isReady } = useLanguage();

    useEffect(() => {
        const languageIsSet = !!localStorage.getItem('language');
        const hasRegistered = !!localStorage.getItem('hasRegistered');

        if (languageIsSet) {
            if (!hasRegistered) {
                setAppState('registering');
            } else {
                const timer = setTimeout(() => {
                    setAppState('ready');
                }, 3500);
                return () => clearTimeout(timer);
            }
        } else {
            setAppState('selecting_language');
        }
    }, []);
    
    useEffect(() => {
        if (appState === 'ready' && isReady) {
            const hasCompletedTour = localStorage.getItem('hasCompletedTour');
            if (!hasCompletedTour) {
                setTimeout(() => {
                    setShowTour(true);
                }, 500);
            }
        }
    }, [appState, isReady]);

    const handleLanguageSelected = () => {
        const hasRegistered = !!localStorage.getItem('hasRegistered');
        if (!hasRegistered) {
            setAppState('registering');
        } else {
            setAppState('ready');
        }
    };

    const handleRegistrationComplete = () => {
        setAppState('ready');
    };

    const handleCloseTour = () => {
        setShowTour(false);
        localStorage.setItem('hasCompletedTour', 'true');
    };

    // FIX: Define the conditional step outside the main array to ensure correct type inference
    // for the `position` property and avoid assignment errors.
    const createBotStep: TourStep[] = showCreateBotButton ? [{
        selector: '[data-tour-id="create-bot-button"]',
        titleKey: 'tourCreateBotTitle',
        contentKey: 'tourCreateBotContent',
        position: 'top',
    }] : [];

    const tourSteps: TourStep[] = [
        {
            titleKey: 'tourWelcomeTitle',
            contentKey: 'tourWelcomeContent',
            position: 'center',
        },
        {
            selector: '[data-tour-id="menu-button"]',
            titleKey: 'tourMenuTitle',
            contentKey: 'tourMenuContent',
            position: 'bottom',
        },
        {
            selector: '[data-tour-id="movie-card"]',
            titleKey: 'tourMovieTitle',
            contentKey: 'tourMovieContent',
            position: 'bottom',
        },
        ...createBotStep,
        {
            selector: '[data-tour-id="share-button"]',
            titleKey: 'tourShareTitle',
            contentKey: 'tourShareContent',
            position: 'top',
        },
        {
            selector: '[data-tour-id="live-button"]',
            titleKey: 'tourLiveTitle',
            contentKey: 'tourLiveContent',
            position: 'top',
        }
    ];

    const handleSelectMovie = (movie: Movie) => {
        setSelectedMovie(movie);
        setView('playlist');
    };

    const handleSelectEpisode = (episode: Episode) => {
        setSelectedEpisode(episode);
        setView('player');
    };

    const navigateTo = (newView: View) => {
        // Reset selections when going home
        if (newView === 'home') {
            setSelectedMovie(null);
            setSelectedEpisode(null);
        }
        setView(newView);
    };
    
    const handlePasswordSuccess = () => {
        setShowPasswordModal(false);
        setView('admin');
    };

    const renderContent = () => {
        switch (view) {
            case 'playlist':
                return selectedMovie && <PlaylistScreen movie={selectedMovie} onSelectEpisode={handleSelectEpisode} onBack={() => setView('home')} />;
            case 'player':
                return selectedEpisode && <PlayerScreen episode={selectedEpisode} onBack={() => setView('playlist')} />;
            case 'admin':
                return <AdminScreen />;
            case 'live-channels':
                return <LivePlayerScreen mode="channels" onBack={() => navigateTo('home')} />;
            case 'live-episode':
                return <LivePlayerScreen mode="episode" onBack={() => navigateTo('home')} />;
            case 'favorites':
                return <FavoritesScreen onSelectMovie={handleSelectMovie} />;
            case 'home':
            default:
                return <HomeScreen slides={slides} movies={movies} onSelectMovie={handleSelectMovie} />;
        }
    };
    
    if (appState === 'splashing') {
        return <SplashScreen />;
    }

    if (appState === 'selecting_language') {
        return <LanguageSelectionScreen onLanguageSelected={handleLanguageSelected} />;
    }

    if (appState === 'registering') {
        return <RegistrationScreen onRegistrationComplete={handleRegistrationComplete} />;
    }

    return (
        <div className="min-h-screen bg-brand-bg font-sans animate-fadeIn">
            {showTour && <TourGuide steps={tourSteps} onClose={handleCloseTour} />}
            <Header 
                onNavigateHome={() => navigateTo('home')}
                onAdminIconClick={() => setShowPasswordModal(true)} 
                onShowContact={() => setShowContactModal(true)}
                onShowGetVip={() => setShowGetVipModal(true)}
                onShowDmca={() => setShowDmcaModal(true)}
                onShowFavorites={() => navigateTo('favorites')}
            />
            <main className="pt-16 pb-28">
                {renderContent()}
            </main>
            <BottomNavBar 
                onShowLanguage={() => setShowLanguageModal(true)}
                onShowLive={() => setShowLiveSelectionModal(true)}
            />
            <LiveSelectionModal 
                isOpen={showLiveSelectionModal} 
                onClose={() => setShowLiveSelectionModal(false)}
                onNavigate={navigateTo}
            />
            <LanguageSelectionModal
                isOpen={showLanguageModal}
                onClose={() => setShowLanguageModal(false)}
            />
            <PasswordModal 
                isOpen={showPasswordModal} 
                onClose={() => setShowPasswordModal(false)}
                onSuccess={handlePasswordSuccess}
            />
            <ContactModal
                isOpen={showContactModal}
                onClose={() => setShowContactModal(false)}
            />
            <SubscriptionModal
                isOpen={showSubscriptionModal}
                onClose={() => setShowSubscriptionModal(false)}
            />
            <EarnCoinsModal
                isOpen={showEarnCoinsModal}
                onClose={() => setShowEarnCoinsModal(false)}
            />
            <GetVipModal
                isOpen={showGetVipModal}
                onClose={() => setShowGetVipModal(false)}
                onShowEarnCoins={() => {
                    setShowGetVipModal(false);
                    setShowEarnCoinsModal(true);
                }}
                onShowSubscription={() => {
                    setShowGetVipModal(false);
                    setShowSubscriptionModal(true);
                }}
            />
            <DmcaModal
                isOpen={showDmcaModal}
                onClose={() => setShowDmcaModal(false)}
            />
        </div>
    );
};

const App: React.FC = () => {
    return (
        <ThemeProvider>
            <SettingsProvider>
                <LanguageProvider>
                    <AppProvider>
                        <AppContent />
                    </AppProvider>
                </LanguageProvider>
            </SettingsProvider>
        </ThemeProvider>
    );
}

export default App;
