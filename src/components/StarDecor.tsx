import {useId, type CSSProperties} from 'react';

/**
 * 星空裝飾：小星星（四角星芒）與小星球。
 * 純裝飾元素，一律 aria-hidden + pointer-events-none，
 * 只出現在背景層、版面邊緣與區塊分隔，不進日記卡片、不擋操作。
 */

interface DecorProps {
  className?: string;
  style?: CSSProperties;
}

/** 四角星芒小星星（✦），顏色由 className 的 text-* 控制，預設金色 */
export function SparkleStar({className = '', style}: DecorProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      style={style}
      className={`pointer-events-none shrink-0 text-[#D9B36A] ${className}`}
    >
      <path
        fill="currentColor"
        d="M12 1c.9 6.2 2.6 9.2 11 11-8.4 1.8-10.1 4.8-11 11-.9-6.2-2.6-9.2-11-11C9.4 10.2 11.1 7.2 12 1Z"
      />
    </svg>
  );
}

/** 區塊分隔：細線 — 小星星 — 細線 */
export function StarDivider({className = ''}: {className?: string}) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none flex items-center gap-3 ${className}`}
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#33406E] to-[#33406E]" />
      <SparkleStar className="pg-sparkle h-2.5 w-2.5 opacity-70" />
      <SparkleStar className="pg-sparkle h-4 w-4" style={{animationDelay: '0.9s'}} />
      <SparkleStar className="pg-sparkle h-2.5 w-2.5 opacity-70" style={{animationDelay: '1.8s'}} />
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#33406E] to-[#33406E]" />
    </div>
  );
}

/** 土星感小星球：漸層球體＋金色光環 */
export function RingedPlanet({className = '', style}: DecorProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const bodyId = `pg-ringed-body-${uid}`;
  const clipId = `pg-ringed-clip-${uid}`;
  return (
    <svg
      viewBox="0 0 160 110"
      aria-hidden="true"
      focusable="false"
      style={style}
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <radialGradient id={bodyId} cx="35%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#C9D4F2" />
          <stop offset="45%" stopColor="#93A7DE" />
          <stop offset="100%" stopColor="#3D4E8A" />
        </radialGradient>
        <clipPath id={clipId}>
          <circle cx="80" cy="55" r="34" />
        </clipPath>
      </defs>
      {/* 光環後半（在球體後面） */}
      <ellipse
        cx="80"
        cy="55"
        rx="72"
        ry="20"
        fill="none"
        stroke="#D9B36A"
        strokeWidth="5"
        opacity="0.55"
        transform="rotate(-16 80 55)"
      />
      <ellipse
        cx="80"
        cy="55"
        rx="60"
        ry="16"
        fill="none"
        stroke="#F4EFE0"
        strokeWidth="2"
        opacity="0.35"
        transform="rotate(-16 80 55)"
      />
      {/* 球體 */}
      <circle cx="80" cy="55" r="34" fill={`url(#${bodyId})`} />
      <g clipPath={`url(#${clipId})`} opacity="0.35">
        <ellipse cx="80" cy="44" rx="38" ry="7" fill="#F4EFE0" opacity="0.5" />
        <ellipse cx="80" cy="58" rx="38" ry="6" fill="#2A3560" opacity="0.55" />
        <ellipse cx="80" cy="70" rx="38" ry="7" fill="#D9B36A" opacity="0.4" />
      </g>
      {/* 光環前半（蓋在球體下緣前面） */}
      <path
        d="M 10.7 74.9 A 72 20 -16 0 0 149.3 35.1"
        fill="none"
        stroke="#D9B36A"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M 22.3 71.5 A 60 16 -16 0 0 137.7 38.5"
        fill="none"
        stroke="#F4EFE0"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.5"
      />
    </svg>
  );
}

/** 帶隕石坑的小月亮星球 */
export function CraterPlanet({className = '', style}: DecorProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const bodyId = `pg-crater-body-${uid}`;
  const clipId = `pg-crater-clip-${uid}`;
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
      style={style}
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <radialGradient id={bodyId} cx="35%" cy="30%" r="85%">
          <stop offset="0%" stopColor="#F7F1DC" />
          <stop offset="55%" stopColor="#D8D2B8" />
          <stop offset="100%" stopColor="#8E8A72" />
        </radialGradient>
        <clipPath id={clipId}>
          <circle cx="50" cy="50" r="42" />
        </clipPath>
      </defs>
      <circle cx="50" cy="50" r="42" fill={`url(#${bodyId})`} />
      <g clipPath={`url(#${clipId})`}>
        <circle cx="36" cy="40" r="8" fill="#B4AE94" opacity="0.65" />
        <circle cx="36" cy="40" r="5.5" fill="#9B967E" opacity="0.6" />
        <circle cx="60" cy="58" r="10" fill="#B4AE94" opacity="0.55" />
        <circle cx="60" cy="58" r="7" fill="#9B967E" opacity="0.5" />
        <circle cx="52" cy="30" r="4.5" fill="#B4AE94" opacity="0.6" />
        <circle cx="30" cy="64" r="5" fill="#B4AE94" opacity="0.5" />
        <circle cx="70" cy="38" r="3.5" fill="#B4AE94" opacity="0.55" />
        {/* 右下暗面，讓球體有立體感 */}
        <ellipse cx="82" cy="78" rx="42" ry="40" fill="#101935" opacity="0.28" />
      </g>
    </svg>
  );
}

