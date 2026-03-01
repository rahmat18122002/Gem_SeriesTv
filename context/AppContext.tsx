import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import type { Movie, Slide, Episode, LiveStreamInfo, TVChannel, SubscriptionPlan, SubscriptionRequest, PaymentDetails, Currency, BankDetails, VideoQuality } from '../types.ts';
import { MOCK_MOVIES, MOCK_SLIDES, MOCK_TV_CHANNELS, INITIAL_CATEGORIES, NEWLY_ADDED_KEY, INITIAL_SUBSCRIPTION_PLANS } from '../data/mockData.ts';

type SubscriptionStatus = 'none' | 'pending' | 'active';
type Subscription = {
  status: SubscriptionStatus;
  expiryDate: string | null;
}

interface AppContextType {
  slides: Slide[];
  movies: Movie[];
  categories: string[];
  tvChannels: TVChannel[];
  liveStreamInfo: LiveStreamInfo | null;
  contactInfo: string | null;
  createBotUrl: string | null;
  carouselSpeeds: { [key: string]: number };
  userId: string;
  subscription: Subscription;
  subscriptionRequests: SubscriptionRequest[];
  subscriptionPlans: SubscriptionPlan[];
  paymentDetails: PaymentDetails;
  userBalance: number;
  coinsPerAd: number;
  vipCostInCoins: number;
  showCreateBotButton: boolean;
  favoriteMovieIds: string[];
  showQualityBadge: boolean;
  showEpisodeCount: boolean;
  showViewCount: boolean;
  showCoinBalance: boolean;
  showOnlineUsers: boolean;
  showLikeButton: boolean;
  showShareButton: boolean;

