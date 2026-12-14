import { getApp, getApps, initializeApp } from 'firebase/app';
import {
  addDoc,
  collection,
  doc,
  getFirestore,
  increment,
  onSnapshot,
  orderBy,
  query,
  runTransaction,
  updateDoc,
} from 'firebase/firestore';
import {
  getDatabase,
  onValue,
  push,
  ref as rtdbRef,
  runTransaction as runRtdbTransaction,
  set as rtdbSet,
} from 'firebase/database';
import {
  DEFAULT_DEVELOPER_PROFILE,
  DEFAULT_YOUTUBE_ITEMS,
} from '@/src/data/defaultContent';
import { FIREBASE_PATHS, firebaseConfig } from '@/src/lib/remoteConfig';
import { extractYouTubeId, isYouTubeShortUrl } from '@/src/lib/youtube';
import {
  AppCategory,
  AppItem,
  AppReview,
  DeveloperProfile,
  YouTubeItem,
} from '@/src/types/portfolio';

const app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const rtdb = getDatabase(app);

function normalizeCategory(raw: unknown): AppCategory {
  if (raw === 'Games' || raw === 'Apps' || raw === 'Tools') return raw;
  const str = String(raw ?? '').toLowerCase();
  if (str.includes('game')) return 'Games';
  if (str.includes('tool') || str.includes('util')) return 'Tools';
  return 'Apps';
}

function normalizeAppDoc(
  id: string,
  data: Record<string, unknown>,
  sourceBackend: 'firestore' | 'rtdb'
): AppItem {
  const ratingCount = Math.max(0, Number(data.ratingCount ?? 0));
  const ratingSum = Math.max(0, Number(data.ratingSum ?? 0));
  const computedAvg =
    ratingCount > 0
      ? typeof data.ratingAvg === 'number' && data.ratingAvg > 0
        ? data.ratingAvg
        : Number((ratingSum / ratingCount).toFixed(1))
      : 0;

  const screenshots = Array.isArray(data.screenshots)
    ? data.screenshots.filter((s): s is string => typeof s === 'string' && s.trim().length > 0)
    : [];

  return {
    id,
    title: String(data.title ?? 'Untitled Release'),
    shortTagline: String(data.shortTagline ?? data.tagline ?? ''),
    category: normalizeCategory(data.category),
    version: String(data.version ?? '1.0.0'),
    fileSize: String(data.fileSize ?? '—'),
    description: String(data.description ?? ''),
    whatsNew: typeof data.whatsNew === 'string' && data.whatsNew.trim() ? data.whatsNew : undefined,
    logoUrl: String(data.logoUrl ?? data.iconUrl ?? ''),
    screenshots,
    apkUrl: String(data.apkUrl ?? data.downloadUrl ?? ''),
    youtubeUrl:
      typeof data.youtubeUrl === 'string' && data.youtubeUrl.trim()
        ? data.youtubeUrl.trim()
        : undefined,
    downloads: Math.max(0, Number(data.downloads ?? 0)),
    ratingAvg: Number(computedAvg.toFixed(1)),
    ratingCount,
    ratingSum,
    createdAt: Number(data.createdAt ?? Date.now()),
    updatedAt: Number(data.updatedAt ?? data.createdAt ?? Date.now()),
    accentColor: typeof data.accentColor === 'string' ? data.accentColor : undefined,
    sourceBackend,
  };
}

/**
 * Subscribe strictly to live Firebase apps (Firestore primary, Realtime Database secondary).
 * Emits an empty array [] when no apps exist — zero dummy/sample data.
 */
