import {translateStatic} from '../i18n/translations';
import {supabase} from '../lib/supabase';
import {
  ChatMessage,
  DiaryEntry,
  IncomingGlimmer,
  MoodTag,
  ReactionKey,
  UnlockedConnection,
  UserProfile,
} from '../types/diary';

interface PostgrestErrorLike {
  code?: string;
  message: string;
  details?: string | null;
  hint?: string | null;
}

interface RawProfileRow {
  id?: string;
  user_id?: string;
  nickname?: string;
  display_name?: string;
  username?: string;
  name?: string;
  bio?: string;
  writing_days?: number;
}

interface RawDiaryRow {
  id: string;
  author_id?: string;
  user_id?: string;
  author_name?: string;
  author_name_zh?: string;
  author_name_zh_tw?: string;
  author_name_en?: string;
  author_name_ja?: string;
  mood?: string;
  title?: string;
  content?: string;
  title_zh?: string;
  title_zh_tw?: string;
  title_en?: string;
  title_ja?: string;
  content_zh?: string;
  content_zh_tw?: string;
  content_en?: string;
  content_ja?: string;
  published_date?: string;
  entry_date?: string;
  is_edited?: boolean;
  created_at?: string;
  updated_at?: string;
}

function buildLocalizedTextMap(
  zh?: string | null,
  en?: string | null,
  ja?: string | null,
): Partial<Record<'zh-TW' | 'en' | 'ja', string>> | undefined {
  const map: Partial<Record<'zh-TW' | 'en' | 'ja', string>> = {};
  if (typeof zh === 'string' && zh.trim()) map['zh-TW'] = zh.trim();
  if (typeof en === 'string' && en.trim()) map.en = en.trim();
  if (typeof ja === 'string' && ja.trim()) map.ja = ja.trim();
  return Object.keys(map).length > 0 ? map : undefined;
}

interface RawReactionRow {
  id?: string;
  diary_id: string;
  from_user_id?: string;
  user_id?: string;
  to_user_id?: string;
  reaction?: string;
  reaction_type?: string;
  created_at?: string;
}

interface RawMessageRow {
  id: string;
  sender_id: string;
  receiver_id: string;
  content?: string;
  text?: string;
  created_at?: string;
}

const VALID_MOODS = new Set<string>(Object.values(MoodTag));
const VALID_REACTIONS = new Set<string>(Object.values(ReactionKey));

function normalizeMood(raw?: string): MoodTag {
  if (raw && VALID_MOODS.has(raw)) {
    return raw as MoodTag;
  }
  return MoodTag.CALM;
}

function normalizeReaction(raw?: string | null): ReactionKey | null {
  if (raw && VALID_REACTIONS.has(raw)) {
    return raw as ReactionKey;
  }
  return null;
}

