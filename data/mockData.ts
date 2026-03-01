

import type { Movie, Slide, TVChannel, SubscriptionPlan, VideoQuality } from '../types.ts';

export const INITIAL_CATEGORIES = [
  'Serial Doble Farsi',
  'Film Doble Farsi',
  'Korean Double Farsi',
  'Bollywood Doble Farsi',
  'Cartoon Doble Farsi',
  'Serial Doble Afghan'
];

export const NEWLY_ADDED_KEY = 'newlyAdded';

export const INITIAL_SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    id: 'plan-daily-1',
    durationDays: 1,
    titleKey: 'plan1Day',
    prices: { RUB: 0, USD: 0, TJS: 1.5, IRR: 0 },
  },
  {
    id: 'plan-monthly-1',
    durationMonths: 1,
    titleKey: 'plan1Month',
    prices: { RUB: 200, USD: 0, TJS: 0, IRR: 0 },
  }
];

export const MOCK_SLIDES: Slide[] = [
  {
    id: 'slide-1',
    imageUrl: 'https://www.themoviedb.org/t/p/w1280/mK2I4ILs1b3FkM5a3o2lC8L0KAF.jpg',
    title: 'Mucize Doktor',
    subtitle: 'A brilliant surgeon with savant syndrome joins a prestigious hospital.',
    buttonText: 'Watch Now',
    buttonUrl: '#',
    duration: 5,
  },
  {
    id: 'slide-2',
    imageUrl: 'https://www.themoviedb.org/t/p/w1280/aEzlVF320iW2VA6iIeJt2tuJIW.jpg',
    title: 'Aile (Family)',
    subtitle: 'The story of a psychologist who meets the leader of a notorious family.',
    buttonText: 'Learn More',
    buttonUrl: '#',
    duration: 5,
  },
  {
    id: 'slide-3',
    imageUrl: 'https://www.themoviedb.org/t/p/w1280/askP0EVa2c3DC89b3iOMaSA2YgN.jpg',
    title: 'Kiralık Aşk',
    subtitle: 'A waitress in need of money is drawn into a rich man\'s love game.',
    buttonUrl: '#',
    duration: 5,
  },
];

const now = new Date();
const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);
const twoDaysAgo = new Date(now.getTime() - 48 * 60 * 60 * 1000);
const lastWeek = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
const aMonthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

