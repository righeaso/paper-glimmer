import {
  BlockedUserItem,
  DiaryEntry,
  FoxTamingState,
  UnlockedConnection,
  UserProfile,
} from '../types/diary';

const PREFIX = 'paper_glimmer_';
const GUEST_DIARIES_KEY = 'pg_guest_diaries';
const GUEST_MERGED_META_PREFIX = 'pg_guest_merged_';
export const WELCOME_SEEN_KEY = 'paper_glimmer_welcome_seen';

export const GUEST_AUTHOR_ID = 'guest-local';

export function hasSeenWelcomeHint(): boolean {
  if (typeof window === 'undefined') return true;
  try {
    return window.localStorage.getItem(WELCOME_SEEN_KEY) === 'true';
  } catch {
    return false;
  }
}

export function markWelcomeHintSeen(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(WELCOME_SEEN_KEY, 'true');
  } catch {
    // Ignore storage access errors
  }
}

function getKey(base: string, userId: string): string {
  return `${PREFIX}${base}_${userId}`;
}

function getGuestMergedMetaKey(userId: string): string {
  return `${GUEST_MERGED_META_PREFIX}${userId}`;
}

export interface CachedUserData {
  profile: UserProfile | null;
  myDiaries: DiaryEntry[] | null;
  connections: UnlockedConnection[] | null;
  blockedUsers: BlockedUserItem[] | null;
}

export interface MergedGuestMeta {
  fingerprints: string[];
  diaryIds: string[];
}

export function getDiaryMergeFingerprint(
  diary: Pick<DiaryEntry, 'publishedDate' | 'entryDate' | 'title' | 'content'>,
): string {
  const datePart = (diary.publishedDate || diary.entryDate || '').trim();
  const titlePart = diary.title.trim();
  const contentPart = diary.content.trim();
  return `${datePart}::${titlePart}::${contentPart}`;
}

export function loadGuestDiaries(): DiaryEntry[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(GUEST_DIARIES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is DiaryEntry =>
        Boolean(item) &&
        typeof item === 'object' &&
        typeof item.id === 'string' &&
        typeof item.title === 'string' &&
        typeof item.content === 'string',
    );
  } catch {
    return [];
  }
}

export function saveGuestDiaries(diaries: DiaryEntry[]): void {
  if (typeof window === 'undefined') return;
  try {
    if (diaries.length === 0) {
      window.localStorage.removeItem(GUEST_DIARIES_KEY);
    } else {
      window.localStorage.setItem(GUEST_DIARIES_KEY, JSON.stringify(diaries));
    }
  } catch {
    // Ignore quota errors
  }
}

export function removeGuestDiariesByIds(ids: string[]): DiaryEntry[] {
  const idSet = new Set(ids);
  const remaining = loadGuestDiaries().filter((d) => !idSet.has(d.id));
  saveGuestDiaries(remaining);
  return remaining;
}

export function loadMergedGuestMeta(userId: string): MergedGuestMeta {
  if (typeof window === 'undefined' || !userId) {
    return {fingerprints: [], diaryIds: []};
  }
  try {
    const raw = window.localStorage.getItem(getGuestMergedMetaKey(userId));
    if (!raw) return {fingerprints: [], diaryIds: []};
    const parsed = JSON.parse(raw) as Partial<MergedGuestMeta>;
    return {
      fingerprints: Array.isArray(parsed.fingerprints)
        ? parsed.fingerprints.filter((v): v is string => typeof v === 'string')
        : [],
      diaryIds: Array.isArray(parsed.diaryIds)
        ? parsed.diaryIds.filter((v): v is string => typeof v === 'string')
        : [],
    };
  } catch {
    return {fingerprints: [], diaryIds: []};
  }
}

export function saveMergedGuestMeta(
  userId: string,
  meta: MergedGuestMeta,
): void {
  if (typeof window === 'undefined' || !userId) return;
  try {
    const deduped: MergedGuestMeta = {
      fingerprints: Array.from(new Set(meta.fingerprints)),
      diaryIds: Array.from(new Set(meta.diaryIds)),
    };
    window.localStorage.setItem(
      getGuestMergedMetaKey(userId),
      JSON.stringify(deduped),
    );
  } catch {
    // Ignore quota errors
  }
}

export function loadUserCache(userId: string): CachedUserData {
  if (typeof window === 'undefined' || !userId) {
    return {
      profile: null,
      myDiaries: null,
      connections: null,
      blockedUsers: null,
    };
  }

  const safeParse = <T,>(key: string): T | null => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : null;
    } catch {
      return null;
    }
  };

  const rawBlocked = safeParse<Array<string | BlockedUserItem>>(
    getKey('blocked', userId),
  );
  const blockedUsers: BlockedUserItem[] | null = rawBlocked
    ? rawBlocked.map((item) =>
        typeof item === 'string'
          ? {userId: item, name: '匿名筆友'}
          : item,
      )
    : null;

  return {
    profile: safeParse<UserProfile>(getKey('profile', userId)),
    myDiaries: safeParse<DiaryEntry[]>(getKey('diaries', userId)),
    connections: safeParse<UnlockedConnection[]>(getKey('connections', userId)),
    blockedUsers,
  };
}

