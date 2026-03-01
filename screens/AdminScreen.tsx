import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext.tsx';
import { useLanguage } from '../context/LanguageContext.tsx';
import { useSettings } from '../context/SettingsContext.tsx';
import type { LiveStreamInfo, Movie, Currency, PaymentDetails, SubscriptionPlan, BankDetails, VideoQuality } from '../types.ts';
import { NEWLY_ADDED_KEY } from '../data/mockData.ts';

// Icons
const TrashIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.124-2.033-2.124H8.033c-1.12 0-2.033.944-2.033 2.124v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
    </svg>
);

const ChevronDownIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
    </svg>
);

const EditIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
    </svg>
);

const AdminScreen: React.FC = () => {
    const { 
        movies, slides, categories, addSlide, addMovie, addEpisode, 
        setLiveStreamInfo, liveStreamInfo,
        deleteSlide, deleteMovie, deleteEpisode,
        carouselSpeeds, setCarouselSpeeds,
        updateMovie, subscriptionRequests, approveSubscriptionRequest, rejectSubscriptionRequest,
        subscriptionPlans, paymentDetails, updateSubscriptionPlan, updatePaymentDetails,
        coinsPerAd, updateCoinsPerAd, vipCostInCoins, updateVipCostInCoins, showCreateBotButton,
        setShowCreateBotButton, createBotUrl, setCreateBotUrl, updateCategory, addCategory, deleteCategory,
        showQualityBadge, setShowQualityBadge, showEpisodeCount, setShowEpisodeCount, showViewCount, setShowViewCount,
        showCoinBalance, setShowCoinBalance, showOnlineUsers, setShowOnlineUsers, showLikeButton, setShowLikeButton, showShareButton, setShowShareButton
    } = useApp();
    const { t } = useLanguage();
    const { appNamePart1, setAppNamePart1, appNamePart2, setAppNamePart2, primaryColor, setPrimaryColor } = useSettings();

    const [activeTab, setActiveTab] = useState('subscriptions');
    const [expandedMovieId, setExpandedMovieId] = useState<string | null>(null);

    const [slideTitle, setSlideTitle] = useState('');
    const [slideSubtitle, setSlideSubtitle] = useState('');
    const [slideImage, setSlideImage] = useState<File | null>(null);
    const [slideButtonText, setSlideButtonText] = useState('');
    const [slideButtonUrl, setSlideButtonUrl] = useState('');
    const [slideDuration, setSlideDuration] = useState(5);
    const [movieTitle, setMovieTitle] = useState('');
    const [moviePoster, setMoviePoster] = useState<File | null>(null);
    const [movieTrailerFile, setMovieTrailerFile] = useState<File | null>(null);
    const [movieCategory, setMovieCategory] = useState('');
    const [movieIsVip, setMovieIsVip] = useState(false);
    const [movieTrailerUrl, setMovieTrailerUrl] = useState('');
    const [movieMaxQuality, setMovieMaxQuality] = useState<'HD' | '4K' | ''>('');
    const [selectedMovieId, setSelectedMovieId] = useState('');
    const [episodeTitle, setEpisodeTitle] = useState('');
    const [episodeSeason, setEpisodeSeason] = useState(1);
    const [episodeNumber, setEpisodeNumber] = useState(1);
    const [episodeDescription, setEpisodeDescription] = useState('');
    const [episodeVideoUrl1080p, setEpisodeVideoUrl1080p] = useState('');
    const [episodeVideoUrl720p, setEpisodeVideoUrl720p] = useState('');
    const [episodeVideoUrl480p, setEpisodeVideoUrl480p] = useState('');
    const [episodeTelegramUrl, setEpisodeTelegramUrl] = useState('');
    const [liveTitle, setLiveTitle] = useState('');
    const [liveThumbnail, setLiveThumbnail] = useState<File | null>(null);
    const [liveSchedule, setLiveSchedule] = useState('');
    const [liveUrl1080p, setLiveUrl1080p] = useState('');
    const [liveUrl720p, setLiveUrl720p] = useState('');
    const [liveUrl480p, setLiveUrl480p] = useState('');
    const [botUrl, setBotUrl] = useState(createBotUrl || '');
    const [speeds, setSpeeds] = useState(carouselSpeeds);
    
    const [localPlans, setLocalPlans] = useState<SubscriptionPlan[]>(subscriptionPlans);
    const [localCategories, setLocalCategories] = useState<string[]>(categories);
    const [newCategoryName, setNewCategoryName] = useState('');
    const [cardDetails, setCardDetails] = useState<PaymentDetails>(paymentDetails);
    const [coinsSetting, setCoinsSetting] = useState(coinsPerAd);
    const [vipCost, setVipCost] = useState(vipCostInCoins);

    const [localAppNamePart1, setLocalAppNamePart1] = useState(appNamePart1);
    const [localAppNamePart2, setLocalAppNamePart2] = useState(appNamePart2);
    const [localPrimaryColor, setLocalPrimaryColor] = useState(primaryColor);

    const [message, setMessage] = useState<{type: 'success' | 'error', text: string} | null>(null);

    // Edit Movie State
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);
    const [editingMovie, setEditingMovie] = useState<Movie | null>(null);
    const [editMovieTitle, setEditMovieTitle] = useState('');
    const [editMovieCategory, setEditMovieCategory] = useState('');
    const [editMovieIsVip, setEditMovieIsVip] = useState(false);
    const [editMovieTrailerUrl, setEditMovieTrailerUrl] = useState('');
    const [editMovieTrailerFile, setEditMovieTrailerFile] = useState<File | null>(null);
    const [editMoviePosterFile, setEditMoviePosterFile] = useState<File | null>(null);
    const [editMovieMaxQuality, setEditMovieMaxQuality] = useState<'HD' | '4K' | ''>('');


    useEffect(() => {
        setLocalCategories(categories);
    }, [categories]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, setter: React.Dispatch<React.SetStateAction<File | null>>) => {
        if (e.target.files && e.target.files[0]) {
            setter(e.target.files[0]);
        }
    };
    
    const showMessage = (textKey: string, type: 'success' | 'error') => {
        setMessage({text: t(textKey), type});
        setTimeout(() => setMessage(null), 3000);
    }

    const handleAddSlide = (e: React.FormEvent) => { e.preventDefault(); if (!slideTitle || !slideSubtitle || !slideImage) { showMessage('slideError', 'error'); return; } addSlide({ title: slideTitle, subtitle: slideSubtitle, imageUrl: URL.createObjectURL(slideImage), buttonText: slideButtonText, buttonUrl: slideButtonUrl, duration: slideDuration }); setSlideTitle(''); setSlideSubtitle(''); setSlideImage(null); setSlideButtonText(''); setSlideButtonUrl(''); setSlideDuration(5); (document.getElementById('slideImage') as HTMLInputElement).value = ''; showMessage('slideSuccess', 'success'); };
    const handleAddMovie = (e: React.FormEvent) => { 
        e.preventDefault(); 
        if (!movieTitle || !moviePoster || !movieCategory) { 
            showMessage('movieError', 'error'); 
            return; 
        } 
        
        const trailerUrl = movieTrailerFile ? URL.createObjectURL(movieTrailerFile) : movieTrailerUrl;
        
        addMovie({ 
            title: movieTitle, 
            posterUrl: URL.createObjectURL(moviePoster), 
            category: movieCategory, 
            isVip: movieIsVip, 
            trailerUrl: trailerUrl, 
            maxQuality: movieMaxQuality || undefined 
        }); 
        
        setMovieTitle(''); 
        setMoviePoster(null); 
        setMovieTrailerFile(null);
        setMovieCategory(''); 
        setMovieIsVip(false); 
        setMovieTrailerUrl(''); 
        setMovieMaxQuality(''); 
        (document.getElementById('moviePoster') as HTMLInputElement).value = ''; 
        if (document.getElementById('movieTrailerFile')) (document.getElementById('movieTrailerFile') as HTMLInputElement).value = '';
        (document.getElementById('movieCategory') as HTMLSelectElement).value = ''; 
        showMessage('movieSuccess', 'success'); 
    };
    const handleAddEpisode = (e: React.FormEvent) => { 
        e.preventDefault(); 
        const videoUrls: VideoQuality[] = []; 
        if (episodeVideoUrl1080p) videoUrls.push({ quality: '1080p', url: episodeVideoUrl1080p }); 
        if (episodeVideoUrl720p) videoUrls.push({ quality: '720p', url: episodeVideoUrl720p }); 
        if (episodeVideoUrl480p) videoUrls.push({ quality: '480p', url: episodeVideoUrl480p }); 
        videoUrls.sort((a, b) => parseInt(b.quality) - parseInt(a.quality)); 
        
        if (!selectedMovieId || !episodeTitle || (videoUrls.length === 0 && !episodeTelegramUrl)) { 
            showMessage('episodeError', 'error'); 
            return; 
        } 
        
        addEpisode(selectedMovieId, { 
            title: episodeTitle, 
            season: episodeSeason, 
            episodeNumber: episodeNumber, 
            description: episodeDescription, 
            videoUrls,
            telegramUrl: episodeTelegramUrl
        }); 
        
        setEpisodeTitle(''); 
        setEpisodeDescription(''); 
        setEpisodeVideoUrl1080p(''); 
        setEpisodeVideoUrl720p(''); 
        setEpisodeVideoUrl480p(''); 
        setEpisodeTelegramUrl('');
        setEpisodeSeason(1); 
        setEpisodeNumber(1); 
        showMessage('episodeSuccess', 'success'); 
    };
    const handleScheduleStream = (e: React.FormEvent) => { e.preventDefault(); const streamUrls: VideoQuality[] = []; if (liveUrl1080p) streamUrls.push({ quality: '1080p', url: liveUrl1080p }); if (liveUrl720p) streamUrls.push({ quality: '720p', url: liveUrl720p }); if (liveUrl480p) streamUrls.push({ quality: '480p', url: liveUrl480p }); if (!liveTitle || !liveThumbnail || !liveSchedule || streamUrls.length === 0) { showMessage('liveStreamError', 'error'); return; } const newStreamInfo: LiveStreamInfo = { title: liveTitle, thumbnailUrl: URL.createObjectURL(liveThumbnail), scheduledTime: new Date(liveSchedule).toISOString(), streamUrls }; setLiveStreamInfo(newStreamInfo); setLiveTitle(''); setLiveThumbnail(null); setLiveSchedule(''); setLiveUrl1080p(''); setLiveUrl720p(''); setLiveUrl480p(''); (document.getElementById('liveThumbnail') as HTMLInputElement).value = ''; showMessage('streamScheduledSuccess', 'success'); };
    const handleClearLiveStream = () => { setLiveStreamInfo(null); showMessage('streamClearedSuccess', 'success'); };
    const handleSetBotUrl = (e: React.FormEvent) => { e.preventDefault(); setCreateBotUrl(botUrl); showMessage('createBotUrlSuccess', 'success'); };
    const handleSpeedChange = (category: string, value: string) => { const newSpeed = parseInt(value, 10) || 5; setSpeeds(prev => ({ ...prev, [category]: Math.max(1, newSpeed) })); };
    const handleSetCarouselSpeeds = (e: React.FormEvent) => { e.preventDefault(); setCarouselSpeeds(speeds); showMessage('carouselSpeedsSuccess', 'success'); };
    const handleDeleteSlide = (slideId: string) => { deleteSlide(slideId); showMessage('deleteSuccess', 'success'); };
    const handleDeleteMovie = (movieId: string) => { deleteMovie(movieId); showMessage('deleteSuccess', 'success'); };
    const handleDeleteEpisode = (movieId: string, episodeId: string) => { deleteEpisode(movieId, episodeId); showMessage('deleteSuccess', 'success'); };
    
    const handleApprove = (id: string) => { approveSubscriptionRequest(id); showMessage('requestApprovedSuccess', 'success'); };
    const handleReject = (id: string) => { rejectSubscriptionRequest(id); showMessage('requestRejectedSuccess', 'success'); };

    const handlePlanPriceChange = (planId: string, currency: Currency, value: string) => {
        const price = parseFloat(value) || 0;
        setLocalPlans(prevPlans => prevPlans.map(p => 
            p.id === planId ? { ...p, prices: { ...p.prices, [currency]: price } } : p
        ));
    };

    const handleCardDetailsChange = (bankKey: string, field: 'cardNumber' | 'cardHolder' | 'deepLinkUrl', value: string) => {
        setCardDetails(prev => ({
            ...prev,
            [bankKey]: { ...prev[bankKey], [field]: value }
        }));
    };
    
    const handleSavePaymentSettings = (e: React.FormEvent) => {
        e.preventDefault();
        localPlans.forEach(plan => {
            updateSubscriptionPlan(plan.id, plan.prices);
        });
        updatePaymentDetails(cardDetails);
        showMessage('paymentSettingsSuccess', 'success');
    };
    
    const handleSaveCoinSettings = (e: React.FormEvent) => { e.preventDefault(); updateCoinsPerAd(coinsSetting); showMessage('coinSettingsSuccess', 'success'); };
    const handleSaveVipCostSettings = (e: React.FormEvent) => { e.preventDefault(); updateVipCostInCoins(vipCost); showMessage('vipCostSettingsSuccess', 'success'); };
    const handleSaveAppName = (e: React.FormEvent) => { e.preventDefault(); setAppNamePart1(localAppNamePart1); setAppNamePart2(localAppNamePart2); showMessage('appNameSuccess', 'success'); };
    const handleSaveAppColor = (e: React.FormEvent) => { e.preventDefault(); setPrimaryColor(localPrimaryColor); showMessage('appColorSuccess', 'success'); };
    const handleCategoryNameChange = (index: number, newName: string) => {
        const updatedCategories = [...localCategories];
        updatedCategories[index] = newName;
        setLocalCategories(updatedCategories);
    };
    const handleSaveCategories = (e: React.FormEvent) => {
        e.preventDefault();
        categories.forEach((originalName, index) => {
            const newName = localCategories[index];
            if (originalName !== newName) {
                updateCategory(originalName, newName);
            }
        });
        showMessage('categoryNamesSuccess', 'success');
    };
    
    const handleAddCategory = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newCategoryName.trim()) return;
        const success = addCategory(newCategoryName);
        if (success) {
            showMessage('categoryAddedSuccess', 'success');
            setNewCategoryName('');
        } else {
            showMessage('categoryExistsError', 'error');
        }
    };

    const handleDeleteCategory = (categoryName: string) => {
        const success = deleteCategory(categoryName);
        if (success) {
            showMessage('categoryDeletedSuccess', 'success');
        } else {
            showMessage('categoryDeleteErrorMoviesExist', 'error');
        }
    };


    // Movie Edit Handlers
    const handleOpenEditModal = (movie: Movie) => {
        setEditingMovie(movie);
        setEditMovieTitle(movie.title);
        setEditMovieCategory(movie.category);
        setEditMovieIsVip(!!movie.isVip);
        setEditMovieTrailerUrl(movie.trailerUrl || '');
        setEditMovieMaxQuality(movie.maxQuality || '');
        setEditMoviePosterFile(null);
        setIsEditModalOpen(true);
    };

    const handleCloseEditModal = () => {
        setIsEditModalOpen(false);
        setEditingMovie(null);
    };

    const handleUpdateMovie = (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingMovie) return;
        
        let trailerUrl = editMovieTrailerUrl;
        if (editMovieTrailerFile) {
            trailerUrl = URL.createObjectURL(editMovieTrailerFile);
        }
        
        const updatedData: Partial<Movie> & { id: string } = {
            id: editingMovie.id,
            title: editMovieTitle,
            category: editMovieCategory,
            isVip: editMovieIsVip,
            trailerUrl: trailerUrl,
            maxQuality: editMovieMaxQuality || undefined,
        };
        
        if (editMoviePosterFile) {
            updatedData.posterUrl = URL.createObjectURL(editMoviePosterFile);
        }
        
        updateMovie(updatedData);
        showMessage('movieUpdatedSuccess', 'success');
        handleCloseEditModal();
    };


    const inputClasses = "w-full bg-brand-surface border border-brand-border rounded-md p-2 text-brand-text focus:ring-2 focus:ring-brand-primary focus:border-brand-primary transition";
    const labelClasses = "block text-sm font-medium text-brand-text-dim mb-1";
    const buttonClasses = "w-full bg-brand-primary hover:bg-blue-500 text-white font-bold py-2 px-4 rounded-md transition-colors duration-300";
    const tabClasses = "px-4 py-2 text-sm font-medium rounded-t-lg transition-colors border-b-2";
    const activeTabClasses = "bg-brand-surface text-brand-primary border-brand-primary";
    const inactiveTabClasses = "text-brand-text-dim hover:text-brand-text border-transparent";
    const allCategoriesForSpeed = [NEWLY_ADDED_KEY, ...categories];
    const pendingRequests = subscriptionRequests.filter(req => req.status === 'pending');

    return (
        <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
            <h1 className="text-3xl font-bold mb-6 text-brand-text">{t('adminPanel')}</h1>

            {message && (<div className={`p-4 mb-4 rounded-md ${message.type === 'success' ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>{message.text}</div>)}
            
            <div className="border-b border-brand-border mb-8">
                <nav className="-mb-px flex space-x-2 md:space-x-4 overflow-x-auto" aria-label="Tabs">
                    <button onClick={() => setActiveTab('subscriptions')} className={`${tabClasses} ${activeTab === 'subscriptions' ? activeTabClasses : inactiveTabClasses}`}>{t('manageSubscriptions')} ({pendingRequests.length})</button>
                    <button onClick={() => setActiveTab('add')} className={`${tabClasses} ${activeTab === 'add' ? activeTabClasses : inactiveTabClasses}`}>{t('addContent')}</button>
                    <button onClick={() => setActiveTab('manage')} className={`${tabClasses} ${activeTab === 'manage' ? activeTabClasses : inactiveTabClasses}`}>{t('manageContent')}</button>
                    <button onClick={() => setActiveTab('settings')} className={`${tabClasses} ${activeTab === 'settings' ? activeTabClasses : inactiveTabClasses}`}>{t('appSettings')}</button>
                </nav>
            </div>

            {activeTab === 'subscriptions' && (
                <div>
                     <h2 className="text-2xl font-semibold mb-4 text-brand-text">{t('pendingRequests')}</h2>
                     {pendingRequests.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {pendingRequests.map(req => (
                                <div key={req.id} className="bg-brand-surface/50 p-4 rounded-lg shadow-lg flex flex-col">
                                    <div className="mb-4">
                                        <a href={req.receiptImageUrl} target="_blank" rel="noopener noreferrer">
                                            <img src={req.receiptImageUrl} alt={t('receipt')} className="rounded-md w-full h-64 object-contain bg-brand-bg cursor-pointer" />
                                        </a>
                                    </div>
                                    <div className="space-y-2 text-sm flex-grow">
                                        <p><strong className="text-brand-text-dim">{t('userId')}:</strong> <code className="text-xs bg-brand-bg p-1 rounded">{req.userId}</code></p>
                                        <p><strong className="text-brand-text-dim">{t('plan')}:</strong> <span className="text-brand-text">{t(req.plan.titleKey)}</span></p>
                                        <p><strong className="text-brand-text-dim">{t('submittedOn')}:</strong> <span className="text-brand-text">{new Date(req.createdAt).toLocaleString()}</span></p>
                                    </div>
                                    <div className="mt-4 flex gap-3">
                                        <button onClick={() => handleApprove(req.id)} className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-md transition-colors">{t('approve')}</button>
                                        <button onClick={() => handleReject(req.id)} className="flex-1 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md transition-colors">{t('reject')}</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                     ) : (
                        <p className="text-brand-text-dim">{t('noPendingRequests')}</p>
                     )}
                </div>
            )}

            {activeTab === 'add' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div className="bg-brand-surface/50 p-6 rounded-lg shadow-lg">
                        <h2 className="text-xl font-semibold mb-4 text-brand-text">{t('addNewSlide')}</h2>
                        <form onSubmit={handleAddSlide} className="space-y-4">
                            <div><label htmlFor="slideTitle" className={labelClasses}>{t('title')}</label><input type="text" id="slideTitle" value={slideTitle} onChange={e => setSlideTitle(e.target.value)} className={inputClasses} required /></div>
                            <div><label htmlFor="slideSubtitle" className={labelClasses}>{t('subtitle')}</label><input type="text" id="slideSubtitle" value={slideSubtitle} onChange={e => setSlideSubtitle(e.target.value)} className={inputClasses} required /></div>
                            <div><label htmlFor="slideImage" className={labelClasses}>{t('image')}</label><input type="file" id="slideImage" accept="image/*" onChange={e => handleFileChange(e, setSlideImage)} className={inputClasses} required/></div>
                            <div><label htmlFor="slideDuration" className={labelClasses}>{t('slideDurationLabel')}</label><input type="number" id="slideDuration" value={slideDuration} onChange={e => setSlideDuration(Number(e.target.value) || 5)} className={inputClasses} min="1" required /><p className="text-xs text-brand-text-dim mt-1">{t('slideDurationHint')}</p></div>
                            <div><label htmlFor="slideButtonText" className={labelClasses}>{t('buttonTextOptional')}</label><input type="text" id="slideButtonText" value={slideButtonText} onChange={e => setSlideButtonText(e.target.value)} className={inputClasses} /></div>
                            <div><label htmlFor="slideButtonUrl" className={labelClasses}>{t('buttonUrlOptional')}</label><input type="url" id="slideButtonUrl" value={slideButtonUrl} onChange={e => setSlideButtonUrl(e.target.value)} className={inputClasses} /></div>
                            <button type="submit" className={buttonClasses}>{t('addSlide')}</button>
                        </form>
                    </div>
                    <div className="bg-brand-surface/50 p-6 rounded-lg shadow-lg">
                        <h2 className="text-xl font-semibold mb-4 text-brand-text">{t('addNewMovie')}</h2>
                        <form onSubmit={handleAddMovie} className="space-y-4">
                            <div><label htmlFor="movieTitle" className={labelClasses}>{t('movieTitle')}</label><input type="text" id="movieTitle" value={movieTitle} onChange={e => setMovieTitle(e.target.value)} className={inputClasses} required /></div>
                            <div><label htmlFor="moviePoster" className={labelClasses}>{t('posterImage')}</label><input type="file" id="moviePoster" accept="image/*" onChange={e => handleFileChange(e, setMoviePoster)} className={inputClasses} required/></div>
                            <div><label htmlFor="movieCategory" className={labelClasses}>{t('category')}</label><select id="movieCategory" value={movieCategory} onChange={e => setMovieCategory(e.target.value)} className={inputClasses} required><option value="" disabled>{t('selectACategory')}</option>{categories.map(cat => (<option key={cat} value={cat}>{cat}</option>))}</select></div>
                            <div>
                                <label htmlFor="movieTrailerFile" className={labelClasses}>{t('trailerFileOptional')}</label>
                                <input type="file" id="movieTrailerFile" accept="video/*" onChange={e => handleFileChange(e, setMovieTrailerFile)} className={inputClasses} />
                                <p className="text-xs text-brand-text-dim mt-1">{t('orEnterUrlBelow')}</p>
                            </div>
                            <div><label htmlFor="movieTrailerUrl" className={labelClasses}>{t('trailerUrlOptional')}</label><input type="url" id="movieTrailerUrl" value={movieTrailerUrl} onChange={e => setMovieTrailerUrl(e.target.value)} className={inputClasses} placeholder="https://.../trailer.mp4" /></div>
                            <div><label htmlFor="movieMaxQuality" className={labelClasses}>{t('maxQualityOptional')}</label><select id="movieMaxQuality" value={movieMaxQuality} onChange={e => setMovieMaxQuality(e.target.value as any)} className={inputClasses}><option value="">None</option><option value="HD">HD</option><option value="4K">4K</option></select></div>
                            <div><label htmlFor="movieIsVip" className="flex items-center gap-2 text-brand-text-dim cursor-pointer"><input type="checkbox" id="movieIsVip" checked={movieIsVip} onChange={e => setMovieIsVip(e.target.checked)} className="h-4 w-4 rounded border-gray-300 text-yellow-500 focus:ring-yellow-500 bg-brand-surface" /><span>{t('markAsVip')}</span></label></div>
                            <button type="submit" className={buttonClasses}>{t('addMovie')}</button>
                        </form>
                    </div>
                    <div className="bg-brand-surface/50 p-6 rounded-lg shadow-lg">
                        <h2 className="text-xl font-semibold mb-4 text-brand-text">{t('addNewEpisode')}</h2>
                        <form onSubmit={handleAddEpisode} className="space-y-4">
                            <div><label htmlFor="movieSelect" className={labelClasses}>{t('selectMovie')}</label><select id="movieSelect" value={selectedMovieId} onChange={e => setSelectedMovieId(e.target.value)} className={inputClasses} required><option value="" disabled>{t('selectAMovie')}</option>{movies.map(movie => (<option key={movie.id} value={movie.id}>{movie.title}</option>))}</select></div>
                            <div><label htmlFor="episodeTitle" className={labelClasses}>{t('episodeTitle')}</label><input type="text" id="episodeTitle" value={episodeTitle} onChange={e => setEpisodeTitle(e.target.value)} className={inputClasses} required/></div>
                            <div className="flex gap-4"><div className="flex-1"><label htmlFor="episodeSeason" className={labelClasses}>{t('season')}</label><input type="number" id="episodeSeason" value={episodeSeason} min="1" onChange={e => setEpisodeSeason(parseInt(e.target.value, 10))} className={inputClasses} /></div><div className="flex-1"><label htmlFor="episodeNumber" className={labelClasses}>{t('episode')}</label><input type="number" id="episodeNumber" value={episodeNumber} min="1" onChange={e => setEpisodeNumber(parseInt(e.target.value, 10))} className={inputClasses} /></div></div>
                            <div><label htmlFor="episodeDescription" className={labelClasses}>{t('description')}</label><textarea id="episodeDescription" value={episodeDescription} onChange={e => setEpisodeDescription(e.target.value)} className={inputClasses} rows={2}></textarea></div>
                            <div><label htmlFor="episodeTelegramUrl" className={labelClasses}>{t('telegramUrlOptional')}</label><input type="url" id="episodeTelegramUrl" placeholder="https://t.me/Bot?start=..." value={episodeTelegramUrl} onChange={e => setEpisodeTelegramUrl(e.target.value)} className={inputClasses} /></div>
                            
                            <div className="border-t border-brand-border my-4 pt-4">
                                <p className="text-sm text-brand-text-dim mb-2 font-medium">{t('videoUrlOptionalSection')}</p>
                                <div><label htmlFor="episodeVideoUrl1080p" className={labelClasses}>Video URL (1080p)</label><input type="url" id="episodeVideoUrl1080p" placeholder="https://..." value={episodeVideoUrl1080p} onChange={e => setEpisodeVideoUrl1080p(e.target.value)} className={inputClasses} /></div>
                                <div><label htmlFor="episodeVideoUrl720p" className={labelClasses}>Video URL (720p)</label><input type="url" id="episodeVideoUrl720p" placeholder="https://..." value={episodeVideoUrl720p} onChange={e => setEpisodeVideoUrl720p(e.target.value)} className={inputClasses} /></div>
                                <div><label htmlFor="episodeVideoUrl480p" className={labelClasses}>Video URL (480p)</label><input type="url" id="episodeVideoUrl480p" placeholder="https://..." value={episodeVideoUrl480p} onChange={e => setEpisodeVideoUrl480p(e.target.value)} className={inputClasses} /></div>
                                <p className="text-xs text-brand-text-dim mt-1">{t('videoUrlNote')}</p>
                            </div>
                            <button type="submit" className={buttonClasses}>{t('addEpisode')}</button>
                        </form>
                    </div>
                </div>
            )}

            {activeTab === 'manage' && (
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <div className="bg-brand-surface/50 p-6 rounded-lg shadow-lg">
                        <h2 className="text-xl font-semibold mb-4 text-brand-text">{t('manageSlides')}</h2>
                        <ul className="space-y-3 max-h-96 overflow-y-auto">
                            {slides.map(slide => (<li key={slide.id} className="flex items-center justify-between p-3 bg-brand-bg rounded-md"><span className="text-brand-text truncate pr-4">{slide.title}</span><button onClick={() => handleDeleteSlide(slide.id)} className="text-red-500 hover:text-red-400 p-1 rounded-full hover:bg-red-500/10 transition-colors"><TrashIcon /></button></li>))}
                        </ul>
                    </div>
                    <div className="bg-brand-surface/50 p-6 rounded-lg shadow-lg">
                        <h2 className="text-xl font-semibold mb-4 text-brand-text">{t('manageMovies')}</h2>
                        <ul className="space-y-3 max-h-[calc(100vh-20rem)] overflow-y-auto">
                             {movies.map(movie => (
                                <li key={movie.id} className="bg-brand-bg rounded-md overflow-hidden">
                                    <div className="flex items-center justify-between p-3">
                                        <span className="text-brand-text font-semibold truncate pr-2 flex items-center gap-2">
                                            {movie.isVip && <span role="img" aria-label="VIP">👑</span>}
                                            {movie.title}
                                        </span>
                                        <div className="flex items-center gap-2 flex-shrink-0">
                                            <button onClick={() => handleOpenEditModal(movie)} className="text-brand-primary hover:text-blue-400 p-1 rounded-full hover:bg-brand-primary/10 transition-colors" aria-label={t('edit')}><EditIcon /></button>
                                            <button onClick={() => setExpandedMovieId(expandedMovieId === movie.id ? null : movie.id)} className="text-brand-text-dim hover:text-brand-text p-1 rounded-full hover:bg-brand-surface transition-colors" aria-label={t('expandEpisodes')}><ChevronDownIcon className={`transition-transform ${expandedMovieId === movie.id ? 'rotate-180' : ''}`} /></button>
                                            <button onClick={() => handleDeleteMovie(movie.id)} className="text-red-500 hover:text-red-400 p-1 rounded-full hover:bg-red-500/10 transition-colors"><TrashIcon /></button>
                                        </div>
                                    </div>
                                    {expandedMovieId === movie.id && (
                                        <div className="px-3 pb-3">
                                            {movie.episodes.length > 0 ? (<ul className="space-y-2 border-t border-brand-border pt-3 mt-2">{movie.episodes.map(ep => (<li key={ep.id} className="flex items-center justify-between p-2 bg-brand-surface rounded-md"><span className="text-sm text-brand-text-dim truncate pr-2">S{ep.season} E{ep.episodeNumber}: {ep.title}</span><button onClick={() => handleDeleteEpisode(movie.id, ep.id)} className="text-red-500 hover:text-red-400 p-1 rounded-full hover:bg-red-500/10 transition-colors flex-shrink-0"><TrashIcon className="w-4 h-4" /></button></li>))}</ul>) : (<p className="text-center text-sm text-brand-text-dim py-4 border-t border-brand-border mt-2">{t('noEpisodesForMovie')}</p>)}
                                        </div>
                                    )}
                                </li>
                             ))}
                        </ul>
                    </div>
                </div>
            )}

            {activeTab === 'settings' && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    <div className="bg-brand-surface/50 p-6 rounded-lg shadow-lg">
                         <h2 className="text-xl font-semibold mb-4 text-brand-text">{t('scheduleLiveStream')}</h2>
                         {liveStreamInfo && (<div className="mb-4 p-3 bg-brand-bg rounded-md border border-brand-border"><p className="text-sm font-bold text-brand-text">{t('currentlyScheduled')}:</p><p className="text-sm text-brand-text-dim">{liveStreamInfo.title}</p><p className="text-xs text-brand-text-dim">{new Date(liveStreamInfo.scheduledTime).toLocaleString()}</p></div>)}
                         <form onSubmit={handleScheduleStream} className="space-y-4">
                            <div><label htmlFor="liveTitle" className={labelClasses}>{t('streamTitle')}</label><input type="text" id="liveTitle" value={liveTitle} onChange={e => setLiveTitle(e.target.value)} className={inputClasses} required /></div>
                            <div><label htmlFor="liveThumbnail" className={labelClasses}>{t('thumbnail')}</label><input type="file" id="liveThumbnail" accept="image/*" onChange={e => handleFileChange(e, setLiveThumbnail)} className={inputClasses} required/></div>
                            <div><label htmlFor="liveSchedule" className={labelClasses}>{t('scheduleTime')}</label><input type="datetime-local" id="liveSchedule" value={liveSchedule} onChange={e => setLiveSchedule(e.target.value)} className={`${inputClasses} dark:[color-scheme:dark]`} required /></div>
                            <div><label htmlFor="liveUrl1080p" className={labelClasses}>Stream URL (1080p)</label><input type="url" id="liveUrl1080p" placeholder="https://..." value={liveUrl1080p} onChange={e => setLiveUrl1080p(e.target.value)} className={inputClasses}/></div>
                            <div><label htmlFor="liveUrl720p" className={labelClasses}>Stream URL (720p)</label><input type="url" id="liveUrl720p" placeholder="https://..." value={liveUrl720p} onChange={e => setLiveUrl720p(e.target.value)} className={inputClasses}/></div>
                            <div><label htmlFor="liveUrl480p" className={labelClasses}>Stream URL (480p)</label><input type="url" id="liveUrl480p" placeholder="https://..." value={liveUrl480p} onChange={e => setLiveUrl480p(e.target.value)} className={inputClasses}/></div>
                            <button type="submit" className={buttonClasses}>{t('scheduleStream')}</button>
                            {liveStreamInfo && (<button type="button" onClick={handleClearLiveStream} className="w-full mt-2 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded-md transition-colors duration-300">{t('clearSchedule')}</button>)}
                         </form>
                    </div>
                    <div className="bg-brand-surface/50 p-6 rounded-lg shadow-lg">
                        <h2 className="text-xl font-semibold mb-4 text-brand-text">{t('appNameSettings')}</h2>
                        <form onSubmit={handleSaveAppName} className="space-y-4">
                            <div><label htmlFor="appName1" className={labelClasses}>{t('part1')}</label><input type="text" id="appName1" value={localAppNamePart1} onChange={e => setLocalAppNamePart1(e.target.value)} className={inputClasses} /></div>
                            <div><label htmlFor="appName2" className={labelClasses}>{t('part2')}</label><input type="text" id="appName2" value={localAppNamePart2} onChange={e => setLocalAppNamePart2(e.target.value)} className={inputClasses} /></div>
                            <button type="submit" className={buttonClasses}>{t('updateAppName')}</button>
                        </form>
                    </div>
                    <div className="bg-brand-surface/50 p-6 rounded-lg shadow-lg">
                        <h2 className="text-xl font-semibold mb-4 text-brand-text">{t('appColorSettings')}</h2>
                        <form onSubmit={handleSaveAppColor} className="space-y-4">
                            <div className="flex items-center gap-4">
                                <label htmlFor="primaryColor" className={labelClasses}>{t('primaryColor')}</label>
                                <input type="color" id="primaryColor" value={localPrimaryColor} onChange={e => setLocalPrimaryColor(e.target.value)} className="w-16 h-10 p-1 bg-brand-surface border border-brand-border rounded-md cursor-pointer" />
                            </div>
                            <button type="submit" className={buttonClasses}>{t('updateColor')}</button>
                        </form>
                    </div>
                    <div className="bg-brand-surface/50 p-6 rounded-lg shadow-lg">
                        <h2 className="text-xl font-semibold mb-4 text-brand-text">{t('headerDisplaySettings')}</h2>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <span className={`${labelClasses} mb-0`}>{t('showCoinBalanceLabel')}</span>
                                <label htmlFor="coin-balance-toggle" className="flex items-center cursor-pointer"><div className="relative"><input type="checkbox" id="coin-balance-toggle" className="sr-only" checked={showCoinBalance} onChange={e => setShowCoinBalance(e.target.checked)} /><div className="block bg-brand-border w-10 h-6 rounded-full"></div><div className={`dot absolute left-1 top-1 bg-brand-surface w-4 h-4 rounded-full transition-transform ${showCoinBalance ? 'translate-x-full !bg-brand-primary' : ''}`}></div></div></label>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className={`${labelClasses} mb-0`}>{t('showOnlineUsersLabel')}</span>
                                <label htmlFor="online-users-toggle" className="flex items-center cursor-pointer"><div className="relative"><input type="checkbox" id="online-users-toggle" className="sr-only" checked={showOnlineUsers} onChange={e => setShowOnlineUsers(e.target.checked)} /><div className="block bg-brand-border w-10 h-6 rounded-full"></div><div className={`dot absolute left-1 top-1 bg-brand-surface w-4 h-4 rounded-full transition-transform ${showOnlineUsers ? 'translate-x-full !bg-brand-primary' : ''}`}></div></div></label>
                            </div>
                        </div>
                    </div>
                    <div className="bg-brand-surface/50 p-6 rounded-lg shadow-lg">
                        <h2 className="text-xl font-semibold mb-4 text-brand-text">{t('cardDisplaySettings')}</h2>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <span className={`${labelClasses} mb-0`}>{t('showQualityBadgeLabel')}</span>
                                <label htmlFor="quality-badge-toggle" className="flex items-center cursor-pointer"><div className="relative"><input type="checkbox" id="quality-badge-toggle" className="sr-only" checked={showQualityBadge} onChange={e => setShowQualityBadge(e.target.checked)} /><div className="block bg-brand-border w-10 h-6 rounded-full"></div><div className={`dot absolute left-1 top-1 bg-brand-surface w-4 h-4 rounded-full transition-transform ${showQualityBadge ? 'translate-x-full !bg-brand-primary' : ''}`}></div></div></label>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className={`${labelClasses} mb-0`}>{t('showEpisodeCountLabel')}</span>
                                <label htmlFor="episode-count-toggle" className="flex items-center cursor-pointer"><div className="relative"><input type="checkbox" id="episode-count-toggle" className="sr-only" checked={showEpisodeCount} onChange={e => setShowEpisodeCount(e.target.checked)} /><div className="block bg-brand-border w-10 h-6 rounded-full"></div><div className={`dot absolute left-1 top-1 bg-brand-surface w-4 h-4 rounded-full transition-transform ${showEpisodeCount ? 'translate-x-full !bg-brand-primary' : ''}`}></div></div></label>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className={`${labelClasses} mb-0`}>{t('showViewCountLabel')}</span>
                                <label htmlFor="view-count-toggle" className="flex items-center cursor-pointer"><div className="relative"><input type="checkbox" id="view-count-toggle" className="sr-only" checked={showViewCount} onChange={e => setShowViewCount(e.target.checked)} /><div className="block bg-brand-border w-10 h-6 rounded-full"></div><div className={`dot absolute left-1 top-1 bg-brand-surface w-4 h-4 rounded-full transition-transform ${showViewCount ? 'translate-x-full !bg-brand-primary' : ''}`}></div></div></label>
                            </div>
                             <div className="flex items-center justify-between">
                                <span className={`${labelClasses} mb-0`}>{t('showLikeButtonLabel')}</span>
                                <label htmlFor="like-button-toggle" className="flex items-center cursor-pointer"><div className="relative"><input type="checkbox" id="like-button-toggle" className="sr-only" checked={showLikeButton} onChange={e => setShowLikeButton(e.target.checked)} /><div className="block bg-brand-border w-10 h-6 rounded-full"></div><div className={`dot absolute left-1 top-1 bg-brand-surface w-4 h-4 rounded-full transition-transform ${showLikeButton ? 'translate-x-full !bg-brand-primary' : ''}`}></div></div></label>
                            </div>
                            <div className="flex items-center justify-between">
                                <span className={`${labelClasses} mb-0`}>{t('showShareButtonLabel')}</span>
                                <label htmlFor="share-button-toggle" className="flex items-center cursor-pointer"><div className="relative"><input type="checkbox" id="share-button-toggle" className="sr-only" checked={showShareButton} onChange={e => setShowShareButton(e.target.checked)} /><div className="block bg-brand-border w-10 h-6 rounded-full"></div><div className={`dot absolute left-1 top-1 bg-brand-surface w-4 h-4 rounded-full transition-transform ${showShareButton ? 'translate-x-full !bg-brand-primary' : ''}`}></div></div></label>
                            </div>
                        </div>
                    </div>
                    <div className="bg-brand-surface/50 p-6 rounded-lg shadow-lg">
                        <h2 className="text-xl font-semibold mb-4 text-brand-text">{t('createBotButtonSettings')}</h2>
                        <div className="flex items-center justify-between mb-4">
                            <span className={`${labelClasses} mb-0`}>{t('showCreateBotButtonLabel')}</span>
                            <label htmlFor="create-bot-toggle" className="flex items-center cursor-pointer"><div className="relative"><input type="checkbox" id="create-bot-toggle" className="sr-only" checked={showCreateBotButton} onChange={e => setShowCreateBotButton(e.target.checked)} /><div className="block bg-brand-border w-10 h-6 rounded-full"></div><div className={`dot absolute left-1 top-1 bg-brand-surface w-4 h-4 rounded-full transition-transform ${showCreateBotButton ? 'translate-x-full !bg-brand-primary' : ''}`}></div></div></label>
                        </div>
                        <form onSubmit={handleSetBotUrl} className="space-y-4">
                            <div><label htmlFor="botUrl" className={labelClasses}>{t('createBotUrlLabel')}</label><input type="url" id="botUrl" placeholder={t('createBotUrlPlaceholder')} value={botUrl} onChange={e => setBotUrl(e.target.value)} className={inputClasses} /></div>
                            <button type="submit" className={buttonClasses}>{t('updateCreateBotUrl')}</button>
                        </form>
                    </div>
                    <div className="bg-brand-surface/50 p-6 rounded-lg shadow-lg">
                        <h2 className="text-xl font-semibold mb-4 text-brand-text">{t('coinSettings')}</h2>
                        <form onSubmit={handleSaveCoinSettings} className="space-y-4">
                            <div><label htmlFor="coinsPerAd" className={labelClasses}>{t('coinsPerAdLabel')}</label><input type="number" id="coinsPerAd" value={coinsSetting} onChange={e => setCoinsSetting(parseInt(e.target.value, 10) || 0)} className={inputClasses} min="1" required /></div>
                            <button type="submit" className={buttonClasses}>{t('updateCoinSettings')}</button>
                        </form>
                    </div>
                     <div className="bg-brand-surface/50 p-6 rounded-lg shadow-lg">
                        <h2 className="text-xl font-semibold mb-4 text-brand-text">{t('vipCostSettings')}</h2>
                        <form onSubmit={handleSaveVipCostSettings} className="space-y-4">
                            <div><label htmlFor="vipCost" className={labelClasses}>{t('vipCostInCoinsLabel')}</label><input type="number" id="vipCost" value={vipCost} onChange={e => setVipCost(parseInt(e.target.value, 10) || 0)} className={inputClasses} min="1" required /></div>
                            <button type="submit" className={buttonClasses}>{t('updateVipCostSettings')}</button>
                        </form>
                    </div>
                    <div className="bg-brand-surface/50 p-6 rounded-lg shadow-lg">
                        <h2 className="text-xl font-semibold mb-4 text-brand-text">{t('manageCategories')}</h2>
                        <div className="space-y-4">
                            <form onSubmit={handleSaveCategories} className="space-y-3">
                                {localCategories.map((category, index) => (
                                    <div key={index} className="flex items-center gap-2">
                                        <input
                                            type="text"
                                            value={category}
                                            onChange={e => handleCategoryNameChange(index, e.target.value)}
                                            className={inputClasses}
                                        />
                                        <button 
                                            type="button" 
                                            onClick={() => handleDeleteCategory(category)}
                                            className="p-2 text-red-500 hover:text-red-400 rounded-full hover:bg-red-500/10 transition-colors"
                                        >
                                            <TrashIcon className="w-5 h-5" />
                                        </button>
                                    </div>
                                ))}
                                <button type="submit" className={`${buttonClasses} mt-4`}>{t('saveCategoryNames')}</button>
                            </form>
                            <form onSubmit={handleAddCategory} className="space-y-3 border-t border-brand-border pt-4 mt-4">
                                <div>
                                    <label htmlFor="newCategoryName" className={labelClasses}>{t('newCategoryName')}</label>
                                    <input
                                        type="text"
                                        id="newCategoryName"
                                        value={newCategoryName}
                                        onChange={e => setNewCategoryName(e.target.value)}
                                        className={inputClasses}
                                        placeholder={t('newCategoryName')}
                                    />
                                </div>
                                <button type="submit" className={buttonClasses}>{t('addCategory')}</button>
                            </form>
                        </div>
                    </div>
                    <div className="bg-brand-surface/50 p-6 rounded-lg shadow-lg">
                        <h2 className="text-xl font-semibold mb-4 text-brand-text">{t('carouselSettings')}</h2>
                         <form onSubmit={handleSetCarouselSpeeds} className="space-y-4">
                            {allCategoriesForSpeed.map((categoryKey) => (
                                <div key={categoryKey}><label htmlFor={`carousel-speed-${categoryKey}`} className={labelClasses}>{categoryKey === NEWLY_ADDED_KEY ? t('newlyAdded') : categoryKey}</label><input type="number" id={`carousel-speed-${categoryKey}`} value={speeds[categoryKey] || 5} onChange={e => handleSpeedChange(categoryKey, e.target.value)} className={inputClasses} min="1" required /></div>
                            ))}
                            <p className="text-xs text-brand-text-dim mt-1">{t('carouselSpeedNote')}</p>
                            <button type="submit" className={buttonClasses}>{t('updateSpeeds')}</button>
                         </form>
                    </div>
                    {/* Payment Settings */}
                    <div className="bg-brand-surface/50 p-6 rounded-lg shadow-lg col-span-1 md:col-span-2 lg:col-span-3">
                        <h2 className="text-xl font-semibold mb-4 text-brand-text">{t('paymentSettings')}</h2>
                        <form onSubmit={handleSavePaymentSettings} className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <h3 className="text-lg font-medium mb-2 text-brand-text">{t('subscriptionPrice')}</h3>
                                <div className="space-y-4">
                                    {localPlans.map(plan => (
                                        <div key={plan.id} className="p-3 border border-brand-border rounded-md">
                                            <h4 className="font-semibold text-brand-text mb-2">{t(plan.titleKey)}</h4>
                                            {Object.keys(plan.prices).map(currency => (
                                                <div key={currency}>
                                                    <label className={labelClasses}>{currency}</label>
                                                    <input type="number" step="0.01" value={plan.prices[currency as Currency]} onChange={e => handlePlanPriceChange(plan.id, currency as Currency, e.target.value)} className={inputClasses} />
                                                </div>
                                            ))}
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div>
                                <h3 className="text-lg font-medium mb-2 text-brand-text">{t('paymentDetails')}</h3>
                                <div className="space-y-6">
                                    {Object.keys(cardDetails).map(bankKey => (
                                        <div key={bankKey} className="p-3 border border-brand-border rounded-md">
                                            <h4 className="font-semibold text-brand-text mb-2">{cardDetails[bankKey].name}</h4>
                                            <div className="space-y-4">
                                                <div>
                                                    <label htmlFor={`cardNumber-${bankKey}`} className={labelClasses}>{t('cardNumber')}</label>
                                                    <input type="text" id={`cardNumber-${bankKey}`} value={cardDetails[bankKey].cardNumber} onChange={e => handleCardDetailsChange(bankKey, 'cardNumber', e.target.value)} className={inputClasses} />
                                                </div>
                                                <div>
                                                    <label htmlFor={`cardHolder-${bankKey}`} className={labelClasses}>{t('cardHolder')}</label>
                                                    <input type="text" id={`cardHolder-${bankKey}`} value={cardDetails[bankKey].cardHolder} onChange={e => handleCardDetailsChange(bankKey, 'cardHolder', e.target.value)} className={inputClasses} />
                                                </div>
                                                <div>
                                                    <label htmlFor={`deepLinkUrl-${bankKey}`} className={labelClasses}>{t('deepLinkUrl')}</label>
                                                    <input type="url" id={`deepLinkUrl-${bankKey}`} value={cardDetails[bankKey].deepLinkUrl || ''} onChange={e => handleCardDetailsChange(bankKey, 'deepLinkUrl', e.target.value)} className={inputClasses} />
                                                    <p className="text-xs text-brand-text-dim mt-1">{t('deepLinkUrlHint')}</p>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            <div className="md:col-span-2">
                                <button type="submit" className={buttonClasses}>{t('updatePaymentSettings')}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {isEditModalOpen && editingMovie && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={handleCloseEditModal}>
                    <div className="bg-brand-surface rounded-lg shadow-2xl p-6 w-full max-w-lg m-4 transform transition-all animate-fadeIn" onClick={e => e.stopPropagation()}>
                        <h2 className="text-xl font-semibold mb-4 text-brand-text">{t('editMovie')}</h2>
                        <form onSubmit={handleUpdateMovie} className="space-y-4 max-h-[80vh] overflow-y-auto pr-2">
                            <div><label htmlFor="editMovieTitle" className={labelClasses}>{t('movieTitle')}</label><input type="text" id="editMovieTitle" value={editMovieTitle} onChange={e => setEditMovieTitle(e.target.value)} className={inputClasses} required /></div>
                            <div><label htmlFor="editMoviePoster" className={labelClasses}>{t('posterImage')} (Leave empty to keep current)</label><input type="file" id="editMoviePoster" accept="image/*" onChange={e => handleFileChange(e, setEditMoviePosterFile)} className={inputClasses}/></div>
                            <div><label htmlFor="editMovieCategory" className={labelClasses}>{t('category')}</label><select id="editMovieCategory" value={editMovieCategory} onChange={e => setEditMovieCategory(e.target.value)} className={inputClasses} required><option value="" disabled>{t('selectACategory')}</option>{categories.map(cat => (<option key={cat} value={cat}>{cat}</option>))}</select></div>
                            <div>
                                <label htmlFor="editMovieTrailerFile" className={labelClasses}>{t('trailerFileOptional')}</label>
                                <input type="file" id="editMovieTrailerFile" accept="video/*" onChange={e => handleFileChange(e, setEditMovieTrailerFile)} className={inputClasses} />
                                <p className="text-xs text-brand-text-dim mt-1">{t('orEnterUrlBelow')}</p>
                            </div>
                            <div><label htmlFor="editMovieTrailerUrl" className={labelClasses}>{t('trailerUrlOptional')}</label><input type="url" id="editMovieTrailerUrl" value={editMovieTrailerUrl} onChange={e => setEditMovieTrailerUrl(e.target.value)} className={inputClasses} placeholder="https://.../trailer.mp4" /></div>
                            <div><label htmlFor="editMovieMaxQuality" className={labelClasses}>{t('maxQualityOptional')}</label><select id="editMovieMaxQuality" value={editMovieMaxQuality} onChange={e => setEditMovieMaxQuality(e.target.value as any)} className={inputClasses}><option value="">None</option><option value="HD">HD</option><option value="4K">4K</option></select></div>
                            <div><label htmlFor="editMovieIsVip" className="flex items-center gap-2 text-brand-text-dim cursor-pointer"><input type="checkbox" id="editMovieIsVip" checked={editMovieIsVip} onChange={e => setEditMovieIsVip(e.target.checked)} className="h-4 w-4 rounded border-gray-300 text-yellow-500 focus:ring-yellow-500 bg-brand-surface" /><span>{t('markAsVip')}</span></label></div>
                            <div className="flex justify-end gap-3 pt-4">
                                <button type="button" onClick={handleCloseEditModal} className="px-4 py-2 bg-brand-surface hover:bg-brand-border text-brand-text font-bold rounded-md transition-colors">{t('cancel')}</button>
                                <button type="submit" className="px-4 py-2 bg-brand-primary hover:bg-blue-500 text-white font-bold rounded-md transition-colors">{t('saveChanges')}</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminScreen;