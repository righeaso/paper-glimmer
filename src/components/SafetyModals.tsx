import {FormEvent, useState} from 'react';
import {AlertTriangle, ShieldBan, X} from 'lucide-react';
import {SafetyTarget} from '../types/diary';

interface SafetyModalsProps {
  reportTarget: SafetyTarget | null;
  blockTarget: SafetyTarget | null;
  onCloseReport: () => void;
  onSubmitReport: (reason: string, details: string) => void;
  onCloseBlock: () => void;
  onConfirmBlock: () => void;
}

const REPORT_REASONS = [
  '垃圾廣告或推銷內容',
  '騷擾、攻擊或不友善言論',
  '涉及自傷或危險內容',
  '其他不適當的內容',
];

export function SafetyModals({
  reportTarget,
  blockTarget,
  onCloseReport,
  onSubmitReport,
  onCloseBlock,
  onConfirmBlock,
}: SafetyModalsProps) {
  const [reason, setReason] = useState(REPORT_REASONS[0]);
  const [details, setDetails] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmitReport(reason, details.trim());
    setReason(REPORT_REASONS[0]);
    setDetails('');
  };

  return (
    <>
      {reportTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="report-modal-title"
          className="fixed inset-0 z-50 bg-[#2C2A29]/45 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div className="w-full max-w-[400px] bg-[#FFFDF9] border border-[#E6E1D6] rounded-[14px] p-5 shadow-[0_14px_40px_rgba(44,42,41,0.18)] space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 text-[#9E4737] shrink-0" />
                <h2
                  id="report-modal-title"
                  className="font-serif text-[16px] font-semibold text-[#2C2A29]"
                >
                  檢舉「{reportTarget.targetName}」的內容
                </h2>
              </div>
              <button
                type="button"
                onClick={onCloseReport}
                aria-label="關閉檢舉視窗"
                className="min-w-[30px] min-h-[30px] rounded-[6px] flex items-center justify-center text-[#7A756E] hover:text-[#2C2A29] hover:bg-[#F2ECE0] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="space-y-1.5">
                <span className="block text-xs text-[#7A756E]">檢舉原因</span>
                {REPORT_REASONS.map((option) => (
                  <label
                    key={option}
                    className="flex items-center gap-2 text-xs text-[#2C2A29] py-1 cursor-pointer"
                  >
                    <input
                      type="radio"
                      name="report-reason"
                      value={option}
                      checked={reason === option}
                      onChange={() => setReason(option)}
                      className="accent-[#9E4737]"
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>

              <div>
                <label
                  htmlFor="report-details"
                  className="block text-xs text-[#7A756E] mb-1"
                >
                  補充說明（選填）
                </label>
                <textarea
                  id="report-details"
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  rows={3}
                  placeholder="簡述令你感到不適的地方…"
                  className="w-full rounded-[8px] border border-[#E6E1D6] bg-[#F9F7F2]/60 px-3 py-2 text-xs text-[#2C2A29] placeholder:text-[#B5AEA4] resize-none focus:outline-none focus:border-[#9E4737]"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-1">
                <button
                  type="button"
                  onClick={onCloseReport}
                  className="min-h-[38px] px-4 rounded-[8px] border border-[#E6E1D6] bg-[#FFFDF9] hover:bg-[#F3EFE6] text-xs font-medium text-[#7A756E] cursor-pointer"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="min-h-[38px] px-4 rounded-[8px] bg-[#9E4737] hover:bg-[#8A3B2D] text-[#FFFDF9] text-xs font-medium cursor-pointer"
                >
                  送出檢舉
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {blockTarget && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="block-modal-title"
          className="fixed inset-0 z-50 bg-[#2C2A29]/45 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div className="w-full max-w-[380px] bg-[#FFFDF9] border border-[#E6E1D6] rounded-[14px] p-5 shadow-[0_14px_40px_rgba(44,42,41,0.18)] space-y-4">
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldBan className="w-4 h-4 text-[#9E4737] shrink-0" />
                <h2
                  id="block-modal-title"
                  className="font-serif text-[16px] font-semibold text-[#2C2A29]"
                >
                  確定封鎖「{blockTarget.targetName}」？
                </h2>
              </div>
              <button
                type="button"
                onClick={onCloseBlock}
                aria-label="關閉封鎖確認"
                className="min-w-[30px] min-h-[30px] rounded-[6px] flex items-center justify-center text-[#7A756E] hover:text-[#2C2A29] hover:bg-[#F2ECE0] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[#7A756E] leading-relaxed">
              封鎖後將立刻隱藏對方的所有公開日記與心意對話，之後也可隨時於「我的本子」解除封鎖。
            </p>

            <div className="flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onCloseBlock}
                className="min-h-[38px] px-4 rounded-[8px] border border-[#E6E1D6] bg-[#FFFDF9] hover:bg-[#F3EFE6] text-xs font-medium text-[#7A756E] cursor-pointer"
              >
                取消
              </button>
              <button
                type="button"
                onClick={onConfirmBlock}
                className="min-h-[38px] px-4 rounded-[8px] bg-[#9E4737] hover:bg-[#8A3B2D] text-[#FFFDF9] text-xs font-medium cursor-pointer"
              >
                確認封鎖
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
