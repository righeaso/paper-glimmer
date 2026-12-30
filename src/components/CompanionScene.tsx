import {useState} from 'react';
import {X} from 'lucide-react';
import {useLanguage} from '../i18n/LanguageContext';
import {
  type CompanionEvent,
  type FoxTamingStage,
  MoodTag,
  ReactionKey,
} from '../types/diary';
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

function getFoxPlacementStyle(
  tamingStage: FoxTamingStage,
  mode: 'desktop' | 'embedded',
): {left: string; bottom: string; width: string} {
  if (mode === 'embedded') {
    switch (tamingStage) {
      case 1:
        return {left: '18.5%', bottom: '25.5%', width: '8.7%'};
      case 2:
        return {left: '23.5%', bottom: '27.5%', width: '9.0%'};
      case 3:
        return {left: '28.5%', bottom: '29.5%', width: '9.3%'};
      default:
        return {left: '13.5%', bottom: '24%', width: '8.5%'};
    }
  }

  switch (tamingStage) {
    case 1:
      return {
        left: 'max(64px, calc(50% - 660px))',
        bottom: '25.5%',
        width: 'clamp(88px, 8.5vw, 160px)',
      };
    case 2:
      return {
        left: 'max(68px, calc(50% - 645px))',
        bottom: '27%',
        width: 'clamp(92px, 8.7vw, 165px)',
      };
    case 3:
      return {
        left: 'max(72px, calc(50% - 630px))',
        bottom: '28.5%',
        width: 'clamp(96px, 8.9vw, 170px)',
      };
    default:
      return {left: 'max(64px, calc(50% - 660px))', bottom: '24%', width: 'clamp(88px, 8.5vw, 160px)'};
  }
}

function getScenePlacements(
  foxTamingStage: FoxTamingStage,
  mode: 'desktop' | 'embedded',
): CompanionPlacement[] {
  return [
    {
      key: 'fox',
      style: getFoxPlacementStyle(foxTamingStage, mode),
      zIndex: 2,
      hasTableShadow: true,
    },
    {
      key: 'rose',
      style: mode === 'desktop' ? {left: 'min(calc(100% - 56px), calc(50% + 645px))', bottom: '65%', width: 'clamp(68px, 7vw, 130px)'} : {left: '88.5%', bottom: '65%', width: '7.0%'},
      zIndex: 2,
      hasTableShadow: false,
    },
    {
      key: 'prince',
      style: mode === 'desktop' ? {left: 'min(calc(100% - 72px), calc(50% + 660px))', bottom: '16.5%', width: 'clamp(96px, 10.2vw, 190px)'} : {left: '90.5%', bottom: '16.5%', width: '10.2%'},
      zIndex: 3,
      hasTableShadow: true,
    },
  ];
}

function resolveEventBubbleText(
  event: CompanionEvent,
  t: ReturnType<typeof useLanguage>['t'],
): string {
  if (event.target === 'prince') {
    const mood = event.mood ?? MoodTag.CALM;
    return t(`companion.dewBubble.prince.${mood}` as const);
  }
  if (event.target === 'rose') {
    const reaction = event.reaction ?? ReactionKey.RESONATE;
    return t(`companion.dewBubble.rose.${reaction}` as const);
  }
  if (event.foxStage !== undefined) {
    return t(`foxTame.stage${event.foxStage}Quote` as const);
  }
  return t('companion.dewBubble.fox.tame');
}

interface CompanionSpriteProps {
  companion: CompanionKey;
  stage: 1 | 2 | 3;
  placement: CompanionPlacement;
  interactive: boolean;
  isSwaying: boolean;
  swayKey?: number;
  bubbleText?: string | null;
  onSelect?: (companion: CompanionKey) => void;
}

const DEWDROP_ANIMATION_CLASS: Record<CompanionKey, string> = {
  prince: 'animate-pg-dewdrop-prince',
  rose: 'animate-pg-dewdrop-rose',
  fox: 'animate-pg-dewdrop-fox',
};

