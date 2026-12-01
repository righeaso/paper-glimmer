import {useState} from 'react';
import {useLanguage} from '../i18n/LanguageContext';
import {
  type CompanionKey,
  type CompanionProgressStats,
  getCompanionStage,
  getUnlockedCompanions,
} from '../utils/companionProgress';

interface CompanionPlacement {
  key: CompanionKey;
  style: {
    left: string;
    top: string;
    width: string;
  };
  zIndex: number;
}

/**
 * Coordinates relative to the 1376x768 desktop-bg.jpg watercolor illustration:
 * - fox: left wooden table corner
 * - prince: bottom-right of the vase on the wooden table
 * - rose: upper-right beside the window
 */
const SCENE_PLACEMENTS: readonly CompanionPlacement[] = [
  {
    key: 'fox',
    style: {left: '16.5%', top: '57%', width: '10.5%'},
    zIndex: 2,
  },
  {
    key: 'rose',
    style: {left: '86%', top: '12%', width: '8.2%'},
    zIndex: 2,
  },
  {
    key: 'prince',
    style: {left: '85.5%', top: '59%', width: '10.2%'},
    zIndex: 3,
  },
];

interface CompanionSpriteProps {
  companion: CompanionKey;
  stage: 1 | 2 | 3;
  placement: CompanionPlacement;
  interactive: boolean;
  onSelect?: (companion: CompanionKey) => void;
}

function CompanionSprite({
  companion,
  stage,
  placement,
  interactive,
  onSelect,
}: CompanionSpriteProps) {
  const {t} = useLanguage();
  const [hiddenOnError, setHiddenOnError] = useState(false);

  if (hiddenOnError) return null;

  const name = t(`companion.${companion}.name` as const);
  const stageName = t(`companion.stage${stage}Name` as const);
  const src = `/companions/${companion}-${stage}.png`;

  const imgEl = (
    <img
      src={src}
      alt={`${name} · ${stageName}`}
      onError={() => setHiddenOnError(true)}
      draggable={false}
      className="w-full h-auto object-contain select-none drop-shadow-[0_8px_14px_rgba(68,54,38,0.28)] opacity-[0.96] transition-transform duration-300 group-hover:scale-[1.04]"
    />
  );

  if (!interactive || !onSelect) {
    return (
      <div
        style={{
          left: placement.style.left,
          top: placement.style.top,
          width: placement.style.width,
          zIndex: placement.zIndex,
        }}
        className="absolute -translate-x-1/2 pointer-events-none"
      >
        {imgEl}
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onSelect(companion)}
      title={`${name} · ${stageName}`}
      aria-label={`${name} · ${stageName}`}
      style={{
        left: placement.style.left,
        top: placement.style.top,
        width: placement.style.width,
        zIndex: placement.zIndex,
      }}
      className="group absolute -translate-x-1/2 pointer-events-auto cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4A5D4E] rounded-lg"
    >
      {imgEl}
    </button>
  );
}

interface CompanionSceneProps {
  stats: CompanionProgressStats;
  variant: 'desktop-backdrop' | 'mobile-embedded';
  onSelectCompanion?: (companion: CompanionKey) => void;
}

export function CompanionScene({
  stats,
  variant,
  onSelectCompanion,
}: CompanionSceneProps) {
  const unlocked = getUnlockedCompanions(stats);
  const unlockedSet = new Set<CompanionKey>(unlocked);
  const stage = getCompanionStage(stats.diaryCount);

  if (variant === 'mobile-embedded') {
    return (
      <div className="sm:hidden relative w-full aspect-[1376/768] rounded-[12px] overflow-hidden border border-[#4A5D4E]/25 bg-[#E9E2D4] shadow-inner">
        <img
          src="/desktop-bg.jpg"
          alt=""
          draggable={false}
          className="w-full h-full object-cover select-none pointer-events-none"
        />
        {SCENE_PLACEMENTS.filter((p) => unlockedSet.has(p.key)).map((p) => (
          <CompanionSprite
            key={`${p.key}-${stage}`}
            companion={p.key}
            stage={stage}
            placement={p}
            interactive={Boolean(onSelectCompanion)}
            onSelect={onSelectCompanion}
          />
        ))}
      </div>
    );
  }

  return (
    <div
      aria-hidden={unlocked.length === 0}
      className="hidden sm:flex fixed inset-0 z-0 overflow-hidden pointer-events-none items-center justify-center bg-[#E9E2D4]"
    >
      <div
        className="relative shrink-0"
        style={{
          width: 'max(100vw, calc(100vh * 1376 / 768))',
          height: 'max(100vh, calc(100vw * 768 / 1376))',
        }}
      >
        <img
          src="/desktop-bg.jpg"
          alt=""
          draggable={false}
          className="w-full h-full object-cover select-none pointer-events-none"
        />
        {SCENE_PLACEMENTS.filter((p) => unlockedSet.has(p.key)).map((p) => (
          <CompanionSprite
            key={`${p.key}-${stage}`}
            companion={p.key}
            stage={stage}
            placement={p}
            interactive={Boolean(onSelectCompanion)}
            onSelect={onSelectCompanion}
          />
        ))}
      </div>
    </div>
  );
}
