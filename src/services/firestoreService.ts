import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import {
  db,
  handleFirestoreError,
  OperationType,
} from '../lib/firebase';
import {
  isBootstrapAdminEmail,
  validateAdminMemberInput,
} from '../utils/adminAuth';
import {
  AdminMemberItem,
  CruiseItem,
  Destination,
  ExcursionItem,
  ExperienceItem,
  InquiryItem,
  InstagramPostItem,
  ParkItem,
  ResourceItem,
  ReviewItem,
  SiteSettings,
} from '../types/odyssey';
import {
  DEFAULT_SITE_SETTINGS,
  SEED_DESTINATIONS,
  SEED_EXPERIENCES,
  SEED_PARKS,
  SEED_REVIEWS,
} from '../data/editorialCatalog';
import { User } from 'firebase/auth';

function sanitizeId(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 100) || `item-${Date.now()}`;
}

export async function checkIsAdmin(user: User | null): Promise<boolean> {
  if (!user || !user.emailVerified) return false;
  if (isBootstrapAdminEmail(user.email, user.emailVerified)) return true;
  try {
    const snap = await getDoc(doc(db, 'admins', user.uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export async function fetchSiteSettings(): Promise<SiteSettings> {
  try {
    const snap = await getDoc(doc(db, 'settings', 'site'));
    if (!snap.exists()) return { ...DEFAULT_SITE_SETTINGS };
    const data = snap.data() as Partial<SiteSettings>;
    return {
      ...DEFAULT_SITE_SETTINGS,
      ...data,
      heroTitle: data.heroTitle || DEFAULT_SITE_SETTINGS.heroTitle,
      heroSubtitle: data.heroSubtitle || DEFAULT_SITE_SETTINGS.heroSubtitle,
      heroImageUrl: data.heroImageUrl || DEFAULT_SITE_SETTINGS.heroImageUrl,
      whatsappNumber: data.whatsappNumber || DEFAULT_SITE_SETTINGS.whatsappNumber,
      vipGroupUrl: data.vipGroupUrl || DEFAULT_SITE_SETTINGS.vipGroupUrl,
      instagramHandle: data.instagramHandle || DEFAULT_SITE_SETTINGS.instagramHandle,
      instagramUrl: data.instagramUrl || DEFAULT_SITE_SETTINGS.instagramUrl,
      facebookUrl: data.facebookUrl || DEFAULT_SITE_SETTINGS.facebookUrl,
      contactEmail: data.contactEmail || DEFAULT_SITE_SETTINGS.contactEmail,
      aboutText: data.aboutText || DEFAULT_SITE_SETTINGS.aboutText,
      cnpj: data.cnpj || DEFAULT_SITE_SETTINGS.cnpj,
      cadasturNumber: data.cadasturNumber || DEFAULT_SITE_SETTINGS.cadasturNumber,
      cadasturUrl: data.cadasturUrl || DEFAULT_SITE_SETTINGS.cadasturUrl,
    };
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, 'settings/site');
  }
}

export async function saveSiteSettings(settings: Partial<SiteSettings>): Promise<void> {
  const allowed: (keyof SiteSettings)[] = [
    'whatsappNumber',
    'vipGroupUrl',
    'instagramHandle',
    'instagramUrl',
    'contactEmail',
    'logoUrl',
    'heroTitle',
    'heroSubtitle',
    'heroImageUrl',
    'heroVideoUrl',
    'aboutText',
    'cnpj',
    'cadasturNumber',
    'cadasturUrl',
    'legalInfo',
    'seoTitle',
    'seoDescription',
    'storeFlightsUrl',
    'storeHotelsUrl',
    'storePackagesUrl',
    'storeCruisesUrl',
    'storeParksUrl',
    'storeTransfersUrl',
  ];
  const payload: Record<string, unknown> = { updatedAt: serverTimestamp() };
  for (const key of allowed) {
    if (typeof settings[key] === 'string') {
      payload[key] = settings[key];
    }
  }
  try {
    await setDoc(doc(db, 'settings', 'site'), payload, { merge: false });
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'settings/site');
  }
}

export async function fetchCollection<T extends { id: string }>(
  collectionName: string,
  includeUnpublished: boolean,
  maxItems = 100,
): Promise<T[]> {
  try {
    const q = includeUnpublished
      ? query(collection(db, collectionName), limit(maxItems))
      : query(
          collection(db, collectionName),
          where('published', '==', true),
          limit(maxItems),
        );
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<T, 'id'>) }) as T);
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, collectionName);
  }
}

