export type Region =
  | 'Brasil'
  | 'América do Sul'
  | 'Europa'
  | 'América do Norte'
  | 'Caribe'
  | 'Ásia'
  | 'Oriente Médio'
  | 'Oceania'
  | 'África';

export type PlateTone = 'deep' | 'blue' | 'mid' | 'ice' | 'champagne';

export interface Destination {
  id: string;
  slug: string;
  name: string;
  country: string;
  region: Region;
  excerpt: string;
  description: string;
  coverImage?: string;
  gallery?: string[];
  videoUrl?: string;
  attractions?: string[];
  gastronomy?: string;
  curiosities?: string;
  bestTime?: string;
  experiences?: string[];
  usefulInfo?: string;
  coordinates?: string;
  tone?: PlateTone;
  seoTitle?: string;
  seoDescription?: string;
  featured: boolean;
  published: boolean;
  isDemo?: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ExperienceItem {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  description: string;
  coverImage?: string;
  filterRegion?: string;
  order?: number;
  published: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ParkItem {
  id: string;
  slug: string;
  name: string;
  location: string;
  category: 'Temático' | 'Aquático' | 'Complexo';
  scope: 'Internacional' | 'Nacional';
  description: string;
  coverImage?: string;
  highlights?: string;
  ticketUrl?: string;
  published: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CruiseItem {
  id: string;
  company: string;
  shipName: string;
  route: string;
  duration?: string;
  scope: 'Nacional' | 'Internacional';
  description: string;
  coverImage?: string;
  videoUrl?: string;
  experienceInfo?: string;
  offersConditions?: string;
  published: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type ExcursionAvailability =
  | 'Disponível'
  | 'Últimas vagas'
  | 'Lista de espera'
  | 'Esgotado';

export interface ExcursionItem {
  id: string;
  title: string;
  destination: string;
  date: string; // YYYY-MM-DD
  time?: string;
  boardingLocation?: string;
  priceText?: string;
  agePolicy?: string;
  transportInfo?: string;
  availability: ExcursionAvailability;
  description?: string;
  coverImage?: string;
  published: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface InstagramPostItem {
  id: string;
  caption?: string;
  imageUrl?: string;
  postUrl: string;
  mediaType: 'image' | 'video';
  published: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ResourceItem {
  id: string;
  title: string;
  description?: string;
  fileUrl: string;
  category?: string;
  published: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface SiteSettings {
  whatsappNumber?: string;
  vipGroupUrl?: string;
  instagramHandle?: string;
  instagramUrl?: string;
  facebookUrl?: string;
  contactEmail?: string;
  logoUrl?: string;
  heroTitle?: string;
  heroSubtitle?: string;
  heroImageUrl?: string;
  heroVideoUrl?: string;
  aboutText?: string;
  cnpj?: string;
  cadasturNumber?: string;
  cadasturUrl?: string;
  legalInfo?: string;
  seoTitle?: string;
  seoDescription?: string;
  storeFlightsUrl?: string;
  storeHotelsUrl?: string;
  storePackagesUrl?: string;
  storeCruisesUrl?: string;
  storeParksUrl?: string;
  storeTransfersUrl?: string;
  updatedAt?: unknown;
}

export interface InquiryItem {
  id?: string;
  type: 'trip_plan' | 'contact';
  name: string;
  whatsapp?: string;
  email: string;
  destination?: string;
  origin?: string;
  travelPeriod?: string;
  adults?: number;
  children?: number;
  experienceType?: string;
  message?: string;
  status: 'new' | 'in_progress' | 'resolved';
  createdAt?: unknown;
}

export interface ReviewItem {
  id: string;
  authorName: string;
  city?: string;
  tripLabel: string;
  tripDate?: string;
  comment: string;
  rating: number;
  isExample?: boolean;
  published: boolean;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface AdminMemberItem {
  uid: string;
  email: string;
  displayName?: string;
  createdAt?: unknown;
}
