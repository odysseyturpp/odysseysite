import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  User,
} from 'firebase/auth';
import { auth, testConnection } from '../lib/firebase';
import {
  CruiseItem,
  Destination,
  ExcursionItem,
  ExperienceItem,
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
import {
  checkIsAdmin,
  fetchCollection,
  fetchSiteSettings,
} from '../services/firestoreService';

interface OdysseyContextValue {
  authReady: boolean;
  user: User | null;
  isAdmin: boolean;
  loadingData: boolean;
  usingEditorialFallback: boolean;
  settings: SiteSettings;
  destinations: Destination[];
  experiences: ExperienceItem[];
  parks: ParkItem[];
  cruises: CruiseItem[];
  excursions: ExcursionItem[];
  instagramPosts: InstagramPostItem[];
  resources: ResourceItem[];
  reviews: ReviewItem[];
  refreshPublicData: () => Promise<void>;
  refreshAdminData: () => Promise<void>;
  signInAdmin: () => Promise<void>;
  signOutAdmin: () => Promise<void>;
}

const OdysseyContext = createContext<OdysseyContextValue | null>(null);

export const OdysseyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loadingData, setLoadingData] = useState(true);
  const [usingEditorialFallback, setUsingEditorialFallback] = useState(false);

  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [destinations, setDestinations] = useState<Destination[]>(SEED_DESTINATIONS);
  const [experiences, setExperiences] = useState<ExperienceItem[]>(SEED_EXPERIENCES);
  const [parks, setParks] = useState<ParkItem[]>(SEED_PARKS);
  const [cruises, setCruises] = useState<CruiseItem[]>([]);
  const [excursions, setExcursions] = useState<ExcursionItem[]>([]);
  const [instagramPosts, setInstagramPosts] = useState<InstagramPostItem[]>([]);
  const [resources, setResources] = useState<ResourceItem[]>([]);
  const [reviews, setReviews] = useState<ReviewItem[]>(SEED_REVIEWS);

  const loadAll = useCallback(async (includeUnpublished: boolean) => {
    setLoadingData(true);
    try {
      const [
        siteCfg,
        destList,
        expList,
        parkList,
        cruiseList,
        excList,
        igList,
        resList,
        revList,
      ] = await Promise.all([
        fetchSiteSettings(),
        fetchCollection<Destination>('destinations', includeUnpublished, 120),
        fetchCollection<ExperienceItem>('experiences', includeUnpublished, 50),
        fetchCollection<ParkItem>('parks', includeUnpublished, 50),
        fetchCollection<CruiseItem>('cruises', includeUnpublished, 50),
        fetchCollection<ExcursionItem>('excursions', includeUnpublished, 100),
        fetchCollection<InstagramPostItem>('instagramPosts', includeUnpublished, 30),
        fetchCollection<ResourceItem>('resources', includeUnpublished, 50),
        fetchCollection<ReviewItem>('reviews', includeUnpublished, 50),
      ]);

      setSettings(siteCfg);
      const isCatalogEmpty = destList.length === 0 && expList.length === 0 && parkList.length === 0;
      setUsingEditorialFallback(isCatalogEmpty && !includeUnpublished);

      if (includeUnpublished) {
        setDestinations(destList);
      } else if (destList.length === 0) {
        setDestinations(SEED_DESTINATIONS);
      } else {
        const existingSlugs = new Set(destList.map((d) => d.slug));
        const merged = [
          ...destList,
          ...SEED_DESTINATIONS.filter((d) => !existingSlugs.has(d.slug)),
        ];
        setDestinations(merged);
      }
      setExperiences(
        (expList.length > 0 || includeUnpublished ? expList : SEED_EXPERIENCES).sort(
          (a, b) => (a.order ?? 0) - (b.order ?? 0),
        ),
      );
      setParks(parkList.length > 0 || includeUnpublished ? parkList : SEED_PARKS);
      setCruises(cruiseList);
      setExcursions(excList.sort((a, b) => a.date.localeCompare(b.date)));
      setInstagramPosts(igList);
      setResources(resList);
      setReviews(revList.length > 0 || includeUnpublished ? revList : SEED_REVIEWS);
    } catch {
      // Keep factual editorial seed visible if Firestore is temporarily unreachable
      setUsingEditorialFallback(true);
    } finally {
      setLoadingData(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    void testConnection();
    const unsub = onAuthStateChanged(auth, async (nextUser) => {
      const adminFlag = await checkIsAdmin(nextUser);
      if (!active) return;
      setUser(nextUser);
      setIsAdmin(adminFlag);
      setAuthReady(true);
      await loadAll(false);
    });
    return () => {
      active = false;
      unsub();
    };
  }, [loadAll]);

  const refreshPublicData = useCallback(async () => {
    await loadAll(false);
  }, [loadAll]);

  const refreshAdminData = useCallback(async () => {
    if (isAdmin) {
      await loadAll(true);
    }
  }, [isAdmin, loadAll]);

  const signInAdmin = useCallback(async () => {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    await signInWithPopup(auth, provider);
  }, []);

  const signOutAdmin = useCallback(async () => {
    await signOut(auth);
    setUser(null);
    setIsAdmin(false);
  }, []);

  return (
    <OdysseyContext.Provider
      value={{
        authReady,
        user,
        isAdmin,
        loadingData,
        usingEditorialFallback,
        settings,
        destinations,
        experiences,
        parks,
        cruises,
        excursions,
        instagramPosts,
        resources,
        reviews,
        refreshPublicData,
        refreshAdminData,
        signInAdmin,
        signOutAdmin,
      }}
    >
      {children}
    </OdysseyContext.Provider>
  );
};

export function useOdyssey(): OdysseyContextValue {
  const ctx = useContext(OdysseyContext);
  if (!ctx) throw new Error('useOdyssey must be used inside OdysseyProvider');
  return ctx;
}