export async function saveDestination(
  data: Omit<Destination, 'id' | 'createdAt' | 'updatedAt'>,
  existingId?: string,
): Promise<string> {
  const id = sanitizeId(existingId || data.slug || data.name);
  const ref = doc(db, 'destinations', id);
  const payload: Record<string, unknown> = {
    slug: sanitizeId(data.slug || data.name),
    name: data.name.trim().slice(0, 120),
    country: data.country.trim().slice(0, 80),
    region: data.region,
    excerpt: data.excerpt.trim().slice(0, 320),
    description: data.description.trim().slice(0, 5000),
    coverImage: (data.coverImage || '').trim().slice(0, 600),
    gallery: (data.gallery || []).filter(Boolean).slice(0, 8),
    videoUrl: (data.videoUrl || '').trim().slice(0, 600),
    attractions: (data.attractions || []).filter(Boolean).slice(0, 10),
    gastronomy: (data.gastronomy || '').trim().slice(0, 1500),
    curiosities: (data.curiosities || '').trim().slice(0, 1500),
    bestTime: (data.bestTime || '').trim().slice(0, 240),
    experiences: (data.experiences || []).filter(Boolean).slice(0, 8),
    usefulInfo: (data.usefulInfo || '').trim().slice(0, 1500),
    coordinates: (data.coordinates || '').trim().slice(0, 80),
    tone: data.tone || 'deep',
    seoTitle: (data.seoTitle || '').trim().slice(0, 160),
    seoDescription: (data.seoDescription || '').trim().slice(0, 320),
    featured: Boolean(data.featured),
    published: Boolean(data.published),
    isDemo: Boolean(data.isDemo),
    updatedAt: serverTimestamp(),
  };
  try {
    if (existingId) {
      await updateDoc(ref, payload);
    } else {
      await setDoc(ref, { ...payload, createdAt: serverTimestamp() });
    }
    return id;
  } catch (error) {
    handleFirestoreError(
      error,
      existingId ? OperationType.UPDATE : OperationType.CREATE,
      `destinations/${id}`,
    );
  }
}

export async function saveExperience(
  data: Omit<ExperienceItem, 'id' | 'createdAt' | 'updatedAt'>,
  existingId?: string,
): Promise<string> {
  const id = sanitizeId(existingId || data.slug || data.title);
  const ref = doc(db, 'experiences', id);
  const payload: Record<string, unknown> = {
    slug: sanitizeId(data.slug || data.title),
    title: data.title.trim().slice(0, 120),
    subtitle: (data.subtitle || '').trim().slice(0, 240),
    description: data.description.trim().slice(0, 2500),
    coverImage: (data.coverImage || '').trim().slice(0, 600),
    filterRegion: (data.filterRegion || '').trim().slice(0, 80),
    order: typeof data.order === 'number' ? data.order : 0,
    published: Boolean(data.published),
    updatedAt: serverTimestamp(),
  };
  try {
    if (existingId) {
      await updateDoc(ref, payload);
    } else {
      await setDoc(ref, { ...payload, createdAt: serverTimestamp() });
    }
    return id;
  } catch (error) {
    handleFirestoreError(
      error,
      existingId ? OperationType.UPDATE : OperationType.CREATE,
      `experiences/${id}`,
    );
  }
}

export async function savePark(
  data: Omit<ParkItem, 'id' | 'createdAt' | 'updatedAt'>,
  existingId?: string,
): Promise<string> {
  const id = sanitizeId(existingId || data.slug || data.name);
  const ref = doc(db, 'parks', id);
  const payload: Record<string, unknown> = {
    slug: sanitizeId(data.slug || data.name),
    name: data.name.trim().slice(0, 120),
    location: data.location.trim().slice(0, 120),
    category: data.category,
    scope: data.scope,
    description: data.description.trim().slice(0, 2000),
    coverImage: (data.coverImage || '').trim().slice(0, 600),
    highlights: (data.highlights || '').trim().slice(0, 800),
    ticketUrl: (data.ticketUrl || '').trim().slice(0, 600),
    published: Boolean(data.published),
    updatedAt: serverTimestamp(),
  };
  try {
    if (existingId) {
      await updateDoc(ref, payload);
    } else {
      await setDoc(ref, { ...payload, createdAt: serverTimestamp() });
    }
    return id;
  } catch (error) {
    handleFirestoreError(
      error,
      existingId ? OperationType.UPDATE : OperationType.CREATE,
      `parks/${id}`,
    );
  }
}