function extractNickname(row?: RawProfileRow | null): string | null {
  if (!row) return null;
  const candidate =
    row.nickname || row.display_name || row.username || row.name || '';
  const trimmed = candidate.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function formatPgError(err: PostgrestErrorLike): string {
  const parts = [err.code ? `[${err.code}] ${err.message}` : err.message];
  if (err.details) parts.push(err.details);
  if (err.hint) parts.push(err.hint);
  return parts.join(' — ');
}

function isMissingColumnError(err: PostgrestErrorLike): boolean {
  return (
    err.code === 'PGRST204' ||
    err.code === '42703' ||
    /column .* does not exist/i.test(err.message) ||
    /could not find the '.*' column/i.test(err.message)
  );
}

function formatDisplayTime(iso?: string): string {
  if (!iso) return '剛剛';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '剛剛';

  const now = new Date();
  const isToday =
    date.getFullYear() === now.getFullYear() &&
    date.getMonth() === now.getMonth() &&
    date.getDate() === now.getDate();

  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');

  if (isToday) {
    return `今天 ${hh}:${mm}`;
  }
  return `${date.getMonth() + 1}/${date.getDate()} ${hh}:${mm}`;
}

function formatClockOnly(iso?: string): string {
  if (!iso) return '';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return '';
  const hh = String(date.getHours()).padStart(2, '0');
  const mm = String(date.getMinutes()).padStart(2, '0');
  return `${hh}:${mm}`;
}

export function computeWritingDaysFromDiaries(diaries: DiaryEntry[]): number {
  if (diaries.length === 0) return 0;
  const uniqueDays = new Set<string>();
  for (const d of diaries) {
    const key = d.publishedDate || d.entryDate || d.createdAt.split(' ')[0] || d.id;
    uniqueDays.add(key);
  }
  return uniqueDays.size;
}

export interface SyncedSnapshot {
  profile: UserProfile | null;
  diaries: DiaryEntry[];
  incomingGlimmers: IncomingGlimmer[];
  connections: UnlockedConnection[];
}

export async function loadPublicDiariesFromSupabase(): Promise<{
  diaries: DiaryEntry[];
  error: string | null;
}> {
  if (!supabase) {
    return {diaries: [], error: null};
  }

  try {
    const {data: diaryRows, error: diaryErr} = await supabase
      .from('diaries')
      .select('*')
      .order('created_at', {ascending: false});

    if (diaryErr) {
      return {diaries: [], error: formatPgError(diaryErr)};
    }

    // Best-effort profile nickname lookup; gracefully fall back to author_name if anon profiles read is restricted
    const nameById = new Map<string, string>();
    const {data: allProfiles, error: profileErr} = await supabase
      .from('profiles')
      .select('id, nickname');

    if (!profileErr && Array.isArray(allProfiles)) {
      (allProfiles as RawProfileRow[]).forEach((p) => {
        const key = p.id || p.user_id;
        const nick = extractNickname(p);
        if (key && nick) {
          nameById.set(key, nick);
        }
      });
    }

    const mappedDiaries: DiaryEntry[] = (
      (diaryRows as RawDiaryRow[] | null) ?? []
    ).map((row) => {
      const authorId = row.author_id || row.user_id || '';
      const dateStr =
        row.published_date ||
        row.entry_date ||
        (row.created_at ? row.created_at.slice(0, 10) : undefined);

      return {
        id: row.id,
        authorId,
        userId: row.user_id || row.author_id,
        authorName: nameById.get(authorId) || row.author_name || '匿名筆友',
        createdAt: formatDisplayTime(row.created_at),
        publishedDate: dateStr,
        entryDate: dateStr,
        updatedAt: row.updated_at ? formatDisplayTime(row.updated_at) : undefined,
        isEdited: Boolean(row.is_edited),
        mood: normalizeMood(row.mood),
        title: row.title || '無題日記',
        content: row.content || '',
        authorNameByLang: buildLocalizedTextMap(
          row.author_name_zh_tw || row.author_name_zh,
          row.author_name_en,
          row.author_name_ja,
        ),
        titleByLang: buildLocalizedTextMap(
          row.title_zh_tw || row.title_zh || row.title,
          row.title_en,
          row.title_ja,
        ),
        contentByLang: buildLocalizedTextMap(
          row.content_zh_tw || row.content_zh || row.content,
          row.content_en,
          row.content_ja,
        ),
        isMine: false,
        myReaction: null,
        receivedReactions: [],
      };
    });

    return {diaries: mappedDiaries, error: null};
  } catch (err) {
    return {
      diaries: [],
      error:
        err instanceof Error
          ? err.message
          : translateStatic('sync.errLoadPublicWall'),
    };
  }
}

export async function loadUserSnapshotFromSupabase(
  userId: string,
  fallbackProfile: UserProfile,
): Promise<{data: SyncedSnapshot | null; error: string | null}> {
  if (!supabase) {
    return {data: null, error: translateStatic('app.supabaseNotConfigured')};
  }

  try {
    // 1. Load user's profile from `profiles`
    const {data: profileById, error: profileErr} = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle<RawProfileRow>();

    if (profileErr) {
      return {data: null, error: formatPgError(profileErr)};
    }

    let profileRow = profileById;
    if (!profileRow) {
      const {data: profileByUserId} = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', userId)
        .maybeSingle<RawProfileRow>();
      if (profileByUserId) {
        profileRow = profileByUserId;
      }
    }

    let resolvedProfile: UserProfile = {...fallbackProfile, writingDays: 0};
    const fetchedNickname = extractNickname(profileRow);

    if (profileRow) {
      resolvedProfile = {
        nickname: fetchedNickname || fallbackProfile.nickname,
        bio: profileRow.bio || fallbackProfile.bio,
        writingDays: 0,
      };
    } else {
      await syncProfileToSupabase(userId, resolvedProfile);
    }

    // 2. Load all profiles for author name lookup
    const {data: allProfiles} = await supabase.from('profiles').select('*');
    const nameById = new Map<string, string>();
    (allProfiles as RawProfileRow[] | null)?.forEach((p) => {
      const key = p.id || p.user_id;
      const nick = extractNickname(p);
      if (key && nick) {
        nameById.set(key, nick);
      }
    });
    nameById.set(userId, resolvedProfile.nickname);

    // 3. Load diaries
    const {data: diaryRows, error: diaryErr} = await supabase
      .from('diaries')
      .select('*')
      .order('created_at', {ascending: false});

    if (diaryErr) {
      return {data: null, error: formatPgError(diaryErr)};
    }

    // 4. Load reactions
    const {data: reactionRows, error: reactionErr} = await supabase
      .from('reactions')
      .select('*');

    if (reactionErr) {
      return {data: null, error: formatPgError(reactionErr)};
    }

    // 5. Load messages
    const {data: messageRows, error: msgErr} = await supabase
      .from('messages')
      .select('*')
      .order('created_at', {ascending: true});

    if (msgErr) {
      return {data: null, error: formatPgError(msgErr)};
    }

    const reactions = (reactionRows as RawReactionRow[] | null) ?? [];
    const messages = (messageRows as RawMessageRow[] | null) ?? [];

    const myReactionByDiaryId = new Map<string, ReactionKey>();
    const receivedByDiaryId = new Map<
      string,
      {fromAuthorId: string; fromAuthorName: string; reaction: ReactionKey}[]
    >();

    for (const r of reactions) {
      const fromId = r.from_user_id || r.user_id || '';
      const reactionKey = normalizeReaction(r.reaction || r.reaction_type);
      if (!fromId || !reactionKey) continue;

      if (fromId === userId) {
        myReactionByDiaryId.set(r.diary_id, reactionKey);
      } else {
        const list = receivedByDiaryId.get(r.diary_id) ?? [];
        list.push({
          fromAuthorId: fromId,
          fromAuthorName: nameById.get(fromId) || '匿名筆友',
          reaction: reactionKey,
        });
        receivedByDiaryId.set(r.diary_id, list);
      }
    }

    const mappedDiaries: DiaryEntry[] = (
      (diaryRows as RawDiaryRow[] | null) ?? []
    ).map((row) => {
      const authorId = row.author_id || row.user_id || '';
      const isMine = authorId === userId || row.user_id === userId;
      const dateStr =
        row.published_date ||
        row.entry_date ||
        (row.created_at ? row.created_at.slice(0, 10) : undefined);

      return {
        id: row.id,
        authorId,
        userId: row.user_id || row.author_id,
        authorName:
          nameById.get(authorId) ||
          row.author_name ||
          (isMine ? resolvedProfile.nickname : '匿名筆友'),
        createdAt: formatDisplayTime(row.created_at),
        publishedDate: dateStr,
        entryDate: dateStr,
        updatedAt: row.updated_at ? formatDisplayTime(row.updated_at) : undefined,
        isEdited: Boolean(row.is_edited),
        mood: normalizeMood(row.mood),
        title: row.title || '無題日記',
        content: row.content || '',
        authorNameByLang: buildLocalizedTextMap(
          row.author_name_zh_tw || row.author_name_zh,
          row.author_name_en,
          row.author_name_ja,
        ),
        titleByLang: buildLocalizedTextMap(
          row.title_zh_tw || row.title_zh || row.title,
          row.title_en,
          row.title_ja,
        ),
        contentByLang: buildLocalizedTextMap(
          row.content_zh_tw || row.content_zh || row.content,
          row.content_en,
          row.content_ja,
        ),
        isMine,
        myReaction: myReactionByDiaryId.get(row.id) ?? null,
        receivedReactions: receivedByDiaryId.get(row.id) ?? [],
      };
    });

    const myOwnDiaries = mappedDiaries.filter(
      (d) => d.authorId === userId || d.userId === userId,
    );
    resolvedProfile = {
      ...resolvedProfile,
      writingDays: computeWritingDaysFromDiaries(myOwnDiaries),
    };

    // Derive incoming glimmers & mutual connections strictly for current userId
    const myDiariesMap = new Map(myOwnDiaries.map((d) => [d.id, d]));
    const otherDiariesByAuthor = new Map<string, DiaryEntry>();
    for (const d of mappedDiaries) {
      if (
        d.authorId !== userId &&
        d.userId !== userId &&
        !otherDiariesByAuthor.has(d.authorId)
      ) {
        otherDiariesByAuthor.set(d.authorId, d);
      }
    }

    const myReactionToAuthor = new Map<
      string,
      {diary: DiaryEntry; reaction: ReactionKey}
    >();
    for (const d of mappedDiaries) {
      if (d.authorId !== userId && d.userId !== userId && d.myReaction) {
        myReactionToAuthor.set(d.authorId, {diary: d, reaction: d.myReaction});
      }
    }

    const incomingGlimmers: IncomingGlimmer[] = [];
    const connections: UnlockedConnection[] = [];
    const seenPartners = new Set<string>();

    for (const r of reactions) {
      const fromId = r.from_user_id || r.user_id || '';
      const reactionKey = normalizeReaction(r.reaction || r.reaction_type);
      const myDiary = myDiariesMap.get(r.diary_id);
      if (!fromId || fromId === userId || !reactionKey || !myDiary) continue;
      if (seenPartners.has(fromId)) continue;
      seenPartners.add(fromId);

      const partnerName = nameById.get(fromId) || '匿名筆友';
      const myResponse = myReactionToAuthor.get(fromId);

      if (myResponse) {
        const partnerMessages: ChatMessage[] = messages
          .filter(
            (m) =>
              (m.sender_id === userId && m.receiver_id === fromId) ||
              (m.sender_id === fromId && m.receiver_id === userId),
          )
          .map((m) => ({
            id: m.id,
            sender: m.sender_id === userId ? 'me' : 'partner',
            text: m.content || m.text || '',
            timestamp: formatClockOnly(m.created_at),
          }));

        connections.push({
          partnerId: fromId,
          partnerName,
          unlockedAt: formatDisplayTime(r.created_at),
          myDiaryTitle: myDiary.title,
          myDiaryExcerpt: myDiary.content,
          partnerReactionToMe: reactionKey,
          theirDiaryId: myResponse.diary.id,
          theirDiaryTitle: myResponse.diary.title,
          theirDiaryExcerpt: myResponse.diary.content,
          myReactionToThem: myResponse.reaction,
          messages: partnerMessages,
        });
      } else {
        const theirDiary = otherDiariesByAuthor.get(fromId);
        if (theirDiary) {
          incomingGlimmers.push({
            fromAuthorId: fromId,
            fromAuthorName: partnerName,
            reaction: reactionKey,
            myDiaryId: myDiary.id,
            myDiaryTitle: myDiary.title,
            myDiaryExcerpt: myDiary.content,
            theirDiaryId: theirDiary.id,
            reactedAt: formatDisplayTime(r.created_at),
          });
        }
      }
    }

    return {
      data: {
        profile: resolvedProfile,
        diaries: mappedDiaries,
        incomingGlimmers,
        connections,
      },
      error: null,
    };
  } catch (err) {
    return {
      data: null,
      error:
        err instanceof Error
          ? err.message
          : translateStatic('sync.errSyncSupabase'),
    };
  }
}

export async function syncProfileToSupabase(
  userId: string,
  profile: UserProfile,
): Promise<string | null> {
  if (!supabase) return null;
  try {
    const {error} = await supabase.from('profiles').upsert({
      id: userId,
      nickname: profile.nickname.trim(),
      bio: profile.bio.trim(),
      writing_days: profile.writingDays,
      updated_at: new Date().toISOString(),
    });
    if (!error) return null;

    if (isMissingColumnError(error)) {
      const {error: minimalErr} = await supabase.from('profiles').upsert({
        id: userId,
        nickname: profile.nickname.trim(),
      });
      return minimalErr ? formatPgError(minimalErr) : null;
    }

    return formatPgError(error);
  } catch (err) {
    return err instanceof Error
      ? err.message
      : translateStatic('sync.errUpdateProfile');
  }
}

/**
 * 統一寫入 user_id 與 author_id（同時相容既有欄位並支援 upsert 上傳未同步日記）
 */
export async function syncUpsertDiaryToSupabase(
  userId: string,
  diary: DiaryEntry,
  profileForBootstrap?: UserProfile,
): Promise<string | null> {
  if (!supabase) return null;
  try {
    // Ensure profiles row exists first in case diaries.author_id references profiles(id)
    if (profileForBootstrap) {
      await syncProfileToSupabase(userId, profileForBootstrap);
    }

    const entryDate =
      diary.publishedDate ||
      diary.entryDate ||
      new Date().toISOString().slice(0, 10);

    const baseFields = {
      id: diary.id,
      user_id: userId,
      author_id: userId,
      author_name: diary.authorName,
      mood: diary.mood,
      title: diary.title,
      content: diary.content,
      published_date: entryDate,
      entry_date: entryDate,
      is_edited: Boolean(diary.isEdited),
    };

    const candidatePayloads: Record<string, unknown>[] = [
      baseFields,
      // Omit entry_date if table only uses published_date
      {
        id: diary.id,
        user_id: userId,
        author_id: userId,
        author_name: diary.authorName,
        mood: diary.mood,
        title: diary.title,
        content: diary.content,
        published_date: entryDate,
        is_edited: Boolean(diary.isEdited),
      },
      // Omit published_date if table only uses entry_date
      {
        id: diary.id,
        user_id: userId,
        author_id: userId,
        author_name: diary.authorName,
        mood: diary.mood,
        title: diary.title,
        content: diary.content,
        entry_date: entryDate,
      },
      // Core unified payload (both user_id and author_id)
      {
        id: diary.id,
        user_id: userId,
        author_id: userId,
        mood: diary.mood,
        title: diary.title,
        content: diary.content,
      },
      // Legacy single-owner fallbacks only if one of user_id/author_id column is missing
      {
        id: diary.id,
        author_id: userId,
        author_name: diary.authorName,
        mood: diary.mood,
        title: diary.title,
        content: diary.content,
        published_date: entryDate,
      },
      {
        id: diary.id,
        user_id: userId,
        author_name: diary.authorName,
        mood: diary.mood,
        title: diary.title,
        content: diary.content,
        entry_date: entryDate,
      },
    ];

    let lastError: PostgrestErrorLike | null = null;

    for (const payload of candidatePayloads) {
      const {error} = await supabase
        .from('diaries')
        .upsert(payload, {onConflict: 'id'});
      if (!error) return null;

      lastError = error;
      if (!isMissingColumnError(error)) {
        return formatPgError(error);
      }
    }

    return lastError
      ? formatPgError(lastError)
      : translateStatic('sync.errUpsertDiary');
  } catch (err) {
    return err instanceof Error
      ? err.message
      : translateStatic('sync.errSaveDiaryCloud');
  }
}

export async function syncUpdateDiaryToSupabase(
  userId: string,
  payload: {id: string; title: string; content: string; mood: MoodTag},
): Promise<string | null> {
  if (!supabase) return null;
  try {
    const updateWithMeta = {
      title: payload.title,
      content: payload.content,
      mood: payload.mood,
      is_edited: true,
      updated_at: new Date().toISOString(),
    };

    const {error} = await supabase
      .from('diaries')
      .update(updateWithMeta)
      .eq('id', payload.id)
      .or(`author_id.eq.${userId},user_id.eq.${userId}`);

    if (!error) return null;

    if (!isMissingColumnError(error)) {
      return formatPgError(error);
    }

    // Fallback attempts if some optional columns (is_edited, updated_at, author_id/user_id) differ
    const updateCore = {
      title: payload.title,
      content: payload.content,
      mood: payload.mood,
    };

    const attempts = [
      () =>
        supabase!
          .from('diaries')
          .update(updateCore)
          .eq('id', payload.id)
          .or(`author_id.eq.${userId},user_id.eq.${userId}`),
      () =>
        supabase!
          .from('diaries')
          .update(updateCore)
          .eq('id', payload.id)
          .eq('author_id', userId),
      () =>
        supabase!
          .from('diaries')
          .update(updateCore)
          .eq('id', payload.id)
          .eq('user_id', userId),
    ];

    let lastError: PostgrestErrorLike = error;
    for (const attempt of attempts) {
      const res = await attempt();
      if (!res.error) return null;
      lastError = res.error;
      if (!isMissingColumnError(res.error)) {
        return formatPgError(res.error);
      }
    }

    return formatPgError(lastError);
  } catch (err) {
    return err instanceof Error
      ? err.message
      : translateStatic('sync.errUpdateDiaryCloud');
  }
}

function isDuplicateKeyError(err: PostgrestErrorLike): boolean {
  return (
    err.code === '23505' ||
    /duplicate key value violates unique constraint/i.test(err.message)
  );
}

function isOnConflictSpecError(err: PostgrestErrorLike): boolean {
  return (
    err.code === '42P10' ||
    /no unique or exclusion constraint matching the ON CONFLICT/i.test(
      err.message,
    )
  );
}

function formatReactionPgError(err: PostgrestErrorLike): string {
  if (err.code === '42501') {
    return translateStatic('sync.errReactionRls');
  }
  if (isDuplicateKeyError(err)) {
    return translateStatic('sync.errReactionDuplicate');
  }
  return formatPgError(err);
}

export async function syncReactionToSupabase(
  userId: string,
  diaryId: string,
  toUserId: string,
  reaction: ReactionKey | null,
): Promise<string | null> {
  if (!supabase) return null;
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if (!uuidRegex.test(toUserId)) {
    return null;
  }

  const findExistingReaction = async (): Promise<{
    row: RawReactionRow | null;
    useUserIdColumn: boolean;
    error: string | null;
  }> => {
    // Prefer matching the (from_user_id, to_user_id) unique constraint first
    const byFromTo = await supabase!
      .from('reactions')
      .select('*')
      .eq('from_user_id', userId)
      .eq('to_user_id', toUserId)
      .limit(1)
      .maybeSingle<RawReactionRow>();

    if (!byFromTo.error) {
      if (byFromTo.data) {
        return {row: byFromTo.data, useUserIdColumn: false, error: null};
      }
      // Also check by (diary_id, from_user_id) in case an older row lacked to_user_id
      const byDiary = await supabase!
        .from('reactions')
        .select('*')
        .eq('diary_id', diaryId)
        .eq('from_user_id', userId)
        .limit(1)
        .maybeSingle<RawReactionRow>();

      if (byDiary.error && !isMissingColumnError(byDiary.error)) {
        return {
          row: null,
          useUserIdColumn: false,
          error: formatReactionPgError(byDiary.error),
        };
      }
      return {
        row: byDiary.data ?? null,
        useUserIdColumn: false,
        error: null,
      };
    }

    if (!isMissingColumnError(byFromTo.error)) {
      return {
        row: null,
        useUserIdColumn: false,
        error: formatReactionPgError(byFromTo.error),
      };
    }

    // Fallback for schemas using `user_id` or missing `to_user_id`
    const byDiaryFrom = await supabase!
      .from('reactions')
      .select('*')
      .eq('diary_id', diaryId)
      .eq('from_user_id', userId)
      .limit(1)
      .maybeSingle<RawReactionRow>();

    if (!byDiaryFrom.error) {
      return {
        row: byDiaryFrom.data ?? null,
        useUserIdColumn: false,
        error: null,
      };
    }

    if (!isMissingColumnError(byDiaryFrom.error)) {
      return {
        row: null,
        useUserIdColumn: false,
        error: formatReactionPgError(byDiaryFrom.error),
      };
    }

    const byDiaryUser = await supabase!
      .from('reactions')
      .select('*')
      .eq('diary_id', diaryId)
      .eq('user_id', userId)
      .limit(1)
      .maybeSingle<RawReactionRow>();

    if (byDiaryUser.error) {
      return {
        row: null,
        useUserIdColumn: true,
        error: formatReactionPgError(byDiaryUser.error),
      };
    }

    return {
      row: byDiaryUser.data ?? null,
      useUserIdColumn: true,
      error: null,
    };
  };

  const updateExistingReaction = async (
    targetRow: RawReactionRow,
    actorColumn: 'from_user_id' | 'user_id',
    nextReaction: ReactionKey,
  ): Promise<string | null> => {
    const updatePayloads: Record<string, unknown>[] = [
      {diary_id: diaryId, to_user_id: toUserId, reaction: nextReaction},
      {diary_id: diaryId, reaction: nextReaction},
      {reaction: nextReaction},
      {diary_id: diaryId, reaction_type: nextReaction},
      {reaction_type: nextReaction},
    ];

    let lastErr: PostgrestErrorLike | null = null;
    for (const payload of updatePayloads) {
      const updateQuery = targetRow.id
        ? supabase!.from('reactions').update(payload).eq('id', targetRow.id)
        : supabase!
            .from('reactions')
            .update(payload)
            .eq(actorColumn, userId)
            .eq('to_user_id', toUserId);

      const {error: updErr} = await updateQuery;
      if (!updErr) return null;
      lastErr = updErr;
      if (!isMissingColumnError(updErr)) {
        return formatReactionPgError(updErr);
      }
    }

    return lastErr
      ? formatReactionPgError(lastErr)
      : translateStatic('sync.errUpdateReaction');
  };

  try {
    // 1. Query whether a reaction record already exists for (from_user_id, to_user_id) or (diary_id, from_user_id)
    const found = await findExistingReaction();
    if (found.error) {
      return found.error;
    }

    const existingRow = found.row;
    const actorColumn = found.useUserIdColumn ? 'user_id' : 'from_user_id';

    // 2. Handle deselection (remove existing reaction)
    if (!reaction) {
      if (!existingRow) return null;
      const deleteQuery = existingRow.id
        ? supabase.from('reactions').delete().eq('id', existingRow.id)
        : supabase
            .from('reactions')
            .delete()
            .eq('diary_id', diaryId)
            .eq(actorColumn, userId);

      const {error: delErr} = await deleteQuery;
      return delErr ? formatReactionPgError(delErr) : null;
    }

    // 3. If an existing reaction record was found, update it instead of inserting a duplicate
    if (existingRow) {
      return await updateExistingReaction(existingRow, actorColumn, reaction);
    }

    // 4. Otherwise, upsert using the (from_user_id, to_user_id) unique index first, with clean fallbacks
    const upsertAttempts: {
      payload: Record<string, unknown>;
      onConflict?: string;
    }[] = [
      {
        payload: {
          diary_id: diaryId,
          from_user_id: userId,
          to_user_id: toUserId,
          reaction,
        },
        onConflict: 'from_user_id,to_user_id',
      },
      {
        payload: {
          diary_id: diaryId,
          from_user_id: userId,
          to_user_id: toUserId,
          reaction_type: reaction,
        },
        onConflict: 'from_user_id,to_user_id',
      },
      {
        payload: {
          diary_id: diaryId,
          from_user_id: userId,
          to_user_id: toUserId,
          reaction,
        },
        onConflict: 'diary_id,from_user_id',
      },
      {
        payload: {
          diary_id: diaryId,
          from_user_id: userId,
          reaction,
        },
      },
      {
        payload: {
          diary_id: diaryId,
          user_id: userId,
          to_user_id: toUserId,
          reaction,
        },
      },
      {
        payload: {
          diary_id: diaryId,
          user_id: userId,
          reaction_type: reaction,
        },
      },
    ];

    let lastWriteErr: PostgrestErrorLike | null = null;
    for (const attempt of upsertAttempts) {
      const query = attempt.onConflict
        ? supabase
            .from('reactions')
            .upsert(attempt.payload, {onConflict: attempt.onConflict})
        : supabase.from('reactions').insert(attempt.payload);

      const {error: writeErr} = await query;
      if (!writeErr) return null;

      // If a concurrent insert or unindexed conflict still triggers 23505, re-query and update
      if (isDuplicateKeyError(writeErr)) {
        const refetched = await findExistingReaction();
        if (refetched.row) {
          return await updateExistingReaction(
            refetched.row,
            refetched.useUserIdColumn ? 'user_id' : 'from_user_id',
            reaction,
          );
        }
      }

      lastWriteErr = writeErr;
      if (
        !isMissingColumnError(writeErr) &&
        !isOnConflictSpecError(writeErr)
      ) {
        return formatReactionPgError(writeErr);
      }
    }

    return lastWriteErr
      ? formatReactionPgError(lastWriteErr)
      : translateStatic('sync.errWriteReactionCloud');
  } catch (err) {
    return err instanceof Error
      ? err.message
      : translateStatic('sync.errSyncReaction');
  }
}

export async function syncMessageToSupabase(
  userId: string,
  partnerId: string,
  content: string,
): Promise<string | null> {
  if (!supabase) return null;
  const uuidRegex =
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
  if (!uuidRegex.test(partnerId)) {
    return null;
  }

  try {
    const {error} = await supabase.from('messages').insert({
      sender_id: userId,
      receiver_id: partnerId,
      content: content.trim(),
    });
    return error ? formatPgError(error) : null;
  } catch (err) {
    return err instanceof Error
      ? err.message
      : translateStatic('sync.errSendMessageCloud');
  }
}
