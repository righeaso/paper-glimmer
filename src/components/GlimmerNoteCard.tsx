import {useEffect, useRef, useState} from 'react';
import {Download, Sparkles} from 'lucide-react';
import {useLanguage} from '../i18n/LanguageContext';
import {translations, type Language} from '../i18n/translations';

interface GlimmerNoteCardProps {
  isGuest: boolean;
  onOpenSignIn: () => void;
  onGoToWrite?: () => void;
}

const CANVAS_SIZE = 1080;
const DOWNLOAD_FILENAME = 'paper-glimmer-glimmer-note.png';

const DEFAULT_QUOTES = new Set<string>(
  Object.values(translations)
    .map((table) => table['glimmerNote.defaultQuote'])
    .filter((v): v is string => Boolean(v)),
);

function getMaxNoteLength(language: Language): number {
  return language === 'en' ? 80 : 45;
}

function getCanvasFontStack(language: Language): string {
  if (language === 'ja') {
    return '"Noto Serif JP", "Noto Serif TC", "Noto Sans TC", sans-serif';
  }
  if (language === 'en') {
    return 'Georgia, "Noto Sans TC", sans-serif';
  }
  return '"Noto Serif TC", "Noto Sans TC", sans-serif';
}

function drawRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const paragraphs = text.split(/\r?\n/);
  const lines: string[] = [];

  for (const paragraph of paragraphs) {
    if (!paragraph) {
      lines.push('');
      continue;
    }

    // Tokenize into spaces, ASCII words, or individual CJK/emoji characters
    // so English wraps preferentially on word spaces while CJK wraps cleanly per character.
    const tokens = paragraph.match(/\s+|[A-Za-z0-9'’.,!?;:-]+|./gu) ?? [];
    let currentLine = '';

    for (const token of tokens) {
      const isWhitespace = /^\s+$/.test(token);
      if (isWhitespace && currentLine.length === 0) {
        continue;
      }

      const candidate = currentLine + token;
      if (ctx.measureText(candidate).width <= maxWidth) {
        currentLine = candidate;
        continue;
      }

      if (currentLine.trim().length > 0) {
        lines.push(currentLine.trimEnd());
      }

      if (isWhitespace) {
        currentLine = '';
        continue;
      }

      // If a single long ASCII token exceeds maxWidth on its own, fall back to char wrapping
      if (ctx.measureText(token).width > maxWidth) {
        let chunk = '';
        for (const char of Array.from(token)) {
          const nextChunk = chunk + char;
          if (
            ctx.measureText(nextChunk).width > maxWidth &&
            chunk.length > 0
          ) {
            lines.push(chunk);
            chunk = char;
          } else {
            chunk = nextChunk;
          }
        }
        currentLine = chunk;
      } else {
        currentLine = token;
      }
    }

    if (currentLine.trim().length > 0) {
      lines.push(currentLine.trimEnd());
    }
  }

  return lines;
}

function loadLittlePrinceImage(): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = '/icon.png?v=2';
  });
}