export async function saveCruise(
  data: Omit<CruiseItem, 'id' | 'createdAt' | 'updatedAt'>,
  existingId?: string,
): Promise<string> {
  const id = sanitizeId(existingId || `${data.company}-${data.shipName}-${Date.now().toString(36)}`);
  const ref = doc(db, 'cruises', id);
  const payload: Record<string, unknown> = {
    company: data.company.trim().slice(0, 120),
    shipName: data.shipName.trim().slice(0, 120),
    route: data.route.trim().slice(0, 200),
    duration: (data.duration || '').trim().slice(0, 80),
    scope: data.scope,
    description: data.description.trim().slice(0, 3000),
    coverImage: (data.coverImage || '').trim().slice(0, 600),
    videoUrl: (data.videoUrl || '').trim().slice(0, 600),
    experienceInfo: (data.experienceInfo || '').trim().slice(0, 1500),
    offersConditions: (data.offersConditions || '').trim().slice(0, 1000),
    published: Boolean(data.published),
    updatedAt: serverTimestamp(),
  };
  try {
    if (existingId) {
      await updateDoc(ref, payload);
    } else {
      await setDoc(ref, { ...payload, createdAt: serverTimestamp() });
    }
    return id;
  } catch (error) {
    handleFirestoreError(
      error,
      existingId ? OperationType.UPDATE : OperationType.CREATE,
      `cruises/${id}`,
    );
  }
}

export async function saveExcursion(
  data: Omit<ExcursionItem, 'id' | 'createdAt' | 'updatedAt'>,
  existingId?: string,
): Promise<string> {
  const id = sanitizeId(existingId || `${data.date}-${data.title}-${Date.now().toString(36)}`);
  const ref = doc(db, 'excursions', id);
  const payload: Record<string, unknown> = {
    title: data.title.trim().slice(0, 140),
    destination: data.destination.trim().slice(0, 120),
    date: data.date,
    time: (data.time || '').trim().slice(0, 40),
    boardingLocation: (data.boardingLocation || '').trim().slice(0, 240),
    priceText: (data.priceText || '').trim().slice(0, 120),
    agePolicy: (data.agePolicy || '').trim().slice(0, 240),
    transportInfo: (data.transportInfo || '').trim().slice(0, 320),
    availability: data.availability,
    description: (data.description || '').trim().slice(0, 2500),
    coverImage: (data.coverImage || '').trim().slice(0, 600),
    published: Boolean(data.published),
    updatedAt: serverTimestamp(),
  };
  try {
    if (existingId) {
      await updateDoc(ref, payload);
    } else {
      await setDoc(ref, { ...payload, createdAt: serverTimestamp() });
    }
    return id;
  } catch (error) {
    handleFirestoreError(
      error,
      existingId ? OperationType.UPDATE : OperationType.CREATE,
      `excursions/${id}`,
    );
  }
}

export async function saveInstagramPost(
  data: Omit<InstagramPostItem, 'id' | 'createdAt' | 'updatedAt'>,
  existingId?: string,
): Promise<string> {
  const id = sanitizeId(existingId || `ig-${Date.now().toString(36)}`);
  const ref = doc(db, 'instagramPosts', id);
  const payload: Record<string, unknown> = {
    caption: (data.caption || '').trim().slice(0, 500),
    imageUrl: (data.imageUrl || '').trim().slice(0, 600),
    postUrl: data.postUrl.trim().slice(0, 600),
    mediaType: data.mediaType,
    published: Boolean(data.published),
    updatedAt: serverTimestamp(),
  };
  try {
    if (existingId) {
      await updateDoc(ref, payload);
    } else {
      await setDoc(ref, { ...payload, createdAt: serverTimestamp() });
    }
    return id;
  } catch (error) {
    handleFirestoreError(
      error,
      existingId ? OperationType.UPDATE : OperationType.CREATE,
      `instagramPosts/${id}`,
    );
  }
}

