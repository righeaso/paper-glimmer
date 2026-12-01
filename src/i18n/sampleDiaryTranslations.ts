import type {DiaryEntry} from '../types/diary';
import type {Language} from './translations';

interface SampleDiaryTranslation {
  id: string;
  authorId: string;
  authorName: Record<Language, string>;
  title: Record<Language, string>;
  content: Record<Language, string>;
}

const SAMPLE_AUTHORS: Record<
  string,
  {zhName: string; labels: Record<Language, string>}
> = {
  '4f88d3fd-1b07-4567-8a04-515c7dc173c2': {
    zhName: '風之聲',
    labels: {
      'zh-TW': '風之聲',
      en: 'Voice of Wind',
      ja: '風の声',
    },
  },
  'c8769748-b25d-42f7-8e9b-c8d4fa061dc4': {
    zhName: '小雨滴',
    labels: {
      'zh-TW': '小雨滴',
      en: 'Little Raindrop',
      ja: '小さなしずく',
    },
  },
};

const SAMPLE_DIARY_TRANSLATIONS: SampleDiaryTranslation[] = [
  {
    id: '0738e515-e3ba-419b-8046-f608c419cfc8',
    authorId: '4f88d3fd-1b07-4567-8a04-515c7dc173c2',
    authorName: {
      'zh-TW': '風之聲',
      en: 'Voice of Wind',
      ja: '風の声',
    },
    title: {
      'zh-TW': '總覺得自己走得比別人慢',
      en: 'Always Feeling Like I’m Walking Slower Than Everyone Else',
      ja: 'みんなより歩くのが遅い気がして',
    },
    content: {
      'zh-TW':
        '晚上滑到以前同學的動態，有人升職、有人買房、也有人正在國外旅行。回頭看看自己還在原地的樣子，心裡難免還是會有點慌。我知道每個人都有自己的時區，道理我都懂，但半夜一個人的時候，還是會忍不住懷疑自己是不是不夠努力。',
      en: 'Scrolling through old classmates’ updates tonight—some got promoted, some bought a home, and others are traveling abroad. Looking back at myself still standing in the same place, I can’t help feeling a quiet panic. I know everyone has their own time zone, and I understand it in theory, yet alone late at night, I still catch myself wondering if I simply haven’t tried hard enough.',
      ja: '夜、昔の同級生の近況を見ていると、昇進した人、家を買った人、海外を旅している人もいる。まだ同じ場所に立ち止まっている自分を見返すと、どうしても少し焦ってしまう。人にはそれぞれのタイムゾーンがあることは頭ではわかっているのに、深夜ひとりになると「自分の努力が足りないのかな」と疑ってしまう。',
    },
  },
  {
    id: '2827f1c3-85a4-4972-bccd-ef97e8b4cf39',
    authorId: 'c8769748-b25d-42f7-8e9b-c8d4fa061dc4',
    authorName: {
      'zh-TW': '小雨滴',
      en: 'Little Raindrop',
      ja: '小さなしずく',
    },
    title: {
      'zh-TW': '終於把卡關很久的事弄懂了',
      en: 'Finally Figured Out Something I’d Been Stuck On for Ages',
      ja: 'ずっと行き詰まっていたことがやっと解けた',
    },
    content: {
      'zh-TW':
        '這幾天一直在跟一個新工具死磕，查了一堆資料還是搞不定，差點想直接放棄。剛剛睡前抱著「再試最後一次」的心情重頭檢查，居然真的讓我跑通了！雖然對別人來說可能只是小事，但靠自己一步步摸索出來的感覺真的很踏實。',
      en: 'I’ve been wrestling with a new tool for days—looked up piles of references and still couldn’t get it working, almost gave up altogether. Just before bed, I checked everything from scratch thinking “one last try,” and it actually worked! It might seem small to anyone else, but figuring it out step by step on my own feels deeply grounding.',
      ja: 'ここ数日ずっと新しいツールと格闘していて、どれだけ資料を調べてもうまくいかず、もう諦めそうになっていた。さっき寝る前に「最後にもう一度だけ」と思って最初から見直したら、本当にうまく動いた！ほかの人にとっては小さなことかもしれないけれど、自分でひとつずつ手探りで辿り着けた感覚はとても心強い。',
    },
  },
  {
    id: '58b94065-e533-4037-a5e0-3158d3fa46eb',
    authorId: '4f88d3fd-1b07-4567-8a04-515c7dc173c2',
    authorName: {
      'zh-TW': '風之聲',
      en: 'Voice of Wind',
      ja: '風の声',
    },
    title: {
      'zh-TW': '跟自己說加油',
      en: 'Telling Myself to Keep Going',
      ja: '自分に「よく頑張ったね」と言う夜',
    },
    content: {
      'zh-TW': '走了那麽多路也累了，加油',
      en: 'I’ve walked such a long way and I’m tired now—keep going.',
      ja: 'こんなにも長い道のりを歩いてきて、少し疲れたね。これからも少しずつ、がんばろう。',
    },
  },
  {
    id: '2867bc2a-91fa-4d1d-bcbc-c6e4d224bf59',
    authorId: 'c8769748-b25d-42f7-8e9b-c8d4fa061dc4',
    authorName: {
      'zh-TW': '小雨滴',
      en: 'Little Raindrop',
      ja: '小さなしずく',
    },
    title: {
      'zh-TW': '我很想妳',
      en: 'I Miss You So Much',
      ja: 'あなたにとても会いたい',
    },
    content: {
      'zh-TW': '我真的很想很想妳',
      en: 'I really, truly miss you.',
      ja: '本当に、本当にあなたに会いたくてたまらない。',
    },
  },
];