export function subscribeToApps(
  onUpdate: (apps: AppItem[], error?: string) => void
): () => void {
  let active = true;
  let firestoreApps: AppItem[] | null = null;
  let rtdbApps: AppItem[] | null = null;
  let firestoreSettled = false;
  let rtdbSettled = false;
  let lastError: string | undefined;

  const emit = () => {
    if (!active) return;
    if (firestoreApps && firestoreApps.length > 0) {
      onUpdate(firestoreApps);
      return;
    }
    if (rtdbApps && rtdbApps.length > 0) {
      onUpdate(rtdbApps);
      return;
    }
    if (firestoreSettled || rtdbSettled) {
      onUpdate([], lastError);
    }
  };

  const appsCol = collection(db, FIREBASE_PATHS.APPS_COLLECTION);
  const q = query(appsCol, orderBy('updatedAt', 'desc'));

  const unsubFirestore = onSnapshot(
    q,
    (snapshot) => {
      if (!active) return;
      firestoreSettled = true;
      lastError = undefined;
      firestoreApps = snapshot.docs.map((d) =>
        normalizeAppDoc(d.id, d.data() as Record<string, unknown>, 'firestore')
      );
      emit();
    },
    (err) => {
      if (!active) return;
      firestoreSettled = true;
      firestoreApps = [];
      if (!rtdbApps || rtdbApps.length === 0) {
        lastError = err?.message;
      }
      emit();
    }
  );

  const unsubRtdb = onValue(
    rtdbRef(rtdb, FIREBASE_PATHS.RTDB_APPS),
    (snapshot) => {
      if (!active) return;
      rtdbSettled = true;
      const val = snapshot.val();
      if (val && typeof val === 'object') {
        rtdbApps = Object.entries(val as Record<string, Record<string, unknown>>)
          .map(([id, data]) => normalizeAppDoc(id, data, 'rtdb'))
          .sort((a, b) => b.updatedAt - a.updatedAt);
      } else {
        rtdbApps = [];
      }
      emit();
    },
    (err) => {
      if (!active) return;
      rtdbSettled = true;
      rtdbApps = [];
      if (!firestoreApps || firestoreApps.length === 0) {
        lastError = lastError || err?.message;
      }
      emit();
    }
  );

  return () => {
    active = false;
    unsubFirestore();
    unsubRtdb();
  };
}

export function subscribeToDeveloperProfile(
  onUpdate: (profile: DeveloperProfile) => void
): () => void {
  let active = true;
  const profileDocRef = doc(
    db,
    FIREBASE_PATHS.SITE_CONFIG_COLLECTION,
    FIREBASE_PATHS.PROFILE_DOC_ID
  );

  const mergeProfile = (raw: Record<string, unknown> | null | undefined): DeveloperProfile => {
    if (!raw) return DEFAULT_DEVELOPER_PROFILE;
    return {
      ...DEFAULT_DEVELOPER_PROFILE,
      ...(typeof raw.name === 'string' && raw.name.trim() ? { name: raw.name.trim() } : {}),
      ...(typeof raw.age === 'number' ? { age: raw.age } : {}),
      ...(typeof raw.schoolClass === 'string' && raw.schoolClass.trim()
        ? { schoolClass: raw.schoolClass.trim() }
        : {}),
      ...(typeof raw.location === 'string' && raw.location.trim()
        ? { location: raw.location.trim() }
        : {}),
      ...(typeof raw.headline === 'string' && raw.headline.trim()
        ? { headline: raw.headline.trim() }
        : {}),
      ...(typeof raw.bio === 'string' && raw.bio.trim() ? { bio: raw.bio.trim() } : {}),
      ...(typeof raw.entrepreneurialNote === 'string' && raw.entrepreneurialNote.trim()
        ? { entrepreneurialNote: raw.entrepreneurialNote.trim() }
        : {}),
      ...(typeof raw.photo1Url === 'string' && raw.photo1Url.trim()
        ? { photo1Url: raw.photo1Url.trim() }
        : {}),
      ...(typeof raw.photo2Url === 'string' && raw.photo2Url.trim()
        ? { photo2Url: raw.photo2Url.trim() }
        : {}),
      ...(typeof raw.youtubeChannelUrl === 'string' && raw.youtubeChannelUrl.trim()
        ? { youtubeChannelUrl: raw.youtubeChannelUrl.trim() }
        : {}),
    };
  };

  let firestoreHasProfile = false;

  const unsubFirestore = onSnapshot(
    profileDocRef,
    (snap) => {
      if (!active) return;
      if (snap.exists()) {
        firestoreHasProfile = true;
        onUpdate(mergeProfile(snap.data() as Record<string, unknown>));
      }
    },
    () => {
      // Keep default identity if Firestore profile is not readable yet
    }
  );

  const unsubRtdb = onValue(
    rtdbRef(rtdb, FIREBASE_PATHS.RTDB_PROFILE),
    (snap) => {
      if (!active || firestoreHasProfile) return;
      const val = snap.val();
      if (val && typeof val === 'object') {
        onUpdate(mergeProfile(val as Record<string, unknown>));
      }
    },
    () => {
      // Keep default identity if RTDB profile is not readable yet
    }
  );

  return () => {
    active = false;
    unsubFirestore();
    unsubRtdb();
  };
}