export async function saveResource(
  data: Omit<ResourceItem, 'id' | 'createdAt' | 'updatedAt'>,
  existingId?: string,
): Promise<string> {
  const id = sanitizeId(existingId || `${data.title}-${Date.now().toString(36)}`);
  const ref = doc(db, 'resources', id);
  const payload: Record<string, unknown> = {
    title: data.title.trim().slice(0, 140),
    description: (data.description || '').trim().slice(0, 500),
    fileUrl: data.fileUrl.trim().slice(0, 600),
    category: (data.category || '').trim().slice(0, 80),
    published: Boolean(data.published),
    updatedAt: serverTimestamp(),
  };
  try {
    if (existingId) {
      await updateDoc(ref, payload);
    } else {
      await setDoc(ref, { ...payload, createdAt: serverTimestamp() });
    }
    return id;
  } catch (error) {
    handleFirestoreError(
      error,
      existingId ? OperationType.UPDATE : OperationType.CREATE,
      `resources/${id}`,
    );
  }
}

export async function saveReview(
  data: Omit<ReviewItem, 'id' | 'createdAt' | 'updatedAt'>,
  existingId?: string,
): Promise<string> {
  const id = sanitizeId(existingId || `rev-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`);
  const ref = doc(db, 'reviews', id);
  const clampedRating = Math.min(5, Math.max(1, Math.round(Number(data.rating) || 5)));
  const payload: Record<string, unknown> = {
    authorName: data.authorName.trim().slice(0, 100),
    city: (data.city || '').trim().slice(0, 80),
    tripLabel: data.tripLabel.trim().slice(0, 120),
    tripDate: (data.tripDate || '').trim().slice(0, 60),
    comment: data.comment.trim().slice(0, 1200),
    rating: clampedRating,
    isExample: Boolean(data.isExample),
    published: Boolean(data.published),
    updatedAt: serverTimestamp(),
  };
  try {
    if (existingId) {
      await updateDoc(ref, payload);
    } else {
      await setDoc(ref, { ...payload, createdAt: serverTimestamp() });
    }
    return id;
  } catch (error) {
    handleFirestoreError(
      error,
      existingId ? OperationType.UPDATE : OperationType.CREATE,
      `reviews/${id}`,
    );
  }
}

export async function submitPublicReview(data: {
  authorName: string;
  city?: string;
  tripLabel: string;
  tripDate?: string;
  comment: string;
  rating: number;
}): Promise<string> {
  const id = `rev-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  const clampedRating = Math.min(5, Math.max(1, Math.round(Number(data.rating) || 5)));
  const payload: Record<string, unknown> = {
    authorName: data.authorName.trim().slice(0, 100),
    tripLabel: data.tripLabel.trim().slice(0, 120),
    comment: data.comment.trim().slice(0, 1200),
    rating: clampedRating,
    isExample: false,
    published: false,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };
  if (data.city && data.city.trim()) {
    payload.city = data.city.trim().slice(0, 80);
  }
  if (data.tripDate && data.tripDate.trim()) {
    payload.tripDate = data.tripDate.trim().slice(0, 60);
  }
  try {
    await setDoc(doc(db, 'reviews', id), payload);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `reviews/${id}`);
  }
}

export async function deleteEntity(collectionName: string, id: string): Promise<void> {
  try {
    await deleteDoc(doc(db, collectionName, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `${collectionName}/${id}`);
  }
}

export async function submitInquiry(
  inquiry: Omit<InquiryItem, 'id' | 'status' | 'createdAt'>,
): Promise<string> {
  const id = `inq-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  const payload: Record<string, unknown> = {
    type: inquiry.type,
    name: inquiry.name.trim().slice(0, 140),
    email: inquiry.email.trim().slice(0, 160),
    status: 'new',
    createdAt: serverTimestamp(),
  };
  if (inquiry.whatsapp) payload.whatsapp = inquiry.whatsapp.trim().slice(0, 40);
  if (inquiry.destination) payload.destination = inquiry.destination.trim().slice(0, 140);
  if (inquiry.origin) payload.origin = inquiry.origin.trim().slice(0, 140);
  if (inquiry.travelPeriod) payload.travelPeriod = inquiry.travelPeriod.trim().slice(0, 120);
  if (typeof inquiry.adults === 'number') payload.adults = inquiry.adults;
  if (typeof inquiry.children === 'number') payload.children = inquiry.children;
  if (inquiry.experienceType) payload.experienceType = inquiry.experienceType.trim().slice(0, 120);
  if (inquiry.message) payload.message = inquiry.message.trim().slice(0, 2500);

  try {
    await setDoc(doc(db, 'inquiries', id), payload);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `inquiries/${id}`);
  }
}