const ANONYMOUS_AUTHOR_LABELS: Record<Language, string> = {
  'zh-TW': '匿名筆友',
  en: 'Anonymous Penpal',
  ja: '匿名のペンフレンド',
};

function findSampleDiaryMatch(diary: DiaryEntry): SampleDiaryTranslation | undefined {
  const normalizedTitle = diary.title.trim();
  const normalizedContent = diary.content.trim();

  const byId = SAMPLE_DIARY_TRANSLATIONS.find(
    (entry) =>
      entry.id === diary.id &&
      entry.title['zh-TW'].trim() === normalizedTitle,
  );
  if (byId) return byId;

  return SAMPLE_DIARY_TRANSLATIONS.find(
    (entry) =>
      entry.title['zh-TW'].trim() === normalizedTitle &&
      entry.content['zh-TW'].trim() === normalizedContent,
  );
}

export function resolveLocalizedAuthorName(
  authorId: string,
  authorName: string,
  lang: Language,
): string {
  const trimmedName = authorName.trim();
  if (trimmedName === '匿名筆友') {
    return ANONYMOUS_AUTHOR_LABELS[lang];
  }
  const sampleAuthor = SAMPLE_AUTHORS[authorId];
  if (sampleAuthor && trimmedName === sampleAuthor.zhName) {
    return sampleAuthor.labels[lang];
  }
  return authorName;
}

export function resolveSampleDiaryFields(
  diary: DiaryEntry,
  lang: Language,
): {authorName?: string; title?: string; content?: string} | null {
  const match = findSampleDiaryMatch(diary);
  if (!match) {
    const localizedAuthor = resolveLocalizedAuthorName(
      diary.authorId,
      diary.authorName,
      lang,
    );
    return localizedAuthor !== diary.authorName
      ? {authorName: localizedAuthor}
      : null;
  }

  const trimmedAuthor = diary.authorName.trim();
  const shouldLocalizeAuthor =
    trimmedAuthor === match.authorName['zh-TW'] ||
    trimmedAuthor === '匿名筆友';

  return {
    authorName: shouldLocalizeAuthor ? match.authorName[lang] : diary.authorName,
    title: match.title[lang],
    content: match.content[lang],
  };
}