  addSlide: (slide: Omit<Slide, 'id'>) => void;
  addMovie: (movie: Omit<Movie, 'id' | 'episodes' | 'createdAt'>) => void;
  addEpisode: (movieId: string, episode: Omit<Episode, 'id' | 'createdAt'>) => void;
  deleteSlide: (slideId: string) => void;
  deleteMovie: (movieId: string) => void;
  deleteEpisode: (movieId: string, episodeId: string) => void;
  setLiveStreamInfo: (info: LiveStreamInfo | null) => void;
  setCreateBotUrl: (url: string | null) => void;
  setCarouselSpeeds: (speeds: { [key: string]: number }) => void;
  updateMovie: (updatedMovie: Partial<Movie> & { id: string }) => void;
  submitSubscriptionRequest: (request: Omit<SubscriptionRequest, 'id' | 'createdAt' | 'status'>) => void;
  approveSubscriptionRequest: (requestId: string) => void;
  rejectSubscriptionRequest: (requestId: string) => void;
  unlockVip: (code: string) => boolean;
  updateSubscriptionPlan: (planId: string, newPrices: Record<Currency, number>) => void;
  updatePaymentDetails: (details: PaymentDetails) => void;
  addUserBalance: (amount: number) => void;
  purchaseVipWithCoins: () => boolean;
  updateCoinsPerAd: (amount: number) => void;
  updateVipCostInCoins: (amount: number) => void;
  setShowCreateBotButton: (show: boolean) => void;
  updateCategory: (oldName: string, newName: string) => void;
  addCategory: (categoryName: string) => boolean;
  deleteCategory: (categoryName: string) => boolean;
  toggleFavoriteMovie: (movieId: string) => void;
  setShowQualityBadge: (show: boolean) => void;
  setShowEpisodeCount: (show: boolean) => void;
  setShowViewCount: (show: boolean) => void;
  setShowCoinBalance: (show: boolean) => void;
  setShowOnlineUsers: (show: boolean) => void;
  setShowLikeButton: (show: boolean) => void;
  setShowShareButton: (show: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const initialSpeeds = {
  [NEWLY_ADDED_KEY]: 5,
  ...Object.fromEntries(INITIAL_CATEGORIES.map(cat => [cat, 5]))
};

const INITIAL_PAYMENT_DETAILS: PaymentDetails = {
  dushanbe_city: {
    name: 'Душанбе Сити',
    logoUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAKIAAABBCAMAAAD25aMhAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAPUExURf///85AAdNmAP9/P//b0x9B1gAAAAF0Uk5TAEDm2GYAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAGQSURBVGhD7ZlRbsMgDESp7Lr/y25E2qYkgrYxWSA/kGT87wCS2Iqgqj89vV7tB4gI/iDCgQoHOtzoQKEDHY51oMKBDgc63OhAoQMdjnWgwgEOBzpYcKC6gA4HOtzoQKEAVYc6HOhAoQNVhzoc6ECgA1UMdDjQgUIHqhjocKADhQ5UMdDhQAeKHChzoMKBDhQ50OFAB4ocKHLEyZ2z5sH29/rX3z5k0gOEDlQ50OFAB4ocqHKgQwcqHOhAoQNVjnQg0IEKB6oc6UCgAwUMdDjQgUIHqhjocKADhQ5UMdDhQAeKHChzoMKBDhQ50OFAB4ocKHLEyWv79df29143D3mYtAVUMdDhQAeKHKhioMODDhQ5UMVAB4cdKHL+A+r4/s/i5qHbSS6iO7sKzV3V7d3d2a7uGMRq1k1t2/VwB6k750+q9pMOGB1o/f8HFP2jxl7Vnd0+p+/u7I5VnVUNVvVUVb+tqro94Cg9oMMhLQZ0kLQDOrjUgQ4HOtzoQKEAVYc6HOhAoQNVhzoc6ECgA1UMdDjQgUIHqhjocKADhQ5UMdDhQAeKHCgAC5i5P1kH0t57AAAAAElFTkSuQmCC',
    cardNumber: '1111 2222 3333 4444',
    cardHolder: 'GEM SERIES TV ADMIN',
    deepLinkUrl: 'https://dc.tj/payment-by-card?card={cardNumber}&amount={amount}',
  },
  eskhata_bank: {
    name: 'Эсхата Банк',
    logoUrl: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJAAAABBCAMAAAAsa2m3AAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAMUExURf///wA2Zv8zMwAyMzMzM3yQxsMAAAADdFJOU///ANfKDUEAAAAJcEhZcwAADsMAAA7DAcdvqGQAAAHCSURBVHja7ZvRboMwDEVDcsD//8s9GNJkK23NB5Pz2iV55pIUNw2qqp4+nU77gIgQCyAWQCwAsQBiAcQCkAcQC2AsQCwAsQBiAcQCkAcQCyAWADkAsQBiAcQC6fIQy5WXd0e8vXo/b7M5t0Xn6bU893T79G2e3n17N9g7e+9v8PeDPX3y0N5lAcQCiAUQCzTzEFNd1+9+8qj/Hk4v9Pj7k2m593v99HiePn/2bC8A0gGIBRAFIOsByASIBeh9CO3q6/f/pD6WpL/n6fU8/T7dPm/zaS+A0gGIBRAFIOsByASIBeh9CG3q6/f/JD6W5H+QpL+oA4gFEAsQCxALIJeXNfT50V56/N2t3R58vM/j7aTfN7s/8/h8m4d3d+4f9T7c3t37m92vO3/2+7yvA8gCiAUQCyASIBeALIAsQFiAsADkAcQCxALIAsQCxAKIBZALQBYgLEAsALIAsQBiAcQCkAcQC2AsQCwAsQBiAcQCkAcQCyAWADkAsQBiAcQCiAUQCxALIFcBFgDP0w9P2T06jwAAAABJRU5ErkJggg==',
    cardNumber: '5555 6666 7777 8888',
    cardHolder: 'GEM SERIES TV ADMIN',
    deepLinkUrl: 'https://eskhatabank.tj/transfer?recipient={cardNumber}&amount={amount}',
  }
};


const getInitialState = <T,>(key: string, defaultValue: T): T => {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
        console.warn(`Error reading localStorage key "${key}":`, error);
        return defaultValue;
    }
};

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [slides, setSlides] = useState<Slide[]>(() => getInitialState('slides', MOCK_SLIDES));
  const [movies, setMovies] = useState<Movie[]>(() => getInitialState('movies', MOCK_MOVIES));
  const [categories, setCategories] = useState<string[]>(() => getInitialState('categories', INITIAL_CATEGORIES));
  const [tvChannels] = useState<TVChannel[]>(MOCK_TV_CHANNELS);
  const [liveStreamInfo, setLiveStreamInfo] = useState<LiveStreamInfo | null>(() => getInitialState('liveStreamInfo', null));
  const [contactInfo] = useState<string | null>(() => getInitialState('contactInfo', 'seriesgem1tv@gmail.com'));
  const [createBotUrl, setCreateBotUrlState] = useState<string | null>(() => getInitialState('createBotUrl', 'https://t.me/GemSeriesTV_Admin'));
  const [carouselSpeeds, setCarouselSpeedsState] = useState<{ [key: string]: number }>(() => getInitialState('carouselSpeeds', initialSpeeds));
  const [userId] = useState<string>(() => getInitialState('userId', crypto.randomUUID()));
  const [subscription, setSubscription] = useState<Subscription>(() => getInitialState('subscription', { status: 'none', expiryDate: null }));
  const [subscriptionRequests, setSubscriptionRequests] = useState<SubscriptionRequest[]>(() => getInitialState('subscriptionRequests', []));
  const [subscriptionPlans, setSubscriptionPlans] = useState<SubscriptionPlan[]>(() => getInitialState('subscriptionPlans', INITIAL_SUBSCRIPTION_PLANS));
  const [paymentDetails, setPaymentDetails] = useState<PaymentDetails>(() => {
    const details = getInitialState('paymentDetails', INITIAL_PAYMENT_DETAILS);
    // Simple migration for old data structure from localStorage
    Object.keys(details).forEach(key => {
        if (details[key] && !('deepLinkUrl' in details[key])) {
            const initialBankDetails = INITIAL_PAYMENT_DETAILS[key];
            details[key].deepLinkUrl = initialBankDetails ? initialBankDetails.deepLinkUrl : '';
        }
    });
    return details;
  });
  const [userBalance, setUserBalance] = useState<number>(() => getInitialState('userBalance', 0));
  const [coinsPerAd, setCoinsPerAd] = useState<number>(() => getInitialState('coinsPerAd', 10));
  const [vipCostInCoins, setVipCostInCoins] = useState<number>(() => getInitialState('vipCostInCoins', 3000));
  const [showCreateBotButton, setShowCreateBotButton] = useState<boolean>(() => getInitialState('showCreateBotButton', true));
  const [favoriteMovieIds, setFavoriteMovieIds] = useState<string[]>(() => getInitialState('favoriteMovieIds', []));
  const [showQualityBadge, setShowQualityBadge] = useState<boolean>(() => getInitialState('showQualityBadge', true));
  const [showEpisodeCount, setShowEpisodeCount] = useState<boolean>(() => getInitialState('showEpisodeCount', true));
  const [showViewCount, setShowViewCount] = useState<boolean>(() => getInitialState('showViewCount', true));
  const [showCoinBalance, setShowCoinBalance] = useState<boolean>(() => getInitialState('showCoinBalance', true));
  const [showOnlineUsers, setShowOnlineUsers] = useState<boolean>(() => getInitialState('showOnlineUsers', true));
  const [showLikeButton, setShowLikeButton] = useState<boolean>(() => getInitialState('showLikeButton', true));
  const [showShareButton, setShowShareButton] = useState<boolean>(() => getInitialState('showShareButton', true));