function CompanionSprite({
  companion,
  stage,
  placement,
  interactive,
  isSwaying,
  swayKey,
  bubbleText,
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
      {bubbleText && (
        <div
          key={`bubble-${companion}-${swayKey ?? 0}`}
          role="status"
          aria-live="polite"
          className="hidden min-[1160px]:block animate-pg-bubble-in pointer-events-none absolute bottom-full mb-2.5 right-0 origin-bottom-right w-[204px] rounded-[12px] bg-[#182142]/95 border border-[#D9B36A]/35 px-3 py-2 shadow-[0_6px_18px_rgba(2,6,20,0.12)] text-left z-20"
        >
          <p className="font-serif text-[11px] font-semibold text-[#D9B36A] mb-0.5">
            {name}
          </p>
          <p className="font-serif text-[11.5px] text-[#F4EFE0] leading-relaxed">
            {bubbleText}
          </p>
        </div>
      )}
      {placement.hasTableShadow && (
        <span
          aria-hidden="true"
          className="absolute -bottom-[3%] left-1/2 -translate-x-1/2 w-[74%] h-[10%] rounded-full bg-[#020614]/25 blur-[4px] pointer-events-none"
        />
      )}
      <div
        key={isSwaying ? `sway-${companion}-${swayKey ?? 0}` : `idle-${companion}`}
        className={isSwaying ? 'animate-pg-companion-sway w-full' : 'w-full'}
      >
        <img
          src={src}
          alt={`${name} · ${stageName}`}
          referrerPolicy="no-referrer"
          onError={() => setHiddenOnError(true)}
          draggable={false}
          className="relative w-full h-auto object-contain select-none drop-shadow-[0_6px_12px_rgba(68,54,38,0.24)] opacity-[0.96] transition-transform duration-300 group-hover:scale-[1.04]"
        />
      </div>
    </div>
  );

  const transitionStyle = {
    left: placement.style.left,
    bottom: placement.style.bottom,
    width: placement.style.width,
    zIndex: placement.zIndex,
  };

  if (!interactive || !onSelect) {
    return (
      <div
        style={transitionStyle}
        className="absolute -translate-x-1/2 pointer-events-none transition-[left,bottom,width] duration-700 ease-out"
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
      style={transitionStyle}
      className="group absolute -translate-x-1/2 pointer-events-auto cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D9B36A] rounded-lg transition-[left,bottom,width] duration-700 ease-out"
    >
      {imgEl}
    </button>
  );
}

interface MobileBadgeItemProps {
  companion: CompanionKey;
  stage: 1 | 2 | 3;
  foxTamingStage: FoxTamingStage;
  isSwaying: boolean;
  swayKey?: number;
  onSelect?: (companion: CompanionKey) => void;
}

function MobileCompanionBadgeItem({
  companion,
  stage,
  foxTamingStage,
  isSwaying,
  swayKey,
  onSelect,
}: MobileBadgeItemProps) {
  const {t} = useLanguage();
  const [hiddenOnError, setHiddenOnError] = useState(false);

  if (hiddenOnError) return null;

  const name = t(`companion.${companion}.name` as const);
  const stageLabel = t('companion.stageLabel', {stage});
  const stageName = t(`companion.stage${stage}Name` as const);
  const foxTameLabel =
    companion === 'fox'
      ? t(`foxTame.stage${foxTamingStage}Name` as const)
      : null;
  const subLabel = foxTameLabel ?? stageName;
  const src = `/companions/${companion}-${stage}.png`;

  const motionClass = isSwaying
    ? 'animate-pg-companion-sway'
    : companion === 'fox' && foxTamingStage > 0
      ? 'animate-pg-fox-badge-hop'
      : '';

  const inner = (
    <>
      <div
        key={`${companion}-${swayKey ?? 0}-${foxTamingStage}`}
        className={`w-9 h-9 rounded-[10px] bg-[#1C2547] border border-[#D9B36A]/25 p-0.5 flex items-center justify-center shrink-0 overflow-hidden ${motionClass}`}
      >
        <img
          src={src}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setHiddenOnError(true)}
          draggable={false}
          className="w-full h-full object-contain select-none"
        />
      </div>
      <span className="text-[12px] leading-tight whitespace-nowrap">
        <span className="font-serif font-semibold text-[#D9B36A]">{name}</span>
        <span className="text-[#A9B2D0]"> · {subLabel}</span>
      </span>
    </>
  );

  if (!onSelect) {
    return (
      <div className="min-h-[44px] px-2.5 py-1 rounded-[12px] bg-[#182142] border border-[#D9B36A]/35 inline-flex items-center gap-2 shrink-0">
        {inner}
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => onSelect(companion)}
      title={`${name} · ${stageLabel} · ${subLabel}`}
      aria-label={`${name} · ${stageLabel} · ${subLabel}`}
      className="min-h-[44px] px-2.5 py-1 rounded-[12px] bg-[#182142] border border-[#D9B36A]/35 hover:bg-[#2A3560] active:scale-[0.98] transition-all inline-flex items-center gap-2 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#D9B36A]"
    >
      {inner}
    </button>
  );
}