function normalizeYouTubeItems(
  entries: Array<{ id: string; data: Record<string, unknown> }>
): YouTubeItem[] {
  const parsed: YouTubeItem[] = [];
  entries.forEach(({ id, data }, idx) => {
    const url = String(data.url ?? '');
    const videoId =
      typeof data.videoId === 'string' && data.videoId.trim()
        ? data.videoId.trim()
        : extractYouTubeId(url) ?? '';
    if (!videoId) return;
    const type: 'video' | 'short' =
      data.type === 'short' || isYouTubeShortUrl(url) ? 'short' : 'video';
    parsed.push({
      id,
      title: String(data.title ?? (type === 'short' ? 'YouTube Short' : 'YouTube Video')),
      url:
        url ||
        (type === 'short'
          ? `https://youtube.com/shorts/${videoId}`
          : `https://youtu.be/${videoId}`),
      videoId,
      type,
      order: typeof data.order === 'number' ? data.order : idx + 1,
    });
  });
  return parsed.sort((a, b) => a.order - b.order);
}

export function subscribeToYouTubeItems(
  onUpdate: (items: YouTubeItem[]) => void
): () => void {
  let active = true;
  let firestoreHasDocs = false;

  const ytQuery = query(
    collection(db, FIREBASE_PATHS.YOUTUBE_COLLECTION),
    orderBy('order', 'asc')
  );

  const unsubFirestore = onSnapshot(
    ytQuery,
    (snap) => {
      if (!active) return;
      if (!snap.empty) {
        const items = normalizeYouTubeItems(
          snap.docs.map((d) => ({ id: d.id, data: d.data() as Record<string, unknown> }))
        );
        if (items.length > 0) {
          firestoreHasDocs = true;
          onUpdate(items);
          return;
        }
      }
      firestoreHasDocs = false;
      onUpdate(DEFAULT_YOUTUBE_ITEMS);
    },
    () => {
      if (!firestoreHasDocs) {
        onUpdate(DEFAULT_YOUTUBE_ITEMS);
      }
    }
  );

  const unsubRtdb = onValue(
    rtdbRef(rtdb, FIREBASE_PATHS.RTDB_YOUTUBE),
    (snap) => {
      if (!active || firestoreHasDocs) return;
      const val = snap.val();
      if (val && typeof val === 'object') {
        const entries = Object.entries(val as Record<string, Record<string, unknown>>).map(
          ([id, data]) => ({ id, data })
        );
        const items = normalizeYouTubeItems(entries);
        if (items.length > 0) {
          onUpdate(items);
        }
      }
    },
    () => {
      // Defaults remain active
    }
  );

  return () => {
    active = false;
    unsubFirestore();
    unsubRtdb();
  };
}

export function subscribeToAppReviews(
  appId: string,
  sourceBackend: 'firestore' | 'rtdb' = 'firestore',
  onUpdate: (reviews: AppReview[]) => void
): () => void {
  let active = true;

  if (sourceBackend === 'rtdb') {
    const unsub = onValue(
      rtdbRef(rtdb, `${FIREBASE_PATHS.RTDB_APPS}/${appId}/reviews`),
      (snap) => {
        if (!active) return;
        const val = snap.val();
        if (!val || typeof val !== 'object') {
          onUpdate([]);
          return;
        }
        const reviews: AppReview[] = Object.entries(
          val as Record<string, Record<string, unknown>>
        )
          .map(([id, data]) => ({
            id,
            authorName: String(data.authorName ?? 'Visitor'),
            rating: Number(data.rating ?? 5),
            comment: String(data.comment ?? ''),
            createdAt: Number(data.createdAt ?? Date.now()),
          }))
          .sort((a, b) => b.createdAt - a.createdAt);
        onUpdate(reviews);
      },
      () => {
        if (active) onUpdate([]);
      }
    );
    return () => {
      active = false;
      unsub();
    };
  }

  const reviewsCol = collection(
    db,
    FIREBASE_PATHS.APPS_COLLECTION,
    appId,
    FIREBASE_PATHS.REVIEWS_SUBCOLLECTION
  );
  const q = query(reviewsCol, orderBy('createdAt', 'desc'));

  const unsub = onSnapshot(
    q,
    (snap) => {
      if (!active) return;
      const remoteReviews: AppReview[] = snap.docs.map((d) => {
        const data = d.data() as Record<string, unknown>;
        return {
          id: d.id,
          authorName: String(data.authorName ?? 'Visitor'),
          rating: Number(data.rating ?? 5),
          comment: String(data.comment ?? ''),
          createdAt: Number(data.createdAt ?? Date.now()),
        };
      });
      onUpdate(remoteReviews);
    },
    () => {
      if (active) onUpdate([]);
    }
  );

  return () => {
    active = false;
    unsub();
  };
}