async function renderGlimmerNoteToDataUrl(params: {
  rawText: string;
  language: Language;
  canvasTitle: string;
  defaultQuote: string;
  canvasErrorMsg: string;
}): Promise<string> {
  const {rawText, language, canvasTitle, defaultQuote, canvasErrorMsg} = params;

  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with fallback system fonts if font loading fails
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = CANVAS_SIZE;
  canvas.height = CANVAS_SIZE;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error(canvasErrorMsg);
  }

  const quote = rawText.trim() || defaultQuote;
  const fontStack = getCanvasFontStack(language);
  const isEnglish = language === 'en';

  // 1. Warm oat-cream outer background (#EFECE2)
  ctx.fillStyle = '#EFECE2';
  ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

  // Subtle ambient paper glow
  const glow = ctx.createRadialGradient(540, 420, 80, 540, 540, 620);
  glow.addColorStop(0, 'rgba(255, 253, 249, 0.55)');
  glow.addColorStop(1, 'rgba(239, 236, 226, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

  // 2. Inner stationery card frame with #4A5D4E olive border
  const frameMargin = 72;
  const frameSize = CANVAS_SIZE - frameMargin * 2;
  drawRoundedRectPath(ctx, frameMargin, frameMargin, frameSize, frameSize, 36);
  ctx.fillStyle = '#F9F7F2';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#4A5D4E';
  ctx.stroke();

  // Inner subtle hairline frame
  const innerMargin = 92;
  const innerSize = CANVAS_SIZE - innerMargin * 2;
  drawRoundedRectPath(ctx, innerMargin, innerMargin, innerSize, innerSize, 26);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = 'rgba(74, 93, 78, 0.25)';
  ctx.stroke();

  // 3. Brand title (follows active language)
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#4A5D4E';
  ctx.font = `600 ${isEnglish ? 31 : 34}px ${fontStack}`;
  ctx.fillText(canvasTitle, CANVAS_SIZE / 2, 178);

  // Small decorative olive divider line
  ctx.beginPath();
  ctx.moveTo(CANVAS_SIZE / 2 - 48, 220);
  ctx.lineTo(CANVAS_SIZE / 2 + 48, 220);
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(74, 93, 78, 0.45)';
  ctx.stroke();

  // 4. Rounded-corner cropped Little Prince image (/icon.png)
  const princeImg = await loadLittlePrinceImage();
  const imgSize = 236;
  const imgX = (CANVAS_SIZE - imgSize) / 2;
  const imgY = 258;
  const imgRadius = 42;

  if (princeImg) {
    ctx.save();
    drawRoundedRectPath(ctx, imgX, imgY, imgSize, imgSize, imgRadius);
    ctx.clip();
    ctx.drawImage(princeImg, imgX, imgY, imgSize, imgSize);
    ctx.restore();

    drawRoundedRectPath(ctx, imgX, imgY, imgSize, imgSize, imgRadius);
    ctx.lineWidth = 3;
    ctx.strokeStyle = 'rgba(74, 93, 78, 0.4)';
    ctx.stroke();
  }

  // 5. User quote text (word-space wrapped for English, per-char wrapped for CJK)
  const quoteFontSize = isEnglish ? 38 : 44;
  const lineHeight = isEnglish ? 58 : 70;
  ctx.font = `500 ${quoteFontSize}px ${fontStack}`;
  const maxTextWidth = 740;
  const lines = wrapCanvasText(ctx, quote, maxTextWidth);
  const textAreaCenterY = 690;
  const totalHeight = lines.length * lineHeight;
  let startY = textAreaCenterY - totalHeight / 2 + lineHeight / 2;

  // Opening & closing subtle olive quote marks
  ctx.fillStyle = 'rgba(74, 93, 78, 0.32)';
  ctx.font = `600 52px ${fontStack}`;
  ctx.fillText(isEnglish ? '“' : '「', 165, Math.max(555, startY - 22));
  ctx.fillText(
    isEnglish ? '”' : '」',
    CANVAS_SIZE - 165,
    Math.min(845, startY + (lines.length - 1) * lineHeight + 24),
  );

  ctx.fillStyle = '#2C2A29';
  ctx.font = `500 ${quoteFontSize}px ${fontStack}`;
  for (const line of lines) {
    ctx.fillText(line, CANVAS_SIZE / 2, startY);
    startY += lineHeight;
  }

  // 6. Bottom divider & URL: paper-glimmer.vercel.app
  ctx.beginPath();
  ctx.moveTo(220, 898);
  ctx.lineTo(CANVAS_SIZE - 220, 898);
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = 'rgba(74, 93, 78, 0.28)';
  ctx.stroke();

  ctx.fillStyle = '#4A5D4E';
  ctx.font = `500 ${isEnglish ? 26 : 28}px ${fontStack}`;
  ctx.fillText('paper-glimmer.vercel.app', CANVAS_SIZE / 2, 942);

  return canvas.toDataURL('image/png');
}