interface CompanionSceneProps {
  stats: CompanionProgressStats;
  variant: 'desktop-backdrop' | 'mobile-embedded' | 'mobile-top-strip';
  foxTamingStage?: FoxTamingStage;
  activeEvent?: CompanionEvent | null;
  onDismissEvent?: () => void;
  onSelectCompanion?: (companion: CompanionKey) => void;
}

export function CompanionScene({
  stats,
  variant,
  foxTamingStage = 0,
  activeEvent = null,
  onDismissEvent,
  onSelectCompanion,
}: CompanionSceneProps) {
  const {t} = useLanguage();
  const unlocked = getUnlockedCompanions(stats);
  const unlockedSet = new Set<CompanionKey>(unlocked);
  const stage = getCompanionStage(stats.isLoggedIn ? stats.diaryCount : 0);

  if (variant === 'mobile-top-strip') {
    const placements = getScenePlacements(foxTamingStage, 'desktop');
    const visiblePlacements = placements.filter((p) => unlockedSet.has(p.key));
    const hasEvent = Boolean(activeEvent);

    if (visiblePlacements.length === 0 && !hasEvent) {
      return null;
    }

    const eventTargetName = activeEvent
      ? t(`companion.${activeEvent.target}.name` as const)
      : '';
    const eventBubbleText = activeEvent
      ? resolveEventBubbleText(activeEvent, t)
      : '';
    const eventImgSrc = activeEvent
      ? `/companions/${activeEvent.target}-${unlockedSet.has(activeEvent.target) ? stage : 1}.png`
      : '';

    return (
      <>
        {visiblePlacements.length > 0 && (
          <div
            role="region"
            aria-label={t('companion.mobileStripAria')}
            className="md:hidden px-4 pt-3 pb-1 flex flex-wrap items-center gap-2"
          >
            {visiblePlacements.map((p) => (
              <MobileCompanionBadgeItem
                key={`strip-${p.key}-${stage}`}
                companion={p.key}
                stage={stage}
                foxTamingStage={foxTamingStage}
                isSwaying={activeEvent?.target === p.key}
                swayKey={activeEvent?.id}
                onSelect={onSelectCompanion}
              />
            ))}
          </div>
        )}

        {activeEvent && (
          <div className="min-[1160px]:hidden px-4 pt-3 pb-0.5">
            <div
              key={`mobile-whisper-${activeEvent.id}`}
              role="status"
              aria-live="polite"
              className="relative animate-pg-bubble-in rounded-[12px] bg-[#182142] border border-[#D9B36A]/35 px-3 py-2.5 shadow-[0_2px_10px_rgba(2,6,20,0.05)] flex items-start gap-2.5"
            >
              {/* Golden Glimmer Dewdrop arcing into the companion portrait */}
              <span
                aria-hidden="true"
                className="animate-pg-dewdrop-mobile pointer-events-none absolute left-6 top-3 w-3 h-3 rounded-full bg-gradient-to-br from-[#FFF6C8] via-[#F2C65A] to-[#C88A2B] shadow-[0_0_12px_rgba(242,198,90,0.9)] z-10"
              />
              <div className="w-9 h-9 rounded-[10px] bg-[#1C2547] border border-[#D9B36A]/25 p-0.5 flex items-center justify-center shrink-0 overflow-hidden animate-pg-companion-sway">
                <img
                  src={eventImgSrc}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="w-full h-full object-contain select-none"
                />
              </div>
              <div className="min-w-0 flex-1 space-y-0.5">
                <p className="font-serif text-[11px] font-semibold text-[#D9B36A]">
                  {eventTargetName}
                </p>
                <p className="font-serif text-[12px] text-[#F4EFE0] leading-relaxed">
                  {eventBubbleText}
                </p>
              </div>
              {onDismissEvent && (
                <button
                  type="button"
                  onClick={onDismissEvent}
                  aria-label={t('companion.dewBubble.dismissAria')}
                  className="min-w-[28px] min-h-[28px] -mr-1 -mt-0.5 flex items-center justify-center rounded-md text-[#A9B2D0] hover:text-[#F4EFE0] hover:bg-[#D9B36A]/10 shrink-0 cursor-pointer transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        )}
      </>
    );
  }

  if (variant === 'mobile-embedded') {
    const embeddedPlacements = getScenePlacements(foxTamingStage, 'embedded');
    const visiblePlacements = embeddedPlacements.filter((p) =>
      unlockedSet.has(p.key),
    );
    return (
      <div className="md:hidden relative w-full aspect-[1376/768] rounded-[12px] overflow-hidden border border-[#D9B36A]/25 bg-[#182142] shadow-inner">
        <img
          src="/desktop-bg.png"
          alt=""
          draggable={false}
          className="w-full h-full object-cover object-center mix-blend-multiply select-none pointer-events-none"
        />
        <div aria-hidden="true" className="absolute top-[8%] right-[10%] w-7 h-7 rounded-full shadow-[7px_3px_0_0_#F2D492] rotate-[-24deg] pointer-events-none" />
        {visiblePlacements.map((p) => (
          <CompanionSprite
            key={`${p.key}-${stage}`}
            companion={p.key}
            stage={stage}
            placement={p}
            interactive={Boolean(onSelectCompanion)}
            isSwaying={activeEvent?.target === p.key}
            swayKey={activeEvent?.id}
            onSelect={onSelectCompanion}
          />
        ))}
      </div>
    );
  }

  const desktopPlacements = getScenePlacements(foxTamingStage, 'desktop');
  const visiblePlacements = desktopPlacements.filter((p) =>
    unlockedSet.has(p.key),
  );
  const eventPlacement = activeEvent
    ? desktopPlacements.find((p) => p.key === activeEvent.target)
    : null;
  const isEventTargetUnlocked = activeEvent
    ? unlockedSet.has(activeEvent.target)
    : false;
  const desktopBubbleText = activeEvent
    ? resolveEventBubbleText(activeEvent, t)
    : null;

  return (
    <div
      aria-hidden={visiblePlacements.length === 0 && !activeEvent}
      className="hidden md:block fixed inset-0 z-0 overflow-hidden pointer-events-none bg-[#182142]"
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
            isSwaying={activeEvent?.target === p.key}
            swayKey={activeEvent?.id}
            bubbleText={
              activeEvent?.target === p.key ? desktopBubbleText : null
            }
            onSelect={onSelectCompanion}
          />
        ))}

        {/* Golden Glimmer Dewdrop flying toward target companion on desktop */}
        {activeEvent && eventPlacement && (
          <div
            key={`dewdrop-${activeEvent.id}`}
            style={{
              left: eventPlacement.style.left,
              bottom: eventPlacement.style.bottom,
            }}
            className="absolute -translate-x-1/2 pointer-events-none z-20"
          >
            <span
              aria-hidden="true"
              className={`block w-4 h-4 rounded-full bg-gradient-to-br from-[#FFF6C8] via-[#F2C65A] to-[#C88A2B] shadow-[0_0_18px_rgba(242,198,90,0.92)] ring-2 ring-[#FFF8DC]/70 ${DEWDROP_ANIMATION_CLASS[activeEvent.target]}`}
            />
          </div>
        )}

        {/* Distant whisper bubble on desktop if target companion is not yet unlocked */}
        {activeEvent &&
          eventPlacement &&
          !isEventTargetUnlocked &&
          desktopBubbleText && (
            <div
              key={`locked-bubble-${activeEvent.id}`}
              style={{
                left: eventPlacement.style.left,
                bottom: eventPlacement.style.bottom,
              }}
              role="status"
              aria-live="polite"
              className="hidden min-[1160px]:block absolute -translate-x-1/2 pointer-events-none z-20"
            >
              <div
                className={`animate-pg-bubble-in w-[212px] rounded-[12px] bg-[#182142]/95 border border-[#D9B36A]/35 px-3 py-2.5 shadow-[0_6px_18px_rgba(2,6,20,0.12)] flex items-start gap-2 ${
                  activeEvent.target === 'fox' ? '-translate-x-6' : ''
                }`}
              >
                <div className="w-8 h-8 rounded-[8px] bg-[#1C2547] border border-[#D9B36A]/25 p-0.5 shrink-0 overflow-hidden animate-pg-companion-sway">
                  <img
                    src={`/companions/${activeEvent.target}-1.png`}
                    alt=""
                    aria-hidden="true"
                    referrerPolicy="no-referrer"
                    draggable={false}
                    className="w-full h-full object-contain select-none"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-serif text-[11px] font-semibold text-[#D9B36A] mb-0.5">
                    {t(`companion.${activeEvent.target}.name` as const)}
                  </p>
                  <p className="font-serif text-[11.5px] text-[#F4EFE0] leading-relaxed">
                    {desktopBubbleText}
                  </p>
                </div>
              </div>
            </div>
          )}
      </div>
    </div>
  );
}
