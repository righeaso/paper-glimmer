import {useState} from 'react';
import {Download, Sparkles} from 'lucide-react';

interface GlimmerNoteCardProps {
  isGuest: boolean;
  onOpenSignIn: () => void;
  onGoToWrite?: () => void;
}

const DEFAULT_NOTE_TEXT = '有些心事不想發在限動，就留在安靜的紙頁之間。';
const MAX_NOTE_LENGTH = 45;
const CANVAS_SIZE = 1080;
const DOWNLOAD_FILENAME = 'paper-glimmer-glimmer-note.png';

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
    let currentLine = '';
    for (const char of Array.from(paragraph)) {
      const candidate = currentLine + char;
      if (ctx.measureText(candidate).width > maxWidth && currentLine.length > 0) {
        lines.push(currentLine);
        currentLine = char;
      } else {
        currentLine = candidate;
      }
    }
    if (currentLine) {
      lines.push(currentLine);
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

async function renderGlimmerNoteToDataUrl(rawText: string): Promise<string> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed with fallback system serif fonts if font loading fails
    }
  }

  const canvas = document.createElement('canvas');
  canvas.width = CANVAS_SIZE;
  canvas.height = CANVAS_SIZE;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('無法建立畫布環境，請更換瀏覽器後重試。');
  }

  const quote = rawText.trim() || DEFAULT_NOTE_TEXT;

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

  // 3. Brand title: 紙間微光｜微光便利貼
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#4A5D4E';
  ctx.font = '600 34px "Noto Serif TC", "Songti TC", serif';
  ctx.fillText('紙間微光｜微光便利貼', CANVAS_SIZE / 2, 178);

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

  // 5. User quote text (cleanly wrapped for CJK & mixed text)
  ctx.fillStyle = '#2C2A29';
  ctx.font = '500 44px "Noto Serif TC", "Songti TC", serif';
  const maxTextWidth = 740;
  const lines = wrapCanvasText(ctx, quote, maxTextWidth);
  const lineHeight = 70;
  const textAreaCenterY = 690;
  const totalHeight = lines.length * lineHeight;
  let startY = textAreaCenterY - totalHeight / 2 + lineHeight / 2;

  // Opening & closing subtle olive quote marks
  ctx.fillStyle = 'rgba(74, 93, 78, 0.32)';
  ctx.font = '600 54px "Noto Serif TC", Georgia, serif';
  ctx.fillText('「', 165, Math.max(555, startY - 22));
  ctx.fillText('」', CANVAS_SIZE - 165, Math.min(845, startY + (lines.length - 1) * lineHeight + 24));

  ctx.fillStyle = '#2C2A29';
  ctx.font = '500 44px "Noto Serif TC", "Songti TC", serif';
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
  ctx.font = '500 28px "Noto Sans TC", "PingFang TC", sans-serif';
  ctx.fillText('paper-glimmer.vercel.app', CANVAS_SIZE / 2, 942);

  return canvas.toDataURL('image/png');
}

export function GlimmerNoteCard({
  isGuest,
  onOpenSignIn,
  onGoToWrite,
}: GlimmerNoteCardProps) {
  const [noteText, setNoteText] = useState(DEFAULT_NOTE_TEXT);
  const [previewDataUrl, setPreviewDataUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleGenerate = async (): Promise<string | null> => {
    setErrorMsg(null);
    setIsGenerating(true);
    try {
      const dataUrl = await renderGlimmerNoteToDataUrl(noteText);
      setPreviewDataUrl(dataUrl);
      return dataUrl;
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : '生成圖卡時發生錯誤，請稍後再試。',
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
      aria-label="免登入微光便利貼"
      className="mt-6 bg-[#EFECE2] border border-[#4A5D4E] rounded-[12px] p-5 shadow-[0_2px_12px_rgba(74,93,78,0.08)] space-y-4"
    >
      <div className="flex items-start justify-between gap-2 pb-3 border-b border-[#4A5D4E]/20">
        <div>
          <div className="flex items-center gap-1.5 text-[#4A5D4E]">
            <Sparkles className="w-4 h-4 shrink-0" />
            <h3 className="font-serif text-[16px] font-semibold text-[#4A5D4E]">
              免登入微光便利貼
            </h3>
          </div>
          <p className="text-xs text-[#4A5D4E]/80 mt-1 leading-relaxed">
            不必登入也能把一句心事做成正方形微光圖卡收藏或分享。
          </p>
        </div>
        <span className="text-[11px] text-[#4A5D4E]/80 tabular-nums whitespace-nowrap shrink-0 pt-0.5">
          {noteText.length}/{MAX_NOTE_LENGTH}
        </span>
      </div>

      <div>
        <label htmlFor="glimmer-note-input" className="sr-only">
          輸入微光便利貼語錄（限 45 字）
        </label>
        <textarea
          id="glimmer-note-input"
          value={noteText}
          onChange={(e) => {
            setNoteText(e.target.value.slice(0, MAX_NOTE_LENGTH));
            if (errorMsg) setErrorMsg(null);
          }}
          maxLength={MAX_NOTE_LENGTH}
          rows={3}
          placeholder={DEFAULT_NOTE_TEXT}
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
          <span>{isGenerating ? '繪製圖卡中…' : '生成微光圖卡'}</span>
        </button>

        <button
          type="button"
          onClick={() => void handleDownload()}
          disabled={isGenerating}
          className="min-h-[44px] px-4 rounded-[10px] border border-[#4A5D4E] bg-[#FFFDF9] hover:bg-[#E7E3D7] text-[#4A5D4E] text-[13px] font-medium inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-60 whitespace-nowrap"
        >
          <Download className="w-3.5 h-3.5 shrink-0" />
          <span>下載 PNG 圖卡</span>
        </button>
      </div>

      {previewDataUrl && (
        <div className="pt-2 space-y-2 text-center">
          <img
            src={previewDataUrl}
            alt="紙間微光便利貼圖卡預覽"
            className="w-full max-w-[320px] aspect-square mx-auto rounded-[12px] border border-[#4A5D4E]/35 shadow-[0_6px_20px_rgba(44,42,41,0.1)]"
          />
          <p className="text-[11px] text-[#4A5D4E]/80">
            已生成 1080×1080 正方形圖卡，點擊上方「下載 PNG 圖卡」即可儲存。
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
            想把這份心事正式寫進日記並永久保存？點此登入 / 註冊 →
          </button>
        ) : (
          <button
            type="button"
            onClick={onGoToWrite ?? onOpenSignIn}
            className="text-xs text-[#4A5D4E] hover:text-[#2C2A29] underline underline-offset-4 font-medium transition-colors cursor-pointer"
          >
            想寫下今日完整心事並保存到雲端本子？前往寫日記 →
          </button>
        )}
      </div>
    </section>
  );
}