export function saveUserProfileCache(userId: string, profile: UserProfile): void {
  if (typeof window === 'undefined' || !userId) return;
  try {
    window.localStorage.setItem(
      getKey('profile', userId),
      JSON.stringify(profile),
    );
  } catch {
    // Ignore quota errors
  }
}

export function saveUserDiariesCache(userId: string, diaries: DiaryEntry[]): void {
  if (typeof window === 'undefined' || !userId) return;
  try {
    // Only persist diaries strictly owned by this userId
    const owned = diaries.filter(
      (d) => d.authorId === userId || d.userId === userId,
    );
    window.localStorage.setItem(getKey('diaries', userId), JSON.stringify(owned));
  } catch {
    // Ignore quota errors
  }
}

export function saveUserConnectionsCache(
  userId: string,
  connections: UnlockedConnection[],
): void {
  if (typeof window === 'undefined' || !userId) return;
  try {
    window.localStorage.setItem(
      getKey('connections', userId),
      JSON.stringify(connections),
    );
  } catch {
    // Ignore quota errors
  }
}

export function saveUserBlockedUsersCache(
  userId: string,
  blockedUsers: BlockedUserItem[],
): void {
  if (typeof window === 'undefined' || !userId) return;
  try {
    window.localStorage.setItem(
      getKey('blocked', userId),
      JSON.stringify(blockedUsers),
    );
  } catch {
    // Ignore quota errors
  }
}

export const EMPTY_FOX_TAMING_STATE: FoxTamingState = {
  partnerId: null,
  partnerName: null,
  countsByPartner: {},
  lastRitualDateByPartner: {},
};

export function loadFoxTamingState(userId: string | null): FoxTamingState {
  if (typeof window === 'undefined' || !userId) {
    return EMPTY_FOX_TAMING_STATE;
  }
  try {
    const raw = window.localStorage.getItem(getKey('fox_taming', userId));
    if (!raw) return EMPTY_FOX_TAMING_STATE;
    const parsed = JSON.parse(raw) as Partial<FoxTamingState>;
    const countsByPartner: Record<string, number> = {};
    if (parsed.countsByPartner && typeof parsed.countsByPartner === 'object') {
      for (const [k, v] of Object.entries(parsed.countsByPartner)) {
        if (typeof v === 'number' && Number.isFinite(v) && v >= 0) {
          countsByPartner[k] = v;
        }
      }
    }
    const lastRitualDateByPartner: Record<string, string> = {};
    if (
      parsed.lastRitualDateByPartner &&
      typeof parsed.lastRitualDateByPartner === 'object'
    ) {
      for (const [k, v] of Object.entries(parsed.lastRitualDateByPartner)) {
        if (typeof v === 'string' && v.trim()) {
          lastRitualDateByPartner[k] = v;
        }
      }
    }
    return {
      partnerId:
        typeof parsed.partnerId === 'string' && parsed.partnerId.trim()
          ? parsed.partnerId
          : null,
      partnerName:
        typeof parsed.partnerName === 'string' && parsed.partnerName.trim()
          ? parsed.partnerName
          : null,
      countsByPartner,
      lastRitualDateByPartner,
    };
  } catch {
    return EMPTY_FOX_TAMING_STATE;
  }
}

export function saveFoxTamingState(
  userId: string | null,
  state: FoxTamingState,
): void {
  if (typeof window === 'undefined' || !userId) return;
  try {
    window.localStorage.setItem(
      getKey('fox_taming', userId),
      JSON.stringify(state),
    );
  } catch {
    // Ignore quota errors
  }
}

/**
 * 徹底清除所有非當前 user.id 的 paper_glimmer_* 本機快取；
 * 保留訪客未合併日記（pg_guest_diaries）與各帳號已合併指紋紀錄（pg_guest_merged_*）。
 */
export function purgeForeignUserCaches(activeUserId: string | null): void {
  if (typeof window === 'undefined') return;
  try {
    const keysToRemove: string[] = [];
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const key = window.localStorage.key(i);
      if (!key || !key.startsWith(PREFIX)) continue;
      if (key === WELCOME_SEEN_KEY) continue;
      if (!activeUserId || !key.endsWith(`_${activeUserId}`)) {
        keysToRemove.push(key);
      }
    }
    for (const key of keysToRemove) {
      window.localStorage.removeItem(key);
    }
  } catch {
    // Ignore storage access errors
  }
}