  useEffect(() => { localStorage.setItem('slides', JSON.stringify(slides)); }, [slides]);
  useEffect(() => { localStorage.setItem('movies', JSON.stringify(movies)); }, [movies]);
  useEffect(() => { localStorage.setItem('categories', JSON.stringify(categories)); }, [categories]);
  useEffect(() => { localStorage.setItem('liveStreamInfo', JSON.stringify(liveStreamInfo)); }, [liveStreamInfo]);
  useEffect(() => { localStorage.setItem('contactInfo', JSON.stringify(contactInfo)); }, [contactInfo]);
  useEffect(() => { localStorage.setItem('createBotUrl', JSON.stringify(createBotUrl)); }, [createBotUrl]);
  useEffect(() => { localStorage.setItem('carouselSpeeds', JSON.stringify(carouselSpeeds)); }, [carouselSpeeds]);
  useEffect(() => { localStorage.setItem('userId', JSON.stringify(userId)); }, [userId]);
  useEffect(() => { localStorage.setItem('subscription', JSON.stringify(subscription)); }, [subscription]);
  useEffect(() => { localStorage.setItem('subscriptionRequests', JSON.stringify(subscriptionRequests)); }, [subscriptionRequests]);
  useEffect(() => { localStorage.setItem('subscriptionPlans', JSON.stringify(subscriptionPlans)); }, [subscriptionPlans]);
  useEffect(() => { localStorage.setItem('paymentDetails', JSON.stringify(paymentDetails)); }, [paymentDetails]);
  useEffect(() => { localStorage.setItem('userBalance', JSON.stringify(userBalance)); }, [userBalance]);
  useEffect(() => { localStorage.setItem('coinsPerAd', JSON.stringify(coinsPerAd)); }, [coinsPerAd]);
  useEffect(() => { localStorage.setItem('vipCostInCoins', JSON.stringify(vipCostInCoins)); }, [vipCostInCoins]);
  useEffect(() => { localStorage.setItem('showCreateBotButton', JSON.stringify(showCreateBotButton)); }, [showCreateBotButton]);
  useEffect(() => { localStorage.setItem('favoriteMovieIds', JSON.stringify(favoriteMovieIds)); }, [favoriteMovieIds]);
  useEffect(() => { localStorage.setItem('showQualityBadge', JSON.stringify(showQualityBadge)); }, [showQualityBadge]);
  useEffect(() => { localStorage.setItem('showEpisodeCount', JSON.stringify(showEpisodeCount)); }, [showEpisodeCount]);
  useEffect(() => { localStorage.setItem('showViewCount', JSON.stringify(showViewCount)); }, [showViewCount]);
  useEffect(() => { localStorage.setItem('showCoinBalance', JSON.stringify(showCoinBalance)); }, [showCoinBalance]);
  useEffect(() => { localStorage.setItem('showOnlineUsers', JSON.stringify(showOnlineUsers)); }, [showOnlineUsers]);
  useEffect(() => { localStorage.setItem('showLikeButton', JSON.stringify(showLikeButton)); }, [showLikeButton]);
  useEffect(() => { localStorage.setItem('showShareButton', JSON.stringify(showShareButton)); }, [showShareButton]);
  
