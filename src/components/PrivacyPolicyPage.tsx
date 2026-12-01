import {ArrowLeft} from 'lucide-react';

interface PrivacyPolicyPageProps {
  onBackHome: () => void;
}

export function PrivacyPolicyPage({onBackHome}: PrivacyPolicyPageProps) {
  return (
    <div className="min-h-screen desktop-backdrop">
      <div className="max-w-[480px] mx-auto min-h-screen bg-[#F9F7F2] sm:border-x sm:border-[#E6E1D6] sm:shadow-[0_12px_48px_rgba(44,42,41,0.16)] flex flex-col">
        <header className="sticky top-0 z-30 h-[56px] bg-[#F9F7F2]/95 backdrop-blur-sm border-b border-[#E6E1D6] px-4 flex items-center gap-2">
          <button
            type="button"
            onClick={onBackHome}
            className="min-h-[38px] px-2.5 -ml-2 rounded-[8px] inline-flex items-center gap-1.5 text-xs font-medium text-[#5C6B54] hover:text-[#2C2A29] hover:bg-[#EFECE2] cursor-pointer transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>返回首頁</span>
          </button>
          <h1 className="font-serif text-[16px] font-semibold text-[#2C2A29]">
            隱私權政策
          </h1>
        </header>

        <main className="flex-1 px-5 py-6 space-y-5 text-[13px] text-[#2C2A29]/90 leading-[1.85]">
          <section className="space-y-2">
            <h2 className="font-serif text-[16px] font-semibold text-[#2C2A29]">
              1. 我們如何保護你的心事與資料
            </h2>
            <p className="text-[#7A756E]">
              《紙間微光 Paper Glimmer》支援免登入試閱與「微光便利貼」圖卡生成，訪客體驗期間不會蒐集你的電子郵件或身分資訊。
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-[16px] font-semibold text-[#2C2A29]">
              2. 帳號與日記資料用途
            </h2>
            <p className="text-[#7A756E]">
              若你選擇註冊帳號，我們僅透過 Supabase 安全儲存你的電子信箱（用於登入驗證，不會對其他使用者公開）、筆友暱稱、日記內容與心意回應紀錄。
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-[16px] font-semibold text-[#2C2A29]">
              3. 本機儲存與語系偏好
            </h2>
            <p className="text-[#7A756E]">
              介面語系偏好（`pg_lang`）與登入後的使用者暫存資料僅存於你的瀏覽器 `localStorage`，並於登出或切換帳號時自動清除異帳號快取。
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-serif text-[16px] font-semibold text-[#2C2A29]">
              4. 封鎖與檢舉機制
            </h2>
            <p className="text-[#7A756E]">
              當你封鎖特定作者或送出檢舉時，系統會立即隱藏對方的日記與對話，維護安靜且不被打擾的書寫空間。
            </p>
          </section>
        </main>
      </div>
    </div>
  );
}
