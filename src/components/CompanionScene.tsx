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
 * Coordinates relative to the viewport / mobile preview backdrop using /desktop-bg.png
 * (B612 planet & rose centered with warm yellow stars surrounding all sides).
 * Using `bottom` anchors every character cleanly across all 3 growth stages:
 * - fox: bottom-left area (clear of the central 480px card)
 * - prince: bottom-right area
 * - rose: upper-right area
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
    style: {left: '90.5%', bottom: '16.5%', width: '10.2%'},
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
        referrerPolicy="no-referrer"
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

interface MobileBadgeItemProps {
  companion: CompanionKey;
  stage: 1 | 2 | 3;
  onSelect?: (companion: CompanionKey) => void;
}

function MobileCompanionBadgeItem({
  companion,
  stage,
  onSelect,
}: MobileBadgeItemProps) {
  const {t} = useLanguage();
  const [hiddenOnError, setHiddenOnError] = useState(false);

  if (hiddenOnError) return null;

  const name = t(`companion.${companion}.name` as const);
  const stageLabel = t('companion.stageLabel', {stage});
  const stageName = t(`companion.stage${stage}Name` as const);
  const src = `/companions/${companion}-${stage}.png`;

  const inner = (
    <div className="flex items-center gap-2 min-w-0">
      <img
        src={src}
        alt=""
        aria-hidden="true"
        referrerPolicy="no-referrer"
        onError={() => setHiddenOnError(true)}
        draggable={false}
        className="w-10 h-10 object-contain shrink-0 select-none drop-shadow-[0_2px_4px_rgba(68,54,38,0.18)]"
      />
      <div className="min-w-0 text-left leading-tight">
        <div className="font-serif text-[12px] font-semibold text-[#4A5D4E] whitespace-nowrap truncate">
          {name}
        </div>
        <div className="text-[10px] text-[#7A756E] whitespace-nowrap truncate">
          {stageLabel} · {stageName}
        </div>
      </div>
    </div>
  );

  if (!onSelect) {
    return (
      <div className="min-h-[44px] px-2 py-1 flex items-center min-w-0">
        {inner}
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onSelect(companion)}
      title={`${name} · ${stageLabel} · ${stageName}`}
      aria-label={`${name} · ${stageLabel} · ${stageName}`}
      className="min-h-[44px] px-2 py-1 rounded-[8px] hover:bg-[#FFFDF9]/75 active:scale-[0.98] transition-all flex items-center min-w-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#4A5D4E]"
    >
      {inner}
    </button>
  );
}

interface CompanionSceneProps {
  stats: CompanionProgressStats;
  variant: 'desktop-backdrop' | 'mobile-embedded' | 'mobile-top-strip';
  onSelectCompanion?: (companion: CompanionKey) => void;
}

export function CompanionScene({
  stats,
  variant,
  onSelectCompanion,
}: CompanionSceneProps) {
  const {t} = useLanguage();
  const unlocked = getUnlockedCompanions(stats);
  const unlockedSet = new Set<CompanionKey>(unlocked);
  const stage = getCompanionStage(stats.isLoggedIn ? stats.diaryCount : 0);
  const visiblePlacements = SCENE_PLACEMENTS.filter((p) =>
    unlockedSet.has(p.key),
  );

  if (variant === 'mobile-top-strip') {
    if (visiblePlacements.length === 0) {
      return null;
    }

    return (
      <div className="md:hidden px-4 pt-3 pb-0.5">
        <div
          role="region"
          aria-label={t('companion.mobileStripAria')}
          className="bg-[#EFECE2] border border-[#4A5D4E]/35 rounded-[12px] px-2.5 py-1 shadow-[0_2px_10px_rgba(44,42,41,0.03)] flex items-center justify-around gap-1.5 overflow-x-auto no-scrollbar"
        >
          {visiblePlacements.map((p) => (
            <MobileCompanionBadgeItem
              key={`strip-${p.key}-${stage}`}
              companion={p.key}
              stage={stage}
              onSelect={onSelectCompanion}
            />
          ))}
        </div>
      </div>
    );
  }

  if (variant === 'mobile-embedded') {
    return (
      <div className="md:hidden relative w-full aspect-[1376/768] rounded-[12px] overflow-hidden border border-[#4A5D4E]/25 bg-[#EFECE2] shadow-inner">
        <img
          src="/desktop-bg.png"
          alt=""
          draggable={false}
          className="w-full h-full object-cover object-center mix-blend-multiply select-none pointer-events-none"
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
      className="hidden md:block fixed inset-0 z-0 overflow-hidden pointer-events-none bg-[#EFECE2]"
    >
      <div className="relative w-full h-full">
        <img
          src="/desktop-bg.png"
          alt=""
          draggable={false}
          className="w-full h-full object-cover object-center mix-blend-multiply select-none pointer-events-none"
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
