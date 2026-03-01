
export interface VideoQuality {
  quality: string;
  url: string;
}

export interface Slide {
  id: string;
  imageUrl: string;
  title: string;
  subtitle: string;
  buttonText?: string;
  buttonUrl?: string;
  duration?: number; // in seconds
}

export interface Episode {
  id: string;
  season: number;
  episodeNumber: number;
  title: string;
  description: string;
  videoUrls: VideoQuality[];
  createdAt: string;
  telegramUrl?: string;
}

export interface Movie {
  id:string;
  title: string;
  posterUrl: string;
  category: string;
  episodes: Episode[];
  createdAt: string;
  isVip?: boolean;
  views?: number;
  trailerUrl?: string;
  maxQuality?: 'HD' | '4K';
}

export interface LiveStreamInfo {
  title: string;
  thumbnailUrl: string;
  scheduledTime: string; // ISO 8601 date string
  streamUrls: VideoQuality[];
}

export interface TVChannel {
  id: string;
  name: string;
  logoUrl: string;
  streamUrls: VideoQuality[];
}

export type Currency = 'RUB' | 'USD' | 'TJS' | 'IRR';

export interface SubscriptionPlan {
  id:string;
  durationMonths?: number;
  durationDays?: number;
  titleKey: string;
  prices: Record<Currency, number>;
}

export interface BankDetails {
  name: string;
  logoUrl: string;
  cardNumber: string;
  cardHolder: string;
  deepLinkUrl: string;
}

export interface PaymentDetails {
  [bankKey: string]: BankDetails;
}


export interface SubscriptionRequest {
  id: string;
  userId: string;
  plan: SubscriptionPlan;
  receiptImageUrl: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
}