  useEffect(() => {
    if (subscription.status === 'active' && subscription.expiryDate) {
      if (new Date(subscription.expiryDate) < new Date()) {
        setSubscription({ status: 'none', expiryDate: null });
      }
    }
  }, [subscription.status, subscription.expiryDate]);

  const updateMovie = (updatedMovie: Partial<Movie> & { id: string }) => {
    setMovies(prevMovies => prevMovies.map(movie => movie.id === updatedMovie.id ? { ...movie, ...updatedMovie } : movie));
  };
  
  const addSlide = (slide: Omit<Slide, 'id'>) => {
    const newSlide: Slide = { ...slide, id: `slide-${Date.now()}` };
    setSlides(prevSlides => [newSlide, ...prevSlides]);
  };

  const addMovie = (movie: Omit<Movie, 'id' | 'episodes' | 'createdAt'>) => {
    const newMovie: Movie = { ...movie, id: `movie-${Date.now()}`, episodes: [], createdAt: new Date().toISOString() };
    setMovies(prevMovies => [newMovie, ...prevMovies]);
  };

  const addEpisode = (movieId: string, episode: Omit<Episode, 'id' | 'createdAt'>) => {
    const newEpisode: Episode = { ...episode, id: `ep-${Date.now()}`, createdAt: new Date().toISOString() };
    setMovies(prevMovies => prevMovies.map(movie => movie.id === movieId ? { ...movie, episodes: [...movie.episodes, newEpisode] } : movie));
  };