export async function fetchInquiries(): Promise<InquiryItem[]> {
  try {
    const q = query(collection(db, 'inquiries'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<InquiryItem, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'inquiries');
  }
}

export async function updateInquiryStatus(
  id: string,
  status: InquiryItem['status'],
): Promise<void> {
  try {
    await updateDoc(doc(db, 'inquiries', id), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, `inquiries/${id}`);
  }
}

// Explicit admin-triggered seed for the editorial catalog (20 destinations, 8 experiences, 8 parks)
export async function seedEditorialCatalogToFirestore(): Promise<void> {
  try {
    const batch = writeBatch(db);
    for (const d of SEED_DESTINATIONS) {
      batch.set(doc(db, 'destinations', sanitizeId(d.slug)), {
        slug: sanitizeId(d.slug),
        name: d.name,
        country: d.country,
        region: d.region,
        excerpt: d.excerpt,
        description: d.description,
        coverImage: d.coverImage || '',
        gallery: [],
        videoUrl: '',
        attractions: d.attractions || [],
        gastronomy: d.gastronomy || '',
        curiosities: d.curiosities || '',
        bestTime: d.bestTime || '',
        experiences: d.experiences || [],
        usefulInfo: d.usefulInfo || '',
        coordinates: d.coordinates || '',
        tone: d.tone || 'deep',
        seoTitle: '',
        seoDescription: '',
        featured: d.featured,
        published: d.published,
        isDemo: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    for (const e of SEED_EXPERIENCES) {
      batch.set(doc(db, 'experiences', sanitizeId(e.slug)), {
        slug: sanitizeId(e.slug),
        title: e.title,
        subtitle: e.subtitle || '',
        description: e.description,
        coverImage: e.coverImage || '',
        filterRegion: e.filterRegion || '',
        order: e.order || 0,
        published: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    for (const p of SEED_PARKS) {
      batch.set(doc(db, 'parks', sanitizeId(p.slug)), {
        slug: sanitizeId(p.slug),
        name: p.name,
        location: p.location,
        category: p.category,
        scope: p.scope,
        description: p.description,
        coverImage: p.coverImage || '',
        highlights: p.highlights || '',
        ticketUrl: '',
        published: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    for (const r of SEED_REVIEWS) {
      batch.set(doc(db, 'reviews', sanitizeId(r.id)), {
        authorName: r.authorName,
        city: r.city || '',
        tripLabel: r.tripLabel,
        tripDate: r.tripDate || '',
        comment: r.comment,
        rating: r.rating,
        isExample: true,
        published: true,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    }
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, 'batch-seed');
  }
}

export async function fetchAdminMembers(): Promise<AdminMemberItem[]> {
  try {
    const q = query(collection(db, 'admins'), limit(50));
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data() as { email?: string; displayName?: string; createdAt?: unknown };
      return {
        uid: d.id,
        email: data.email || '',
        displayName: data.displayName,
        createdAt: data.createdAt,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'admins');
  }
}

export async function addAdminMember(input: {
  uid: string;
  email: string;
  displayName?: string;
}): Promise<void> {
  const check = validateAdminMemberInput(input);
  if (!check.valid || !check.normalized) {
    throw new Error(check.error || 'Dados de administrador inválidos.');
  }
  const { uid, email, displayName } = check.normalized;
  const ref = doc(db, 'admins', uid);
  const existing = await getDoc(ref);
  if (existing.exists()) {
    throw new Error('already-exists');
  }
  const payload: Record<string, unknown> = {
    email,
    createdAt: serverTimestamp(),
  };
  if (displayName) {
    payload.displayName = displayName;
  }
  try {
    await setDoc(ref, payload);
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `admins/${uid}`);
  }
}

export async function deleteAdminMember(uid: string): Promise<void> {
  const cleanUid = uid.trim();
  if (!cleanUid) return;
  try {
    await deleteDoc(doc(db, 'admins', cleanUid));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, `admins/${cleanUid}`);
  }
}