export async function submitAppReview(params: {
  appId: string;
  sourceBackend?: 'firestore' | 'rtdb';
  authorName: string;
  rating: number;
  comment: string;
}): Promise<void> {
  const cleanName = params.authorName.trim().slice(0, 60) || 'Visitor';
  const cleanComment = params.comment.trim().slice(0, 600);
  const clampedRating = Math.min(5, Math.max(1, Math.round(params.rating)));
  const createdAt = Date.now();

  if (!cleanComment) {
    throw new Error('Comment cannot be empty.');
  }

  if (params.sourceBackend === 'rtdb') {
    const newRevRef = push(
      rtdbRef(rtdb, `${FIREBASE_PATHS.RTDB_APPS}/${params.appId}/reviews`)
    );
    await rtdbSet(newRevRef, {
      authorName: cleanName,
      rating: clampedRating,
      comment: cleanComment,
      createdAt,
    });

    await runRtdbTransaction(
      rtdbRef(rtdb, `${FIREBASE_PATHS.RTDB_APPS}/${params.appId}`),
      (current) => {
        if (!current || typeof current !== 'object') return current;
        const prevCount = Number(current.ratingCount ?? 0);
        const prevSum = Number(current.ratingSum ?? 0);
        const nextCount = prevCount + 1;
        const nextSum = prevSum + clampedRating;
        current.ratingCount = nextCount;
        current.ratingSum = nextSum;
        current.ratingAvg = Number((nextSum / nextCount).toFixed(1));
        return current;
      }
    );
    return;
  }

  const reviewsCol = collection(
    db,
    FIREBASE_PATHS.APPS_COLLECTION,
    params.appId,
    FIREBASE_PATHS.REVIEWS_SUBCOLLECTION
  );
  await addDoc(reviewsCol, {
    authorName: cleanName,
    rating: clampedRating,
    comment: cleanComment,
    createdAt,
  });

  const appDocRef = doc(db, FIREBASE_PATHS.APPS_COLLECTION, params.appId);
  await runTransaction(db, async (tx) => {
    const snap = await tx.get(appDocRef);
    if (!snap.exists()) return;
    const data = snap.data();
    const prevCount = Number(data.ratingCount ?? 0);
    const prevSum = Number(data.ratingSum ?? 0);
    const nextCount = prevCount + 1;
    const nextSum = prevSum + clampedRating;
    const nextAvg = Number((nextSum / nextCount).toFixed(1));
    tx.update(appDocRef, {
      ratingCount: nextCount,
      ratingSum: nextSum,
      ratingAvg: nextAvg,
    });
  });
}

export async function recordAppDownload(
  appId: string,
  sourceBackend: 'firestore' | 'rtdb' = 'firestore'
): Promise<void> {
  if (sourceBackend === 'rtdb') {
    await runRtdbTransaction(
      rtdbRef(rtdb, `${FIREBASE_PATHS.RTDB_APPS}/${appId}/downloads`),
      (current) => (typeof current === 'number' ? current + 1 : 1)
    );
    return;
  }

  const appDocRef = doc(db, FIREBASE_PATHS.APPS_COLLECTION, appId);
  await updateDoc(appDocRef, {
    downloads: increment(1),
  });
}