/** 單色小星球（暖橘 / 長春花藍），帶一點高光 */
export function SmallPlanet({
  tone = 'ember',
  className = '',
  style,
}: DecorProps & {tone?: 'ember' | 'periwinkle' | 'gold'}) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, '');
  const bodyId = `pg-small-body-${uid}`;
  const stops = {
    ember: ['#F2B894', '#E08A6D', '#8A4A38'],
    periwinkle: ['#C9D4F2', '#93A7DE', '#3D4E8A'],
    gold: ['#F2DCA8', '#D9B36A', '#8A6A30'],
  }[tone];
  return (
    <svg
      viewBox="0 0 100 100"
      aria-hidden="true"
      focusable="false"
      style={style}
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <radialGradient id={bodyId} cx="35%" cy="30%" r="85%">
          <stop offset="0%" stopColor={stops[0]} />
          <stop offset="55%" stopColor={stops[1]} />
          <stop offset="100%" stopColor={stops[2]} />
        </radialGradient>
      </defs>
      <circle cx="50" cy="50" r="42" fill={`url(#${bodyId})`} />
      <ellipse cx="36" cy="34" rx="14" ry="9" fill="#FFFFFF" opacity="0.35" transform="rotate(-24 36 34)" />
    </svg>
  );
}

/**
 * 背景小星球層：固定在視窗兩側與角落，緩慢漂浮。
 * 桌面版錨定在 1120px 版面殼外側的留白；手機版縮小、貼邊、部分隱藏。
 */
export function BackgroundPlanets() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* 左上：光環星球 */}
      <RingedPlanet
        className="pg-float absolute opacity-80"
        style={{
          left: 'max(-24px, calc(50% - 730px))',
          top: '12%',
          width: 'clamp(72px, 9vw, 132px)',
          animationDuration: '9s',
        }}
      />
      {/* 右側中段：隕石坑月亮星球 */}
      <CraterPlanet
        className="pg-float absolute opacity-75"
        style={{
          right: 'max(-18px, calc(50% - 705px))',
          top: '44%',
          width: 'clamp(52px, 6.5vw, 96px)',
          animationDuration: '11s',
          animationDelay: '1.6s',
        }}
      />
      {/* 右上小角：長春花藍小星球 */}
      <SmallPlanet
        tone="periwinkle"
        className="pg-float absolute opacity-70"
        style={{
          right: 'max(14px, calc(50% - 660px))',
          top: '7%',
          width: 'clamp(30px, 3.5vw, 50px)',
          animationDuration: '8s',
          animationDelay: '0.8s',
        }}
      />
      {/* 左下：暖橘小星球（手機隱藏，避免擠底部導覽） */}
      <SmallPlanet
        tone="ember"
        className="pg-float absolute hidden opacity-70 sm:block"
        style={{
          left: 'max(10px, calc(50% - 665px))',
          bottom: '14%',
          width: 'clamp(38px, 4.5vw, 64px)',
          animationDuration: '10s',
          animationDelay: '2.4s',
        }}
      />
      {/* 右下：金色小星球（只在寬桌面出現） */}
      <SmallPlanet
        tone="gold"
        className="pg-float absolute hidden opacity-60 lg:block"
        style={{
          right: 'max(24px, calc(50% - 770px))',
          bottom: '26%',
          width: 'clamp(34px, 4vw, 56px)',
          animationDuration: '12s',
          animationDelay: '3.2s',
        }}
      />
      {/* 散布的金色小星芒 */}
      <SparkleStar
        className="pg-sparkle absolute h-4 w-4 opacity-80"
        style={{left: 'max(30px, calc(50% - 640px))', top: '30%'}}
      />
      <SparkleStar
        className="pg-sparkle absolute hidden h-3 w-3 opacity-70 sm:block"
        style={{right: 'max(40px, calc(50% - 625px))', top: '24%', animationDelay: '1.2s'}}
      />
      <SparkleStar
        className="pg-sparkle absolute hidden h-3.5 w-3.5 opacity-60 lg:block"
        style={{left: 'max(56px, calc(50% - 780px))', top: '62%', animationDelay: '2s'}}
      />
      <SparkleStar
        className="pg-sparkle absolute h-3 w-3 opacity-70"
        style={{right: 'max(26px, calc(50% - 655px))', bottom: '10%', animationDelay: '0.5s'}}
      />
    </div>
  );
}