  const deleteSlide = (slideId: string) => {
    setSlides(prevSlides => prevSlides.filter(slide => slide.id !== slideId));
  };

  const deleteMovie = (movieId: string) => {
    setMovies(prevMovies => prevMovies.filter(movie => movie.id !== movieId));
    setFavoriteMovieIds(prev => prev.filter(id => id !== movieId));
  };

  const deleteEpisode = (movieId: string, episodeId: string) => {
    setMovies(prevMovies => prevMovies.map(movie => movie.id === movieId ? { ...movie, episodes: movie.episodes.filter(ep => ep.id !== episodeId) } : movie));
  };

  const setCreateBotUrl = (url: string | null) => {
    setCreateBotUrlState(url);
  };

  const setCarouselSpeeds = (speeds: { [key: string]: number }) => {
    setCarouselSpeedsState(speeds);
  };
  
  const submitSubscriptionRequest = (request: Omit<SubscriptionRequest, 'id' | 'createdAt' | 'status'>) => {
    const newRequest: SubscriptionRequest = {
      ...request,
      id: `req-${Date.now()}`,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };
    setSubscriptionRequests(prev => [...prev, newRequest]);
    if (request.userId === userId) {
      setSubscription(prev => ({ ...prev, status: 'pending' }));
    }
  };

  const approveSubscriptionRequest = (requestId: string) => {
    let targetUserId = '';
    let targetPlan: SubscriptionPlan | null = null;
    
    setSubscriptionRequests(prev => prev.map(req => {
      if (req.id === requestId) {
        targetUserId = req.userId;
        targetPlan = req.plan;
        return { ...req, status: 'approved' };
      }
      return req;
    }));
    
    if (targetUserId === userId && targetPlan) {
      const expiryDate = new Date();
      if (targetPlan.durationDays) {
        expiryDate.setDate(expiryDate.getDate() + targetPlan.durationDays);
      } else if (targetPlan.durationMonths) {
        expiryDate.setMonth(expiryDate.getMonth() + targetPlan.durationMonths);
      }
      setSubscription({ status: 'active', expiryDate: expiryDate.toISOString() });
    }
  };
  
  const rejectSubscriptionRequest = (requestId: string) => {
     let targetUserId = '';
     setSubscriptionRequests(prev => prev.map(req => {
      if (req.id === requestId) {
        targetUserId = req.userId;
        return { ...req, status: 'rejected' };
      }
      return req;
    }));
    if (targetUserId === userId) {
      setSubscription(prev => ({ ...prev, status: 'none' }));
    }
  };

  const unlockVip = (code: string): boolean => {
    const VIP_CODE = '2024';
    if (code === VIP_CODE) {
      const expiryDate = new Date();
      expiryDate.setFullYear(expiryDate.getFullYear() + 1);
      setSubscription({ status: 'active', expiryDate: expiryDate.toISOString() });
      return true;
    }
    return false;
  };
  
  const addUserBalance = (amount: number) => {
    setUserBalance(prev => prev + amount);
  };

