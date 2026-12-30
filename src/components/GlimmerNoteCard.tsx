import {useEffect, useRef, useState} from 'react';
import {Download, Sparkles} from 'lucide-react';
import {useLanguage} from '../i18n/LanguageContext';
import type {Language} from '../i18n/translations';

interface GlimmerNoteCardProps {
  isGuest: boolean;
  onOpenSignIn: () => void;
  onGoToWrite: () => void;
}

const MAX_QUOTE_LEN = 45;
const MIN_QUOTE_LEN = 5;
const GENERATE_COOLDOWN_MS = 1500;

function getCanvasFontFamily(lang: Language): string {
  if (lang === 'en') {
    return 'Georgia, "Noto Serif TC", serif';
  }
  if (lang === 'ja') {
    return '"Noto Serif JP", "Noto Serif TC", serif';
  }
  return '"Noto Serif TC", "Noto Sans TC", serif';
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
  lang: Language,
): string[] {
  const trimmed = text.trim();
  if (!trimmed) return [''];

  const lines: string[] = [];

  if (lang === 'en') {
    const words = trimmed.split(/\s+/);
    let current = '';
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (ctx.measureText(candidate).width <= maxWidth) {
        current = candidate;
      } else {
        if (current) {
          lines.push(current);
          current = word;
        } else {
          // Single very long word fallback
          let chunk = '';
          for (const ch of word) {
            if (ctx.measureText(chunk + ch).width <= maxWidth) {
              chunk += ch;
            } else {
              if (chunk) lines.push(chunk);
              chunk = ch;
            }
          }
          current = chunk;
        }
      }
    }
    if (current) lines.push(current);
    return lines;
  }

  let current = '';
  for (const ch of trimmed) {
    if (ch === '\n') {
      lines.push(current);
      current = '';
      continue;
    }
    const candidate = current + ch;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = ch;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function loadImageElement(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export function GlimmerNoteCard({
  isGuest,
  onGoToWrite,
}: GlimmerNoteCardProps) {
  const {lang, t} = useLanguage();
  const defaultQuote = t('glimmerNote.defaultQuote');
  const [quote, setQuote] = useState(defaultQuote);
  const [isUserEdited, setIsUserEdited] = useState(false);
  const [previewDataUrl, setPreviewDataUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isGeneratingRef = useRef(false);
  const lastGeneratedRef = useRef<{
    text: string;
    lang: Language;
    at: number;
  } | null>(null);

  useEffect(() => {
    if (!isUserEdited) {
      setQuote(t('glimmerNote.defaultQuote'));
    }
  }, [lang, isUserEdited, t]);

  const handleGenerate = async () => {
    if (isGeneratingRef.current) return;

    const cleanQuote = quote.trim();
    const meaningfulQuote = cleanQuote.replace(/[\r\n]+/g, '').trim();
    if (
      !cleanQuote ||
      cleanQuote.length < MIN_QUOTE_LEN ||
      meaningfulQuote.length < MIN_QUOTE_LEN
    ) {
      setErrorMsg(t('glimmerNote.errorMinLength', {min: MIN_QUOTE_LEN}));
      return;
    }

    const now = Date.now();
    if (
      lastGeneratedRef.current &&
      lastGeneratedRef.current.text === cleanQuote &&
      lastGeneratedRef.current.lang === lang &&
      now - lastGeneratedRef.current.at < GENERATE_COOLDOWN_MS
    ) {
      setErrorMsg(t('validation.cooldownActive'));
      return;
    }

    isGeneratingRef.current = true;
    setErrorMsg(null);
    setIsGenerating(true);

    try {
      const canvas = canvasRef.current ?? document.createElement('canvas');
      canvasRef.current = canvas;
      canvas.width = 1080;
      canvas.height = 1080;

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        setErrorMsg(t('glimmerNote.canvasError'));
        setIsGenerating(false);
        return;
      }

      if (typeof document !== 'undefined' && document.fonts?.ready) {
        await document.fonts.ready;
      }

      const fontFamily = getCanvasFontFamily(lang);

      // Background warm oat paper (#182142)
      ctx.fillStyle = '#182142';
      ctx.fillRect(0, 0, 1080, 1080);

      // Subtle inner stationery card (#1C2547) with olive border (#D9B36A)
      drawRoundedRectPath(ctx, 72, 72, 936, 936, 36);
      ctx.fillStyle = '#1C2547';
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = 'rgba(217, 179, 106, 0.38)';
      ctx.stroke();

      // Inner hairline frame
      drawRoundedRectPath(ctx, 96, 96, 888, 888, 26);
      ctx.lineWidth = 1.5;
      ctx.strokeStyle = 'rgba(217, 179, 106, 0.16)';
      ctx.stroke();

      // Top brand title
      ctx.fillStyle = '#D9B36A';
      ctx.font = `600 32px ${fontFamily}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(t('glimmerNote.canvasTitle'), 540, 178);

      // Divider under title
      ctx.beginPath();
      ctx.moveTo(430, 224);
      ctx.lineTo(650, 224);
      ctx.lineWidth = 2;
      ctx.strokeStyle = 'rgba(217, 179, 106, 0.3)';
      ctx.stroke();

      // Rounded Little Prince icon (/prince-icon.png)
      const iconImg = await loadImageElement('/prince-icon.png');
      if (iconImg) {
        const iconSize = 188;
        const iconX = (1080 - iconSize) / 2;
        const iconY = 266;
        ctx.save();
        drawRoundedRectPath(ctx, iconX, iconY, iconSize, iconSize, 32);
        ctx.clip();
        ctx.drawImage(iconImg, iconX, iconY, iconSize, iconSize);
        ctx.restore();

        drawRoundedRectPath(ctx, iconX, iconY, iconSize, iconSize, 32);
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = 'rgba(217, 179, 106, 0.32)';
        ctx.stroke();
      }

      // User quote text
      const activeText = cleanQuote;
      const fontSize = lang === 'en' ? 44 : 48;
      const lineHeight = lang === 'en' ? 72 : 78;
      ctx.fillStyle = '#F4EFE0';
      ctx.font = `600 ${fontSize}px ${fontFamily}`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      const wrappedLines = wrapCanvasText(ctx, activeText, 740, lang).slice(
        0,
        5,
      );
      const totalHeight = wrappedLines.length * lineHeight;
      const centerBlockY = 665;
      const startY = Math.max(
        500,
        centerBlockY - totalHeight / 2 + lineHeight / 2,
      );

      wrappedLines.forEach((line, index) => {
        ctx.fillText(line, 540, startY + index * lineHeight);
      });

      // Subtle brand & URL mark in the bottom-right corner inside the inner frame
      ctx.fillStyle = 'rgba(217, 179, 106, 0.72)';
      ctx.font = `500 22px ${fontFamily}`;
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText('紙間微光 · paper-glimmer.vercel.app', 944, 942);

      lastGeneratedRef.current = {
        text: cleanQuote,
        lang,
        at: Date.now(),
      };
      setPreviewDataUrl(canvas.toDataURL('image/png'));
    } catch {
      setErrorMsg(t('glimmerNote.genericError'));
    } finally {
      isGeneratingRef.current = false;
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (!previewDataUrl) return;
    const link = document.createElement('a');
    link.href = previewDataUrl;
    link.download = 'paper-glimmer-glimmer-note.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      aria-label={t('glimmerNote.title')}
      className="mt-6 bg-[#182142] border border-[#D9B36A]/35 rounded-[14px] p-5 shadow-[0_2px_12px_rgba(2,6,20,0.03)] space-y-4"
    >
      <div className="space-y-1">
        <div className="flex items-center gap-1.5">
          <Sparkles
            className="w-4 h-4 text-[#D9B36A] shrink-0"
            aria-hidden="true"
          />
          <h2 className="font-serif text-[16px] font-semibold text-[#D9B36A]">
            {t('glimmerNote.title')}
          </h2>
        </div>
        <p className="text-xs text-[#D9B36A]/80 leading-relaxed">
          {t('glimmerNote.subtitle')}
        </p>
      </div>

      <div className="space-y-2">
        <textarea
          value={quote}
          onChange={(e) => {
            setIsUserEdited(true);
            setQuote(e.target.value.slice(0, MAX_QUOTE_LEN));
            if (errorMsg) setErrorMsg(null);
          }}
          maxLength={MAX_QUOTE_LEN}
          rows={2}
          aria-label={t('glimmerNote.inputAriaLabel')}
          className="w-full rounded-[10px] border border-[#D9B36A]/35 bg-[#1C2547] px-3.5 py-2.5 font-serif text-[14px] text-[#F4EFE0] leading-relaxed resize-none focus:outline-none focus:border-[#D9B36A]"
        />
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] text-[#D9B36A]/75 tabular-nums">
            {quote.length} / {MAX_QUOTE_LEN}
          </span>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void handleGenerate()}
              disabled={isGenerating}
              className="min-h-[38px] px-4 rounded-[8px] bg-[#D9B36A] hover:bg-[#C7A055] disabled:opacity-60 disabled:cursor-not-allowed text-[#1A1408] text-xs font-medium transition-colors cursor-pointer whitespace-nowrap"
            >
              {isGenerating
                ? t('glimmerNote.generatingBtn')
                : t('glimmerNote.generateBtn')}
            </button>
            {previewDataUrl && (
              <button
                type="button"
                onClick={handleDownload}
                className="min-h-[38px] px-3.5 rounded-[8px] border border-[#D9B36A] bg-[#1C2547] hover:bg-[#202A4E] text-[#D9B36A] text-xs font-medium inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{t('glimmerNote.downloadBtn')}</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {errorMsg && (
        <p role="alert" className="text-xs text-[#E08A6D]">
          {errorMsg}
        </p>
      )}

      {previewDataUrl && (
        <div className="space-y-2 pt-1">
          <img
            src={previewDataUrl}
            alt={t('glimmerNote.previewAlt')}
            className="w-full max-w-[320px] mx-auto rounded-[12px] border border-[#D9B36A]/25 shadow-sm block"
          />
          <p className="text-[11px] text-[#D9B36A]/80 text-center leading-relaxed">
            {t('glimmerNote.previewReady')}
          </p>
        </div>
      )}

      {!isGuest && (
        <div className="pt-1 border-t border-[#D9B36A]/15 text-center">
          <button
            type="button"
            onClick={onGoToWrite}
            className="text-[12px] font-medium text-[#D9B36A] hover:text-[#F4EFE0] underline underline-offset-2 cursor-pointer transition-colors"
          >
            {t('glimmerNote.memberSaveLink')}
          </button>
        </div>
      )}
    </section>
  );
}