export function GlimmerNoteCard({
  isGuest,
  onOpenSignIn,
  onGoToWrite,
}: GlimmerNoteCardProps) {
  const {language, t} = useLanguage();
  const maxNoteLength = getMaxNoteLength(language);
  const defaultQuote = t('glimmerNote.defaultQuote');
  const [noteText, setNoteText] = useState(defaultQuote);
  const [previewDataUrl, setPreviewDataUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const hasPreviewRef = useRef(false);
  hasPreviewRef.current = Boolean(previewDataUrl);

  // When switching language, keep untouched default quote synced and refresh preview if visible
  useEffect(() => {
    const nextDefault = t('glimmerNote.defaultQuote');
    let nextTextForPreview = noteText;

    if (!noteText.trim() || DEFAULT_QUOTES.has(noteText.trim())) {
      setNoteText(nextDefault);
      nextTextForPreview = nextDefault;
    }

    if (hasPreviewRef.current) {
      let cancelled = false;
      void renderGlimmerNoteToDataUrl({
        rawText: nextTextForPreview,
        language,
        canvasTitle: t('glimmerNote.canvasTitle'),
        defaultQuote: nextDefault,
        canvasErrorMsg: t('glimmerNote.canvasError'),
      })
        .then((dataUrl) => {
          if (!cancelled) {
            setPreviewDataUrl(dataUrl);
          }
        })
        .catch(() => {
          // Ignore background refresh error
        });
      return () => {
        cancelled = true;
      };
    }
    return undefined;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [language]);

  const handleGenerate = async (): Promise<string | null> => {
    setErrorMsg(null);
    setIsGenerating(true);
    try {
      const dataUrl = await renderGlimmerNoteToDataUrl({
        rawText: noteText,
        language,
        canvasTitle: t('glimmerNote.canvasTitle'),
        defaultQuote,
        canvasErrorMsg: t('glimmerNote.canvasError'),
      });
      setPreviewDataUrl(dataUrl);
      return dataUrl;
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : t('glimmerNote.genericError'),
      );
      return null;
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = async () => {
    const dataUrl = previewDataUrl ?? (await handleGenerate());
    if (!dataUrl) return;

    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = DOWNLOAD_FILENAME;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      aria-label={t('glimmerNote.title')}
      className="mt-6 bg-[#EFECE2] border border-[#4A5D4E] rounded-[12px] p-5 shadow-[0_2px_12px_rgba(74,93,78,0.08)] space-y-4"
    >
      <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#4A5D4E]/20">
        <div>
          <div className="flex items-center gap-1.5 text-[#4A5D4E]">
            <Sparkles className="w-4 h-4 shrink-0" />
            <h3 className="font-serif text-[16px] font-semibold text-[#4A5D4E]">
              {t('glimmerNote.title')}
            </h3>
          </div>
          <p className="text-xs text-[#4A5D4E]/80 mt-1 leading-relaxed">
            {t('glimmerNote.subtitle')}
          </p>
        </div>
        <span className="text-[11px] text-[#4A5D4E]/80 tabular-nums whitespace-nowrap shrink-0 pt-0.5">
          {noteText.length}/{maxNoteLength}
        </span>
      </div>

      <div>
        <label htmlFor="glimmer-note-input" className="sr-only">
          {t('glimmerNote.inputAriaLabel', {max: maxNoteLength})}
        </label>
        <textarea
          id="glimmer-note-input"
          value={noteText}
          onChange={(e) => {
            setNoteText(e.target.value.slice(0, maxNoteLength));
            if (errorMsg) setErrorMsg(null);
          }}
          maxLength={maxNoteLength}
          rows={3}
          placeholder={defaultQuote}
          className="w-full px-3.5 py-2.5 rounded-[10px] bg-[#FFFDF9] border border-[#4A5D4E]/45 font-serif text-[14px] text-[#2C2A29] leading-[1.75] placeholder:text-[#7A756E]/60 resize-none focus:outline-none focus:border-[#4A5D4E]"
        />
      </div>

      {errorMsg && (
        <p role="alert" className="text-xs text-[#9E4737]">
          {errorMsg}
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <button
          type="button"
          onClick={() => void handleGenerate()}
          disabled={isGenerating}
          className="min-h-[44px] px-4 rounded-[10px] bg-[#4A5D4E] hover:bg-[#3C4D40] text-[#FFFDF9] text-[13px] font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap"
        >
          <Sparkles className="w-3.5 h-3.5 shrink-0" />
          <span>
            {isGenerating
              ? t('glimmerNote.generatingBtn')
              : t('glimmerNote.generateBtn')}
          </span>
        </button>

        <button
          type="button"
          onClick={() => void handleDownload()}
          disabled={isGenerating}
          className="min-h-[44px] px-4 rounded-[10px] border border-[#4A5D4E] bg-[#FFFDF9] hover:bg-[#E7E3D7] text-[#4A5D4E] text-[13px] font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap"
        >
          <Download className="w-3.5 h-3.5 shrink-0" />
          <span>{t('glimmerNote.downloadBtn')}</span>
        </button>
      </div>

      {previewDataUrl && (
        <div className="pt-2 space-y-2 text-center">
          <img
            src={previewDataUrl}
            alt={t('glimmerNote.previewAlt')}
            className="w-full max-w-[320px] aspect-square mx-auto rounded-[12px] border border-[#4A5D4E]/35 shadow-[0_6px_20px_rgba(44,42,41,0.1)]"
          />
          <p className="text-[11px] text-[#4A5D4E]/80">
            {t('glimmerNote.previewReady')}
          </p>
        </div>
      )}

      <div className="pt-3 border-t border-[#4A5D4E]/20 text-center">
        {isGuest ? (
          <button
            type="button"
            onClick={onOpenSignIn}
            className="text-xs text-[#4A5D4E] hover:text-[#2C2A29] underline underline-offset-4 font-medium transition-colors cursor-pointer"
          >
            {t('glimmerNote.guestSaveLink')}
          </button>
        ) : (
          <button
            type="button"
            onClick={onGoToWrite ?? onOpenSignIn}
            className="text-xs text-[#4A5D4E] hover:text-[#2C2A29] underline underline-offset-4 font-medium transition-colors cursor-pointer"
          >
            {t('glimmerNote.memberSaveLink')}
          </button>
        )}
      </div>
    </section>
  );
}