  const purchaseVipWithCoins = (): boolean => {
    if (userBalance >= vipCostInCoins) {
      setUserBalance(prev => prev - vipCostInCoins);
      const expiryDate = new Date();
      expiryDate.setMonth(expiryDate.getMonth() + 1); // 1 month VIP from coins
      setSubscription({ status: 'active', expiryDate: expiryDate.toISOString() });
      return true;
    }
    return false;
  };

  const updateSubscriptionPlan = (planId: string, newPrices: Record<Currency, number>) => {
    setSubscriptionPlans(prev => prev.map(plan => 
      plan.id === planId ? { ...plan, prices: newPrices } : plan
    ));
  };
  
  const updatePaymentDetails = (details: PaymentDetails) => {
    setPaymentDetails(details);
  };
  
  const updateCoinsPerAd = (amount: number) => {
    if (amount > 0) {
        setCoinsPerAd(amount);
    }
  };

  const updateVipCostInCoins = (amount: number) => {
    if (amount > 0) {
        setVipCostInCoins(amount);
    }
  };
  
  const updateCategory = (oldName: string, newName: string) => {
    if (!newName || oldName === newName) return;

    setCategories(prev => prev.map(c => (c === oldName ? newName : c)));

    setMovies(prev => prev.map(m => (m.category === oldName ? { ...m, category: newName } : m)));

    setCarouselSpeedsState(prev => {
        if (oldName in prev) {
            const newSpeeds = { ...prev };
            newSpeeds[newName] = newSpeeds[oldName];
            delete newSpeeds[oldName];
            return newSpeeds;
        }
        return prev;
    });
  };
  
  const addCategory = (categoryName: string): boolean => {
    const trimmedName = categoryName.trim();
    if (!trimmedName || categories.find(c => c.toLowerCase() === trimmedName.toLowerCase())) {
        return false; // Already exists or is empty
    }
    setCategories(prev => [...prev, trimmedName]);
    setCarouselSpeedsState(prev => ({ ...prev, [trimmedName]: 5 }));
    return true;
  };

  const deleteCategory = (categoryName: string): boolean => {
    const moviesInCategory = movies.some(m => m.category === categoryName);
    if (moviesInCategory) {
        return false; // Cannot delete, movies exist in this category
    }
    setCategories(prev => prev.filter(c => c !== categoryName));
    setCarouselSpeedsState(prev => {
        const newSpeeds = { ...prev };
        delete newSpeeds[categoryName];
        return newSpeeds;
    });
    return true;
  };

  const toggleFavoriteMovie = (movieId: string) => {
    setFavoriteMovieIds(prev => 
        prev.includes(movieId) 
            ? prev.filter(id => id !== movieId)
            : [...prev, movieId]
    );
  };

  const value = {
    slides, movies, categories, tvChannels, liveStreamInfo, contactInfo, createBotUrl, carouselSpeeds, userId, subscription, subscriptionRequests,
    subscriptionPlans, paymentDetails, userBalance, coinsPerAd, vipCostInCoins, showCreateBotButton, favoriteMovieIds,
    showQualityBadge, showEpisodeCount, showViewCount, showCoinBalance, showOnlineUsers, showLikeButton, showShareButton,
    addSlide, addMovie, addEpisode, deleteSlide, deleteMovie, deleteEpisode, setLiveStreamInfo,
    setCreateBotUrl, setCarouselSpeeds, updateMovie, submitSubscriptionRequest, approveSubscriptionRequest, rejectSubscriptionRequest,
    unlockVip, updateSubscriptionPlan, updatePaymentDetails, addUserBalance, purchaseVipWithCoins, updateCoinsPerAd, updateVipCostInCoins,
    setShowCreateBotButton, updateCategory, addCategory, deleteCategory, toggleFavoriteMovie,
    setShowQualityBadge, setShowEpisodeCount, setShowViewCount,
    setShowCoinBalance, setShowOnlineUsers, setShowLikeButton, setShowShareButton,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = (): AppContextType => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};