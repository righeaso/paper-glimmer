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
    bottom: string;
    width: string;
  };
  zIndex: number;
  hasTableShadow?: boolean;
}

/**
 * Coordinates relative to the 1376x768 desktop-bg.jpg watercolor illustration.
 * Using `bottom` anchors every character's base/paws cleanly onto its surface
 * across all 3 growth stages so taller/shorter sprites never float.
 * - fox: grounded on the left wooden desk corner (desktop & mobile)
 * - prince: bottom-right of the terracotta vase on the wooden table
 * - rose: upper-right beside the window, clear of the central 480px card
 */
const SCENE_PLACEMENTS: readonly CompanionPlacement[] = [
  {
    key: 'fox',
    style: {left: '13.5%', bottom: '24%', width: '8.5%'},
    zIndex: 2,
    hasTableShadow: true,
  },
  {
    key: 'rose',
    style: {left: '88.5%', bottom: '65%', width: '7.0%'},
    zIndex: 2,
    hasTableShadow: false,
  },
  {
    key: 'prince',
    style: {left: '85.5%', bottom: '16.5%', width: '10.2%'},
    zIndex: 3,
    hasTableShadow: true,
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
    <div className="relative flex flex-col items-center">
      {placement.hasTableShadow && (
        <span
          aria-hidden="true"
          className="absolute -bottom-[3%] left-1/2 -translate-x-1/2 w-[74%] h-[10%] rounded-full bg-[#4A3826]/25 blur-[4px] pointer-events-none"
        />
      )}
      <img
        src={src}
        alt={`${name} · ${stageName}`}
        onError={() => setHiddenOnError(true)}
        draggable={false}
        className="relative w-full h-auto object-contain select-none drop-shadow-[0_6px_12px_rgba(68,54,38,0.24)] opacity-[0.96] transition-transform duration-300 group-hover:scale-[1.04]"
      />
    </div>
  );

  if (!interactive || !onSelect) {
    return (
      <div
        style={{
          left: placement.style.left,
          bottom: placement.style.bottom,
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
        bottom: placement.style.bottom,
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
  const stage = getCompanionStage(stats.isLoggedIn ? stats.diaryCount : 0);
  const visiblePlacements = SCENE_PLACEMENTS.filter((p) =>
    unlockedSet.has(p.key),
  );

  if (variant === 'mobile-embedded') {
    return (
      <div className="sm:hidden relative w-full aspect-[1376/768] rounded-[12px] overflow-hidden border border-[#4A5D4E]/25 bg-[#E9E2D4] shadow-inner">
        <img
          src="/desktop-bg.jpg"
          alt=""
          draggable={false}
          className="w-full h-full object-cover select-none pointer-events-none"
        />
        {visiblePlacements.map((p) => (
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
      aria-hidden={visiblePlacements.length === 0}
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
        {visiblePlacements.map((p) => (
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