const defaultVideoUrls: VideoQuality[] = [
    { quality: '720p', url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4' },
    { quality: '480p', url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4' },
];

export const MOCK_MOVIES: Movie[] = [
  // == Serial Doble Farsi ==
  {
    id: 'movie-1',
    title: 'Mucize Doktor',
    posterUrl: 'https://image.tmdb.org/t/p/w500/zLz0pjd0Yg5i262s5fP52aTx20.jpg',
    category: 'Serial Doble Farsi',
    createdAt: now.toISOString(),
    isVip: true,
    views: 28450,
    trailerUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    maxQuality: 'HD',
    episodes: [
      { id: 'ep-1-1', season: 1, episodeNumber: 1, title: 'The Beginning', description: 'A surgeon with savant syndrome joins a prestigious hospital.', videoUrls: [
        { quality: '1080p', url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4' },
        { quality: '720p', url: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4' },
      ], createdAt: now.toISOString() },
      { id: 'ep-1-2', season: 1, episodeNumber: 2, title: 'First Challenges', description: 'He faces his first major surgical challenge.', videoUrls: defaultVideoUrls, createdAt: now.toISOString() },
    ],
  },
  { id: 'movie-2', title: 'Elimi Bırakma', posterUrl: 'https://image.tmdb.org/t/p/w500/sTfQ01T6bYt3d1bUllxepYfVTes.jpg', category: 'Serial Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 12345, episodes: [], },
  { id: 'movie-3', title: 'Zemheri', posterUrl: 'https://image.tmdb.org/t/p/w500/2G0mw2tDSsRjp7V25gDzkI36T0L.jpg', category: 'Serial Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 8765, episodes: [], },
  { id: 'movie-4', title: 'Family (Aile)', posterUrl: 'https://image.tmdb.org/t/p/w500/7yQyJ2qs0L6EwsfVDA48d9n1mvs.jpg', category: 'Serial Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 15234, episodes: [], },
  { id: 'movie-5', title: 'Çukur', posterUrl: 'https://image.tmdb.org/t/p/w500/xVb2gaIY32DcF3Mzzb5zI5aM6i.jpg', category: 'Serial Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 22109, episodes: [], },
  { id: 'movie-6', title: 'Kardeşlerim', posterUrl: 'https://image.tmdb.org/t/p/w500/1s5eA9tML0imAb8fB3f6a22g2GO.jpg', category: 'Serial Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 18902, episodes: [], },
  { id: 'movie-7', title: 'Yargı', posterUrl: 'https://image.tmdb.org/t/p/w500/u3Mvhe9fUdqvy4a2w1i9ACdE4UD.jpg', category: 'Serial Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 16789, episodes: [], },
  { id: 'movie-8', title: 'İçerde', posterUrl: 'https://image.tmdb.org/t/p/w500/yAS4PSpacB1Pdw25wcsA6DiGAT3.jpg', category: 'Serial Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 25432, episodes: [], },
  { id: 'movie-9', title: 'Kara Sevda', posterUrl: 'https://image.tmdb.org/t/p/w500/yFf2fFjjYJgT63hGaFOq6dGkYCe.jpg', category: 'Serial Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 31056, episodes: [], },
  { id: 'movie-10', title: 'Gaddar', posterUrl: 'https://image.tmdb.org/t/p/w500/pCX26n0Iqrxe2PAAdfy1l5vQoNF.jpg', category: 'Serial Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 9876, episodes: [], },
  { id: 'movie-11', title: 'A Separation', posterUrl: 'https://image.tmdb.org/t/p/w500/4Qe39VoE2sDEyY134n2aTjA0mbJ.jpg', category: 'Film Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 41234, episodes: [], },
  { id: 'movie-12', title: 'The Salesman', posterUrl: 'https://image.tmdb.org/t/p/w500/xPqiA3wGv2hTqCAd2FpFFQC3DK.jpg', category: 'Film Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 34567, episodes: [], },
  { id: 'movie-13', title: 'Miracle in Cell No. 7', posterUrl: 'https://image.tmdb.org/t/p/w500/bORe0eI72D874TMawOOFaF62b2L.jpg', category: 'Film Doble Farsi', createdAt: yesterday.toISOString(), views: 52103, episodes: [], },
  { id: 'movie-14', title: 'John Wick: Chapter 4', posterUrl: 'https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg', category: 'Film Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 60123, episodes: [], maxQuality: '4K', },
  { id: 'movie-15', title: 'Oppenheimer', posterUrl: 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg', category: 'Film Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 75432, episodes: [], maxQuality: '4K', },
  { id: 'movie-16', title: 'Dune: Part Two', posterUrl: 'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg', category: 'Film Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 81234, episodes: [], maxQuality: 'HD', },
  { id: 'movie-17', title: 'About Elly', posterUrl: 'https://image.tmdb.org/t/p/w500/vH1Zfcfdo5i9iCAYcWCJ7LhcyoI.jpg', category: 'Film Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 23456, episodes: [], },
  { id: 'movie-18', title: 'Inception', posterUrl: 'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq27gApcjSsTSI296.jpg', category: 'Film Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 98765, episodes: [], maxQuality: 'HD', },
  { id: 'movie-19', title: 'The Dark Knight', posterUrl: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg', category: 'Film Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 102345, episodes: [], },
  { id: 'movie-20', title: 'Kral Şakir: Korsanlar Diyarı', posterUrl: 'https://image.tmdb.org/t/p/w500/yFn7O0k414A5Di4ZtMrz2n4A5sF.jpg', category: 'Film Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 7890, episodes: [], },
  { id: 'movie-21', title: 'Squid Game', posterUrl: 'https://image.tmdb.org/t/p/w500/dDlEaQ0cuu0Qk37vCVQZEtDkS2d.jpg', category: 'Korean Double Farsi', createdAt: aMonthAgo.toISOString(), views: 125678, episodes: [], maxQuality: 'HD', },
  { id: 'movie-22', title: 'Crash Landing on You', posterUrl: 'https://image.tmdb.org/t/p/w500/g7tD1a3sXxrI621e2TgfxpkzxtS.jpg', category: 'Korean Double Farsi', createdAt: aMonthAgo.toISOString(), views: 98765, episodes: [], },
  { id: 'movie-23', title: 'Vincenzo', posterUrl: 'https://image.tmdb.org/t/p/w500/dv6I20mg8bB0C5b22A6vvhNEfL6.jpg', category: 'Korean Double Farsi', createdAt: aMonthAgo.toISOString(), views: 87654, episodes: [], },
  { id: 'movie-24', title: 'It\'s Okay to Not Be Okay', posterUrl: 'https://image.tmdb.org/t/p/w500/4DwrUA9YQAOHs9CgOaCmn83A2N2.jpg', category: 'Korean Double Farsi', createdAt: aMonthAgo.toISOString(), views: 76543, episodes: [], },
  { id: 'movie-25', title: 'The Glory', posterUrl: 'https://image.tmdb.org/t/p/w500/6jOpyY30vOAtC4sH0wo4FBK0S2s.jpg', category: 'Korean Double Farsi', createdAt: twoDaysAgo.toISOString(), views: 92345, episodes: [], },
  { id: 'movie-26', title: 'Extraordinary Attorney Woo', posterUrl: 'https://image.tmdb.org/t/p/w500/57QSt8l25G3KSnB6e3V7gE5M3uL.jpg', category: 'Korean Double Farsi', createdAt: aMonthAgo.toISOString(), views: 81234, episodes: [], },
  { id: 'movie-27', title: 'Kingdom', posterUrl: 'https://image.tmdb.org/t/p/w500/ToS2GDm5fVyb2Gf6e3cAu21ecK.jpg', category: 'Korean Double Farsi', createdAt: aMonthAgo.toISOString(), views: 70123, episodes: [], },
  { id: 'movie-28', title: 'Goblin', posterUrl: 'https://image.tmdb.org/t/p/w500/tTRb5m4I3v5e49u42I47bFYy238.jpg', category: 'Korean Double Farsi', createdAt: aMonthAgo.toISOString(), views: 110234, episodes: [], },
  { id: 'movie-29', title: 'My Mister', posterUrl: 'https://image.tmdb.org/t/p/w500/wGV22c6Z1s9Jm0h4qj5I5dACV5l.jpg', category: 'Korean Double Farsi', createdAt: aMonthAgo.toISOString(), views: 65432, episodes: [], },
  { id: 'movie-30', title: 'Signal', posterUrl: 'https://image.tmdb.org/t/p/w500/pqt2Vd5QdACfxe4aXgJYSr6v02u.jpg', category: 'Korean Double Farsi', createdAt: aMonthAgo.toISOString(), views: 74321, episodes: [], },
  { id: 'movie-31', title: '3 Idiots', posterUrl: 'https://image.tmdb.org/t/p/w500/2L8VnaFK5XA0G5y3sPAwEUwsQDo.jpg', category: 'Bollywood Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 150123, episodes: [], },
  { id: 'movie-32', title: 'Dangal', posterUrl: 'https://image.tmdb.org/t/p/w500/p14pCV3nzI132j2l9a2n2SRSc2T.jpg', category: 'Bollywood Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 130456, episodes: [], },
  { id: 'movie-33', title: 'RRR', posterUrl: 'https://image.tmdb.org/t/p/w500/uG3rhMb43tL2w32iS63G51aPS1E.jpg', category: 'Bollywood Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 110789, episodes: [], maxQuality: 'HD', },
  { id: 'movie-34', title: 'Pathaan', posterUrl: 'https://image.tmdb.org/t/p/w500/p6D0k6DP63bITssI2b6wFpAnmY8.jpg', category: 'Bollywood Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 98765, episodes: [], },
  { id: 'movie-35', title: 'Jawan', posterUrl: 'https://image.tmdb.org/t/p/w500/jFK2ZLQUzoiFItGv2V4gC5J4K2j.jpg', category: 'Bollywood Doble Farsi', createdAt: yesterday.toISOString(), views: 105432, episodes: [], },
  { id: 'movie-36', title: 'Bajrangi Bhaijaan', posterUrl: 'https://image.tmdb.org/t/p/w500/2qfD85GylxXML2t4aKMA0sI341S.jpg', category: 'Bollywood Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 94321, episodes: [], },
  { id: 'movie-37', title: 'PK', posterUrl: 'https://image.tmdb.org/t/p/w500/v3oPan8HkgaYLS33m5Wc297mS64.jpg', category: 'Bollywood Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 83210, episodes: [], },
  { id: 'movie-38', title: 'Gangs of Wasseypur', posterUrl: 'https://image.tmdb.org/t/p/w500/vqt022lAZl0dwS0m1ltf8K2i2i.jpg', category: 'Bollywood Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 42109, episodes: [], },
  { id: 'movie-39', title: 'My Name Is Khan', posterUrl: 'https://image.tmdb.org/t/p/w500/z6c9jM5sTDRL4F2GGT2sQFQ2cAl.jpg', category: 'Bollywood Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 72109, episodes: [], },
  { id: 'movie-40', title: 'Lagaan', posterUrl: 'https://image.tmdb.org/t/p/w500/snBmgdh2GfGe5wS1i3G0gYj1vV.jpg', category: 'Bollywood Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 51098, episodes: [], },
  { id: 'movie-41', title: 'Tom and Jerry', posterUrl: 'https://image.tmdb.org/t/p/w500/fev8UFNFFYsD5q7AcYS8LyTzqwl.jpg', category: 'Cartoon Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 201234, episodes: [], },
  { id: 'movie-42', title: 'Spider-Man: Across the Spider-Verse', posterUrl: 'https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg', category: 'Cartoon Doble Farsi', createdAt: now.toISOString(), isVip: true, views: 305678, trailerUrl: 'http://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4', maxQuality: '4K', episodes: [], },
  { id: 'movie-43', title: 'The Lion King', posterUrl: 'https://image.tmdb.org/t/p/w500/sKCr78MXSLix2gjIiaagT5w2C7e.jpg', category: 'Cartoon Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 250123, episodes: [], },
  { id: 'movie-44', title: 'Spirited Away', posterUrl: 'https://image.tmdb.org/t/p/w500/39wmItIW2asRMyfflsuaOE9F61v.jpg', category: 'Cartoon Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 180456, episodes: [], maxQuality: 'HD', },
  { id: 'movie-45', title: 'Coco', posterUrl: 'https://image.tmdb.org/t/p/w500/gGEsBPAijhVUFoiNpgDOMiBDinB.jpg', category: 'Cartoon Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 160789, episodes: [], },
  { id: 'movie-46', title: 'Up', posterUrl: 'https://image.tmdb.org/t/p/w500/3Tf8vXceWleTf8vGq4aLg3tQ.jpg', category: 'Cartoon Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 140987, episodes: [], },
  { id: 'movie-47', title: 'WALL-E', posterUrl: 'https://image.tmdb.org/t/p/w500/hbhFnRBrkIIoJtgrsIVwT7wJIlj.jpg', category: 'Cartoon Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 130876, episodes: [], },
  { id: 'movie-48', title: 'Shrek', posterUrl: 'https://image.tmdb.org/t/p/w500/iB64vpL3dI6r2J4hHoHte6aYOKc.jpg', category: 'Cartoon Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 220123, episodes: [], },
  { id: 'movie-49', title: 'How to Train Your Dragon', posterUrl: 'https://image.tmdb.org/t/p/w500/4G6g20un2nS42sFjPFn3e2yCYhX.jpg', category: 'Cartoon Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 170456, episodes: [], },
  { id: 'movie-50', title: 'Finding Nemo', posterUrl: 'https://image.tmdb.org/t/p/w500/ggQ3Y7B64fC25sSJAM5P1m5AUXC.jpg', category: 'Cartoon Doble Farsi', createdAt: aMonthAgo.toISOString(), views: 190789, episodes: [], },
  { id: 'movie-51', title: 'Kabul Dreams', posterUrl: 'https://image.tmdb.org/t/p/w500/aEzlVF320iW2VA6iIeJt2tuJIW.jpg', category: 'Serial Doble Afghan', createdAt: yesterday.toISOString(), views: 5123, episodes: [], },
  { id: 'movie-52', title: 'Herat Nights', posterUrl: 'https://image.tmdb.org/t/p/w500/zLz0pjd0Yg5i262s5fP52aTx20.jpg', category: 'Serial Doble Afghan', createdAt: aMonthAgo.toISOString(), views: 4321, episodes: [], },
  { id: 'movie-53', title: 'The Lion of Panjshir', posterUrl: 'https://image.tmdb.org/t/p/w500/mK2I4ILs1b3FkM5a3o2lC8L0KAF.jpg', category: 'Serial Doble Afghan', createdAt: aMonthAgo.toISOString(), views: 6543, episodes: [], },
  { id: 'movie-54', title: 'Balkh Legacy', posterUrl: 'https://image.tmdb.org/t/p/w500/askP0EVa2c3DC89b3iOMaSA2YgN.jpg', category: 'Serial Doble Afghan', createdAt: aMonthAgo.toISOString(), views: 3210, episodes: [], },
  { id: 'movie-55', title: 'Secrets of the City', posterUrl: 'https://image.tmdb.org/t/p/w500/yAS4PSpacB1Pdw25wcsA6DiGAT3.jpg', category: 'Serial Doble Afghan', createdAt: twoDaysAgo.toISOString(), views: 7654, episodes: [], },
  { id: 'movie-56', title: 'The Orphanage', posterUrl: 'https://image.tmdb.org/t/p/w500/u3Mvhe9fUdqvy4a2w1i9ACdE4UD.jpg', category: 'Serial Doble Afghan', createdAt: aMonthAgo.toISOString(), views: 2109, episodes: [], },
  { id: 'movie-57', title: 'Golden Poppy', posterUrl: 'https://image.tmdb.org/t/p/w500/sTfQ01T6bYt3d1bUllxepYfVTes.jpg', category: 'Serial Doble Afghan', createdAt: aMonthAgo.toISOString(), views: 4567, episodes: [], },
  { id: 'movie-58', title: 'Across the Border', posterUrl: 'https://image.tmdb.org/t/p/w500/pCX26n0Iqrxe2PAAdfy1l5vQoNF.jpg', category: 'Serial Doble Afghan', createdAt: aMonthAgo.toISOString(), views: 3456, episodes: [], },
  { id: 'movie-59', title: 'Homeland Eagles', posterUrl: 'https://image.tmdb.org/t/p/w500/1s5eA9tML0imAb8fB3f6a22g2GO.jpg', category: 'Serial Doble Afghan', createdAt: aMonthAgo.toISOString(), views: 5678, episodes: [], },
  { id: 'movie-60', title: 'The Kite Runner Series', posterUrl: 'https://image.tmdb.org/t/p/w500/lNR69V5OL2WNPBlq74iB2uEG2s.jpg', category: 'Serial Doble Afghan', createdAt: aMonthAgo.toISOString(), views: 8765, episodes: [], },
];

export const MOCK_TV_CHANNELS: TVChannel[] = [
  {
    id: 'gem-tv',
    name: 'GEM TV',
    logoUrl: 'https://www.gemgroup.tv/images/network-logos/gem-tv.png',
    streamUrls: [{ quality: 'Auto', url: 'https://live.aionet.ir/hls/gemtv/gemtv.m3u8' }],
  },
  {
    id: 'gem-series',
    name: 'GEM SERIES',
    logoUrl: 'https://www.gemgroup.tv/images/network-logos/series.png',
    streamUrls: [
        { quality: 'HD', url: 'https://live.aionet.ir/hls/gemseries/gemseries.m3u8' },
        { quality: 'SD', url: 'https://live.aionet.ir/hls/gemseries/gemseries.m3u8' }, // Note: Same URL for demo
    ],
  },
  {
    id: 'gem-onyx',
    name: 'ONYX HD',
    logoUrl: 'https://www.gemgroup.tv/images/network-logos/onyx.png',
    streamUrls: [{ quality: 'HD', url: 'https://live.aionet.ir/hls/gemonyx/gemonyx.m3u8' }],
  },
  {
    id: 'gem-river',
    name: 'GEM RIVER',
    logoUrl: 'https://www.gemgroup.tv/images/network-logos/river.png',
    streamUrls: [{ quality: 'Auto', url: 'https://live.aionet.ir/hls/gemriver/gemriver.m3u8' }],
  },
  {
    id: 'gem-drama',
    name: 'GEM DRAMA',
    logoUrl: 'https://www.gemgroup.tv/images/network-logos/drama-plus.png',
    streamUrls: [{ quality: 'Auto', url: 'https://live.aionet.ir/hls/gemdrama/gemdrama.m3u8' }],
  },
  {
    id: 'gem-food',
    name: 'GEM FOOD',
    logoUrl: 'https://www.gemgroup.tv/images/network-logos/food.png',
    streamUrls: [{ quality: 'Auto', url: 'https://live.aionet.ir/hls/gemfood/gemfood.m3u8' }],
  },
  {
    id: 'gem-bollywood',
    name: 'GEM BOLLYWOOD',
    logoUrl: 'https://www.gemgroup.tv/images/network-logos/bollywood.png',
    streamUrls: [{ quality: 'Auto', url: 'https://live.aionet.ir/hls/gembollywood/gembollywood.m3u8' }],
  },
  {
    id: 'gem-mifa',
    name: 'GEM MIFA (JUNIOR)',
    logoUrl: 'https://www.gemgroup.tv/images/network-logos/mifa.png',
    streamUrls: [{ quality: 'Auto', url: 'https://live.aionet.ir/hls/gemmifa/gemmifa.m3u8' }],
  }
];