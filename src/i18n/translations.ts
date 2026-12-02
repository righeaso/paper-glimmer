export type Language = 'zh-TW' | 'en' | 'ja';

export const DEFAULT_LANGUAGE: Language = 'zh-TW';

export const SUPPORTED_LANGUAGES: readonly Language[] = [
  'zh-TW',
  'en',
  'ja',
] as const;

export const LANGUAGE_LABELS: Record<Language, string> = {
  'zh-TW': '繁中',
  en: 'EN',
  ja: '日本語',
};

const zhTW = {
  // Brand & Header
  'app.title': '紙間微光',
  'app.subtitle': 'Paper Glimmer',
  'app.signIn': '登入帳號',
  'app.langSwitcherLabel': '切換介面語言',
  'app.footerBrand': '紙間微光 Paper Glimmer',
  'app.privacyPolicy': '隱私權政策',
  'app.footerTrustNote':
    '本網站支援免登入體驗、不蒐集敏感個資，由獨立開發者溫柔維護，請安心使用。',
  'app.closeAlert': '關閉提示',

  // Background Music Toggle
  'bgm.off': '音樂關',
  'bgm.on': '播放中',
  'bgm.ariaOn': '關閉背景音樂',
  'bgm.ariaOff': '開啟背景音樂',
  'bgm.unavailable': '尚未載入背景音檔（/audio/bgm-quiet.mp3）',

  // Bottom Navigation
  'nav.ariaLabel': '主導覽列',
  'nav.wall': '日記牆',
  'nav.write': '寫日記',
  'nav.connections': '心意連結',
  'nav.notebook': '我的本子',
  'nav.badgePending': '{count} 位待回應',

  // Auth Gate Prompts
  'authPrompt.write': '登入帳號後，即可寫下並發布今日日記。',
  'authPrompt.connections': '登入帳號後，即可使用心意連結與一對一聊天。',
  'authPrompt.react': '登入帳號後，即可對這篇日記送出微光回應。',
  'authPrompt.chat': '登入帳號後，即可開啟一對一聊天。',
  'authPrompt.report': '請先登入帳號後再進行檢舉。',
  'authPrompt.block': '請先登入帳號後再進行封鎖。',

  // Mood Filters
  'mood.ariaLabel': '心情篩選',
  'mood.全部': '全部',
  'mood.平靜': '平靜',
  'mood.微光': '微光',
  'mood.低潮': '低潮',
  'mood.思考': '思考',

  // Reactions
  'reaction.暖心拍拍': '暖心拍拍',
  'reaction.深深共鳴': '深深共鳴',
  'reaction.替你加油': '替你加油',
  'reaction.會心一笑': '會心一笑',

  // Diary Wall Guest & Empty States
  'wall.ariaLabel': '日記牆',
  'wall.sectionTitle': '公開日記牆',
  'wall.sectionSubtitle': '在安靜的紙頁間，讀一則別人的日常微光',
  'wall.guestBanner': '目前為訪客瀏覽模式，登入後即可寫下日記或送出微光回應',
  'wall.guestSignInNow': '立即登入 →',
  'wall.loading': '正在載入公開日記牆…',
  'wall.emptyAll': '今天還沒有人留下微光，成為第一個寫下心情的人吧',
  'wall.emptyMood': '目前還沒有「{mood}」心情的日記，換個分類看看吧。',
  'wall.goWrite': '去寫今日日記',
  'wall.unlockPrompt':
    '想閱讀更多溫暖的微光故事嗎？登入帳號即可解鎖完整日記牆，並能寫下你的日記與送出心意回應。',
  'wall.unlockCountHint':
    '訪客試閱顯示前 {limit} 篇 · 尚有 {count} 篇公開日記等待解鎖',
  'wall.unlockSampleHint': '訪客試閱模式 · 最多瀏覽 {limit} 篇精選日記',
  'wall.unlockAction': '立即登入 / 註冊',

  // Guest Demo Diaries (3 entries shown when unauthenticated & no public DB entries loaded)
  'demo.diary1.author': '月下茶席',
  'demo.diary1.time': '今晚 21:40',
  'demo.diary1.title': '雨停後，陽台葉片上的那盞小燈',
  'demo.diary1.content':
    '下班時剛好趕上最後一班公車，回到家雨也停了。泡了一杯溫熱的焙茶站在陽台，看見鄰居窗台透出的暖黃燈光映在葉梢上的水珠，忽然覺得今天那些沒說出口的疲憊，也被安靜地接住了。',
  'demo.diary2.author': '舊書頁籤',
  'demo.diary2.time': '今天 18:15',
  'demo.diary2.title': '重新翻開去年寫一半的筆記本',
  'demo.diary2.content':
    '整理書桌時翻到去年秋天的隨筆，原來當時擔心的許多事，現在都已經安穩走過。在空白頁寫下「謝謝沒有放棄慢下來呼吸的自己」，給正在忙碌的你一點安靜的微光。',
  'demo.diary3.author': '星塵慢遞',
  'demo.diary3.time': '昨天 23:05',
  'demo.diary3.title': '不需要急著把所有心事都講給世界聽',
  'demo.diary3.content':
    '滑著喧鬧的動態牆時常感到抽離，反而是在睡前花五分鐘把念頭一字一句寫在紙上，心就慢慢定下來了。希望在這個角落讀到這段話的你，今晚也能好好睡一覺。',

  // Diary Card
  'card.editedSuffix': '（已編輯）',
  'card.incomingGlimmer': '對方曾回應過你的日記',
  'card.unlockedChat': '已解鎖對話',
  'card.editBtn': '✎ 編輯',
  'card.reportBtn': '檢舉',
  'card.blockBtn': '封鎖',
  'card.sendReactionPrompt': '送出你的心意回應',
  'card.reactedPrefix': '已回應 · {reaction}',
  'card.receivedReactions': '收到回應：',
  'card.inlineEditTitle': '修訂今日日記（將同步至寫日記與我的本子）',
  'card.inlineEditMood': '心情標籤',
  'card.inlineEditTitlePlaceholder': '輸入日記標題…',
  'card.inlineEditContentPlaceholder': '寫下今天的心情隨筆…',
  'card.inlineEditTitleRequired': '請輸入日記標題。',
  'card.inlineEditContentRequired': '請輸入日記內容。',
  'card.cancel': '取消',
  'card.saveEdit': '儲存修改',

  // Glimmer Companion Widget
  'companion.sectionTitle': '微光夥伴養成',
  'companion.sectionSubtitle': '已解鎖的夥伴會陪伴你出現在書桌與窗邊場景中',
  'companion.mobileStripAria': '已解鎖的微光夥伴裝飾列',
  'companion.diariesLabel': '已寫 {count} 篇日記',
  'companion.stageLabel': '階段 {stage}',
  'companion.currentStageBadge': '目前階段',
  'companion.lockedBadge': '未解鎖',
  'companion.unlockedBadge': '已解鎖',
  'companion.unlockRule1': '0～5 篇',
  'companion.unlockRule2': '6～11 篇',
  'companion.unlockRule3': '12 篇以上',
  'companion.stage1Name': '幼兒期',
  'companion.stage2Name': '成長期',
  'companion.stage3Name': '成人期',
  'companion.guestHint':
    '未登入狀態下夥伴皆為鎖定；登入後完成解鎖條件，夥伴便會出現在背景圖與書桌旁陪伴你。',
  'companion.guestLockPrefix': '請先登入帳號 · ',
  'companion.prince.lockRule':
    '需登入並書寫滿 3 篇日記即可解鎖（目前：{current} / 3 篇）',
  'companion.fox.lockRule':
    '需登入並與 2 位用戶建立「心意連結」對話即可解鎖（目前：{current} / 2 位）',
  'companion.rose.lockRule':
    '需登入並累積送出 10 篇「心意回應」即可解鎖（目前：{current} / 10 篇）',
  'companion.memberHintNext': '距離「{nextStage}」還差 {remaining} 篇日記',
  'companion.memberHintMax': '已達最高成長階段',
  'companion.prince.name': '小王子',
  'companion.prince.role': 'B612 守燈人',
  'companion.prince.stage1':
    '「只要把心事輕輕寫下來，再安靜的夜裡，也會有屬於你的一顆小星星亮起來。」',
  'companion.prince.stage2':
    '「我每天都會回頭看看那片熟悉的文字草原，謝謝你願意留出一盞燈的時間給自己。」',
  'companion.prince.stage3':
    '「當你真正用心傾聽自己的日子，整片夜空都會像紙上的墨跡一樣，溫柔地回應你。」',
  'companion.rose.name': '玫瑰花',
  'companion.rose.role': '玻璃罩下的微香',
  'companion.rose.stage1':
    '「別因為今天過得有點笨拙就躲起來呀，先把這份小小的心事留在紙頁上吧。」',
  'companion.rose.stage2':
    '「你為自己澆灌文字的那幾分鐘，讓我記起了被細心珍視是什麼感覺呢。」',
  'companion.rose.stage3':
    '「正是你一筆一畫花在自己身上的時間，讓這本平凡的筆記變得無可取代。」',
  'companion.fox.name': '狐狸',
  'companion.fox.role': '麥田裡的傾聽者',
  'companion.fox.stage1':
    '「別急著被誰理解，我們先坐在同一個下午，安靜地寫下一行字就好。」',
  'companion.fox.stage2':
    '「你越來越常回來這裡了，這片金色的麥浪也開始記得你的呼吸與腳步聲。」',
  'companion.fox.stage3':
    '「真正重要的心意，用眼睛是看不見的；但在誠實的文字之間，微光早就彼此馴養。」',

  // No-Login Glimmer Note Card
  'glimmerNote.title': '免登入微光便利貼',
  'glimmerNote.subtitle':
    '不必登入也能把一句心事做成正方形微光圖卡收藏或分享。',
  'glimmerNote.defaultQuote': '有些心事不想發在限動，就留在安靜的紙頁之間。',
  'glimmerNote.inputAriaLabel': '輸入微光便利貼語錄（限 45 字）',
  'glimmerNote.generateBtn': '生成微光圖卡',
  'glimmerNote.generatingBtn': '繪製圖卡中…',
  'glimmerNote.downloadBtn': '下載 PNG 圖卡',
  'glimmerNote.previewAlt': '紙間微光便利貼圖卡預覽',
  'glimmerNote.previewReady':
    '已生成 1080×1080 正方形圖卡，點擊上方「下載 PNG 圖卡」即可儲存。',
  'glimmerNote.guestSaveLink':
    '想把這份心事正式寫進日記並永久保存？點此登入 / 註冊 →',
  'glimmerNote.memberSaveLink':
    '想寫下今日完整心事並保存到雲端本子？前往寫日記 →',
  'glimmerNote.canvasTitle': '紙間微光｜微光便利貼',
  'glimmerNote.canvasError': '無法建立畫布環境，請更換瀏覽器後重試。',
  'glimmerNote.genericError': '生成圖卡時發生錯誤，請稍後再試。',

  // Install & Platform Guides
  'apk.buttonLabel': '📱 下載 Android App (APK)',
  'apk.helperText': '下載後點擊檔案並允許安裝未知來源，即可全螢幕使用。',
  'iosGuide.title': 'iPhone 加入主畫面（PWA）安裝引導',
  'iosGuide.collapse': '收合',
  'iosGuide.expand': '查看步驟',
  'iosGuide.step1Pre': '使用 iPhone 的 ',
  'iosGuide.step1Safari': 'Safari 瀏覽器',
  'iosGuide.step1Mid': ' 開啟 ',
  'iosGuide.step2Pre': '點擊底部工具列的 ',
  'iosGuide.step2Share': '分享',
  'iosGuide.step2Post': ' 圖示（方框向上箭頭）。',
  'iosGuide.step3Pre': '往下滑選擇 ',
  'iosGuide.step3AddHome': '加入主畫面',
  'iosGuide.step3Mid': ' 並按右上角 ',
  'iosGuide.step3Add': '「新增」',
  'iosGuide.step3Post': '，即可在桌面產生獨立 App 圖示全螢幕開啟。',
  'pwa.compactBtn': '加入主畫面',
  'pwa.cardTitle': '將紙間微光加入主畫面',
  'pwa.cardSubtitle': '以獨立視窗開啟，獲得更安靜純粹的書寫體驗。',
  'pwa.cardBtn': '安裝 App',
  'pwa.iosTitle': '加入 iPhone / iPad 主畫面',
  'pwa.iosGotIt': '知道了',
  'pwa.desktopBtn': '安裝桌面版',
  'pwa.desktopCardTitle': '安裝紙間微光桌面版',
  'pwa.desktopCardSubtitle':
    '以獨立視窗開啟，享有安靜專注的書寫空間，不佔用瀏覽器分頁。',
  'pwa.desktopInstalledBadge': '已於桌面獨立視窗開啟',
  'pwa.desktopModalTitle': '安裝《紙間微光》桌面版指南',
  'pwa.desktopModalIntro':
    '若未自動跳出安裝視窗（可能已安裝完成，或目前瀏覽器不支援自動彈窗），請依以下圖示與步驟操作：',
  'pwa.desktopBarHint': '網址列右側「安裝」圖示',
  'pwa.desktopMenuHint': '右上選單 → 安裝為應用程式',
  'pwa.desktopStep1':
    '點擊瀏覽器網址列最右側的「安裝（電腦／＋）」圖示，或「在應用程式中開啟」圖示。',
  'pwa.desktopStep2':
    '或點擊瀏覽器右上角選單（⋮ / ⋯）→ 選擇「投放、儲存和分享」或「應用程式」→「將此網站安裝為應用程式」。',
  'pwa.desktopStep3':
    '若已安裝完成，可直接在電腦桌面、開始功能表或應用程式列中開啟獨立視窗。',
  'pwa.desktopGotIt': '我知道了',

  // Write Diary & Guest Local Mode
  'write.ariaLabel': '寫下今日日記',
  'write.guestNotice':
    '目前為未登入本機寫作模式：日記會先暫存於此裝置，註冊或登入後將自動合併至您的帳號。',
  'write.guestSignInBtn': '登入 / 註冊並合併',
  'write.guestCountBadge': '本機已暫存 {count} 篇',
  'write.titleCreate': '寫下今日日記',
  'write.titleEdit': '修訂今日日記',
  'write.subtitleMember': '{date} · 每日限發布一篇，當日可隨時修訂',
  'write.subtitleGuest': '{date} · 未登入將暫存本機，登入後自動合併計算',
  'write.changePrompt': '換個靈感',
  'write.promptPrefix': '靈感提示：',
  'write.moodLabel': '今天的心情標籤',
  'write.titleLabel': '日記標題',
  'write.titlePlaceholder': '給今天的一句短題…',
  'write.contentLabel': '日記內文',
  'write.contentPlaceholder': '把今天想說卻沒說出口的話，安靜地寫在紙上…',
  'write.errorTitle': '請為今天的日記寫下一個標題。',
  'write.errorContent': '請寫下今天想留給自己或世界的一段話。',
  'write.updatedCloudNotice': '已更新今日日記並同步至雲端。',
  'write.guestSavedNotice':
    '已將這篇日記暫存於本機（共 {count} 篇），登入或註冊後將自動合併至您的帳號。',
  'write.submitUpdate': '儲存今日修訂',
  'write.submitPublishMember': '發布今日日記',
  'write.submitPublishGuest': '暫存本機日記',
  'write.viewLocalNotebook': '前往我的本子查看 →',

  // Guest Local Notebook & Auto-Merge Feedback
  'notebook.guestLocalTitle': '尚未合併的本機日記（{count}）',
  'notebook.guestLocalHint':
    '以下日記目前暫存於此瀏覽器。完成註冊或登入後，將自動合併寫入您的帳號並納入微光夥伴計算。',
  'notebook.guestAuthorLabel': '訪客本機日記',
  'sync.guestMergedSuccess':
    '已為您將先前寫下的 {count} 篇本機日記合併至帳號，微光夥伴進度已同步更新。',
  'sync.guestMergeCloudError':
    '合併寫入雲端時發生錯誤（{error}），已為您完整保留 {count} 篇本機日記不刪除，請稍後點擊「立即雲端同步」重試。',
  'sync.cloudErrorPreserveLocal': '{error}（已為您安全保留本機資料）',

  // First-Visit Welcome Hint Card
  'welcome.ariaLabel': '紙間微光新手小提示',
  'welcome.title': '給剛來到紙間的你',
  'welcome.body': '寫 3 篇日記就能喚醒 B612 小王子陪你書寫',
  'welcome.startWriteBtn': '開始寫日記',
  'welcome.dismissBtn': '我知道了',
  'welcome.replayLink': '重看新手提示',
} as const;

export type TranslationKey = keyof typeof zhTW;

const en: Partial<Record<TranslationKey, string>> = {
  // Brand & Header
  'app.title': 'Paper Glimmer',
  'app.subtitle': '紙間微光',
  'app.signIn': 'Sign In',
  'app.langSwitcherLabel': 'Switch interface language',
  'app.footerBrand': 'Paper Glimmer · 紙間微光',
  'app.privacyPolicy': 'Privacy Policy',
  'app.footerTrustNote':
    'No sign-up required to explore. No sensitive personal data collected. Maintained with care by an indie developer.',
  'app.closeAlert': 'Dismiss notice',

  // Background Music Toggle
  'bgm.off': 'Music Off',
  'bgm.on': 'Playing',
  'bgm.ariaOn': 'Turn off background music',
  'bgm.ariaOff': 'Turn on background music',
  'bgm.unavailable': 'Background audio file not found (/audio/bgm-quiet.mp3)',

  // Bottom Navigation
  'nav.ariaLabel': 'Primary navigation',
  'nav.wall': 'Wall',
  'nav.write': 'Write',
  'nav.connections': 'Links',
  'nav.notebook': 'Notebook',
  'nav.badgePending': '{count} pending replies',

  // Auth Gate Prompts
  'authPrompt.write': 'Sign in to write and publish today’s diary entry.',
  'authPrompt.connections':
    'Sign in to view mutual glimmer links and open 1-on-1 chats.',
  'authPrompt.react': 'Sign in to send a warm glimmer reaction to this diary.',
  'authPrompt.chat': 'Sign in to start a 1-on-1 conversation.',
  'authPrompt.report': 'Please sign in before reporting an entry.',
  'authPrompt.block': 'Please sign in before blocking a writer.',

  // Mood Filters
  'mood.ariaLabel': 'Filter by mood',
  'mood.全部': 'All',
  'mood.平靜': 'Calm',
  'mood.微光': 'Glimmer',
  'mood.低潮': 'Low',
  'mood.思考': 'Reflective',

  // Reactions
  'reaction.暖心拍拍': 'Warm Pat',
  'reaction.深深共鳴': 'Resonate',
  'reaction.替你加油': 'Cheer On',
  'reaction.會心一笑': 'Warm Smile',

  // Diary Wall Guest & Empty States
  'wall.ariaLabel': 'Diary Wall',
  'wall.sectionTitle': 'Public Diary Wall',
  'wall.sectionSubtitle': 'Read quiet daily glimmers shared openly on paper',
  'wall.guestBanner':
    'Guest preview · Sign in to write diaries and send warm reactions',
  'wall.guestSignInNow': 'Sign In →',
  'wall.loading': 'Loading public diary wall…',
  'wall.emptyAll':
    'No glimmers shared today yet. Be the first to leave a quiet note.',
  'wall.emptyMood':
    'No diaries tagged "{mood}" yet. Try another mood filter.',
  'wall.goWrite': 'Write Today’s Diary',
  'wall.unlockPrompt':
    'Want to read more quiet stories? Sign in to unlock the full diary wall, write your own entry, and send warm reactions.',
  'wall.unlockCountHint':
    'Guest preview shows the latest {limit} entries · {count} more stories to unlock',
  'wall.unlockSampleHint':
    'Guest preview · Up to {limit} sample stories before signing in',
  'wall.unlockAction': 'Sign In / Sign Up',

  // Guest Demo Diaries
  'demo.diary1.author': 'Moonlit Tea',
  'demo.diary1.time': 'Tonight 21:40',
  'demo.diary1.title': 'A small balcony lamp after the rain cleared',
  'demo.diary1.content':
    'Caught the last bus home just as the rain stopped. Standing on the balcony with a warm cup of roasted tea, I noticed a neighbor’s amber window light catching raindrops on the leaves—and felt my unspoken tiredness gently held.',
  'demo.diary2.author': 'Pressed Bookmark',
  'demo.diary2.time': 'Today 18:15',
  'demo.diary2.title': 'Reopening a half-filled notebook from last autumn',
  'demo.diary2.content':
    'Found last year’s notes while tidying my desk. So many worries I carried back then have already settled quietly. I wrote on a blank page: "Thank you for allowing yourself to slow down and breathe."',
  'demo.diary3.author': 'Starlight Post',
  'demo.diary3.time': 'Yesterday 23:05',
  'demo.diary3.title': 'Not every feeling needs to be loud enough for a feed',
  'demo.diary3.content':
    'Scrolling through noisy timelines often leaves me distant, yet spending five quiet minutes writing thoughts onto paper before sleep brings everything back into focus. Wishing you a gentle night here.',

  // Diary Card
  'card.editedSuffix': ' (Edited)',
  'card.incomingGlimmer': 'Replied to your diary',
  'card.unlockedChat': 'Open Chat',
  'card.editBtn': '✎ Edit',
  'card.reportBtn': 'Report',
  'card.blockBtn': 'Block',
  'card.sendReactionPrompt': 'Send a quiet reaction',
  'card.reactedPrefix': 'Sent · {reaction}',
  'card.receivedReactions': 'Received:',
  'card.inlineEditTitle':
    'Edit today’s diary (syncs with Write & My Notebook)',
  'card.inlineEditMood': 'Mood tag',
  'card.inlineEditTitlePlaceholder': 'Enter diary title…',
  'card.inlineEditContentPlaceholder': 'Write today’s quiet reflection…',
  'card.inlineEditTitleRequired': 'Please enter a diary title.',
  'card.inlineEditContentRequired': 'Please enter diary content.',
  'card.cancel': 'Cancel',
  'card.saveEdit': 'Save Changes',

  // Glimmer Companion Widget
  'companion.sectionTitle': 'Glimmer Companion',
  'companion.sectionSubtitle':
    'Unlocked companions appear beside your desk and window scene',
  'companion.mobileStripAria': 'Unlocked glimmer companions',
  'companion.diariesLabel': '{count} diaries',
  'companion.stageLabel': 'Stage {stage}',
  'companion.currentStageBadge': 'Active',
  'companion.lockedBadge': 'Locked',
  'companion.unlockedBadge': 'Unlocked',
  'companion.unlockRule1': '0–5 diaries',
  'companion.unlockRule2': '6–11 diaries',
  'companion.unlockRule3': '12+ diaries',
  'companion.stage1Name': 'Early Stage',
  'companion.stage2Name': 'Growing Stage',
  'companion.stage3Name': 'Mature Stage',
  'companion.guestHint':
    'All companions stay locked while signed out. Sign in and reach each milestone to welcome them onto your desk.',
  'companion.guestLockPrefix': 'Sign in required · ',
  'companion.prince.lockRule':
    'Sign in and write 3 diaries to unlock ({current} / 3)',
  'companion.fox.lockRule':
    'Sign in and chat with 2 users in Glimmer Links to unlock ({current} / 2)',
  'companion.rose.lockRule':
    'Sign in and send reactions to 10 diaries to unlock ({current} / 10)',
  'companion.memberHintNext':
    '{remaining} more diaries to reach {nextStage}',
  'companion.memberHintMax': 'Reached the highest growth stage',
  'companion.prince.name': 'Little Prince',
  'companion.prince.role': 'Lamplighter of B612',
  'companion.prince.stage1':
    '"Write down even your smallest feelings—somewhere in the quiet dark, a little star begins to glow for you."',
  'companion.prince.stage2':
    '"I return each evening to look at your familiar meadow of words. Thank you for keeping a lamp lit for yourself."',
  'companion.prince.stage3':
    '"When you truly listen to your days, the whole night sky answers back as gently as ink on warm paper."',
  'companion.rose.name': 'The Rose',
  'companion.rose.role': 'Beneath the Glass Dome',
  'companion.rose.stage1':
    '"Don’t hide away just because today felt clumsy—let those fragile thoughts rest quietly on the page first."',
  'companion.rose.stage2':
    '"Those few minutes you spend watering your own words remind me what it feels like to be cared for patiently."',
  'companion.rose.stage3':
    '"It is the unhurried time you gave to your own story that makes this simple notebook completely irreplaceable."',
  'companion.fox.name': 'The Fox',
  'companion.fox.role': 'Listener in the Wheat',
  'companion.fox.stage1':
    '"No need to rush into being understood. Let us sit in the same quiet afternoon and write just a single line."',
  'companion.fox.stage2':
    '"You return here more often now; even these golden wheat fields have started to recognize your footsteps."',
  'companion.fox.stage3':
    '"What is essential stays invisible to noisy eyes—yet between honest sentences, two glimmers have already tamed each other."',

  // No-Login Glimmer Note Card
  'glimmerNote.title': 'Glimmer Note',
  'glimmerNote.subtitle':
    'Turn a quiet thought into a square keepsake card—no sign-in needed.',
  'glimmerNote.defaultQuote': 'Some thoughts belong quietly on paper.',
  'glimmerNote.inputAriaLabel': 'Enter a short quote for your keepsake card',
  'glimmerNote.generateBtn': 'Generate Card',
  'glimmerNote.generatingBtn': 'Generating…',
  'glimmerNote.downloadBtn': 'Download PNG',
  'glimmerNote.previewAlt': 'Paper Glimmer keepsake card preview',
  'glimmerNote.previewReady':
    'Your 1080×1080 square card is ready. Click Download PNG above to save.',
  'glimmerNote.guestSaveLink':
    'Want to keep this thought in a full diary? Sign in / Sign up →',
  'glimmerNote.memberSaveLink':
    'Want to write today’s full diary entry? Go to Write →',
  'glimmerNote.canvasTitle': 'Paper Glimmer｜Glimmer Note',
  'glimmerNote.canvasError':
    'Unable to initialize canvas. Please try another browser.',
  'glimmerNote.genericError':
    'Something went wrong while creating the card. Please try again.',

  // Install & Platform Guides
  'apk.buttonLabel': '📱 Download Android App (APK)',
  'apk.helperText':
    'Tap the downloaded APK and allow unknown sources for full-screen use.',
  'iosGuide.title': 'iPhone Add to Home Screen (PWA) Guide',
  'iosGuide.collapse': 'Hide',
  'iosGuide.expand': 'Steps',
  'iosGuide.step1Pre': 'Open ',
  'iosGuide.step1Safari': 'Safari on iPhone',
  'iosGuide.step1Mid': ' and visit ',
  'iosGuide.step2Pre': 'Tap the ',
  'iosGuide.step2Share': 'Share',
  'iosGuide.step2Post': ' icon at the bottom bar.',
  'iosGuide.step3Pre': 'Scroll down, choose ',
  'iosGuide.step3AddHome': 'Add to Home Screen',
  'iosGuide.step3Mid': ', then tap ',
  'iosGuide.step3Add': '“Add”',
  'iosGuide.step3Post': ' to launch it full-screen from your home screen.',
  'pwa.compactBtn': 'Add App',
  'pwa.cardTitle': 'Add Paper Glimmer to Home Screen',
  'pwa.cardSubtitle':
    'Open in a standalone window for a quieter writing space.',
  'pwa.cardBtn': 'Install App',
  'pwa.iosTitle': 'Add to iPhone / iPad Home Screen',
  'pwa.iosGotIt': 'Got it',
  'pwa.desktopBtn': 'Install Desktop',
  'pwa.desktopCardTitle': 'Install Paper Glimmer Desktop',
  'pwa.desktopCardSubtitle':
    'Open in a calm, distraction-free standalone window outside browser tabs.',
  'pwa.desktopInstalledBadge': 'Running as Desktop App',
  'pwa.desktopModalTitle': 'Install Paper Glimmer on Desktop',
  'pwa.desktopModalIntro':
    'If the automatic prompt didn’t appear (already installed or unsupported browser), follow this visual guide:',
  'pwa.desktopBarHint': 'Install icon on address bar',
  'pwa.desktopMenuHint': 'Menu → Install as app',
  'pwa.desktopStep1':
    'Click the Install (monitor / +) or Open in App icon on the right side of the browser address bar.',
  'pwa.desktopStep2':
    'Or open the top-right browser menu (⋮ / ⋯) → Apps / Cast, save, and share → “Install this site as an app”.',
  'pwa.desktopStep3':
    'If already installed, launch Paper Glimmer anytime from your Desktop, Start menu, or Dock.',
  'pwa.desktopGotIt': 'Got it',

  // Write Diary & Guest Local Mode
  'write.ariaLabel': 'Write Today’s Diary',
  'write.guestNotice':
    'Guest local mode: your diary is stored on this device and will automatically merge into your account after you sign in or sign up.',
  'write.guestSignInBtn': 'Sign In / Merge',
  'write.guestCountBadge': '{count} saved locally',
  'write.titleCreate': 'Write Today’s Diary',
  'write.titleEdit': 'Edit Today’s Diary',
  'write.subtitleMember': '{date} · One entry per day, editable anytime today',
  'write.subtitleGuest':
    '{date} · Saved locally while signed out; auto-merges on sign-in',
  'write.changePrompt': 'New Prompt',
  'write.promptPrefix': 'Prompt: ',
  'write.moodLabel': 'Today’s Mood',
  'write.titleLabel': 'Diary Title',
  'write.titlePlaceholder': 'A short title for today…',
  'write.contentLabel': 'Diary Content',
  'write.contentPlaceholder':
    'Write down the quiet words you kept to yourself today…',
  'write.errorTitle': 'Please write a title for today’s diary.',
  'write.errorContent': 'Please write something for today’s diary.',
  'write.updatedCloudNotice': 'Updated today’s diary and synced to cloud.',
  'write.guestSavedNotice':
    'Saved locally ({count} total). It will automatically merge into your account once you sign in or register.',
  'write.submitUpdate': 'Save Today’s Edit',
  'write.submitPublishMember': 'Publish Today’s Diary',
  'write.submitPublishGuest': 'Save Diary Locally',
  'write.viewLocalNotebook': 'View in My Notebook →',

  // Guest Local Notebook & Auto-Merge Feedback
  'notebook.guestLocalTitle': 'Local Guest Diaries ({count})',
  'notebook.guestLocalHint':
    'These entries are currently stored in this browser. When you sign in or register, they will merge automatically into your account and count toward companion progress.',
  'notebook.guestAuthorLabel': 'Guest Local Entry',
  'sync.guestMergedSuccess':
    'Merged {count} previously saved local diary entries into your account and updated your companion progress.',
  'sync.guestMergeCloudError':
    'Cloud merge failed ({error}). Your {count} local diary entries are kept safe on this device—please retry with Sync Now later.',
  'sync.cloudErrorPreserveLocal': '{error} (Local data safely preserved)',

  // First-Visit Welcome Hint Card
  'welcome.ariaLabel': 'First-visit welcome hint',
  'welcome.title': 'A Quiet First Goal',
  'welcome.body': 'Write 3 diaries to awaken the Little Prince of B612 beside you.',
  'welcome.startWriteBtn': 'Start Writing',
  'welcome.dismissBtn': 'Got It',
  'welcome.replayLink': 'View welcome tip',
};

const ja: Partial<Record<TranslationKey, string>> = {
  // Brand & Header
  'app.title': '紙間微光',
  'app.subtitle': 'Paper Glimmer',
  'app.signIn': 'ログイン',
  'app.langSwitcherLabel': '表示言語を切り替え',
  'app.footerBrand': '紙間微光 Paper Glimmer',
  'app.privacyPolicy': 'プライバシーポリシー',
  'app.footerTrustNote':
    'ログイン不要でお試しいただけます。機密性の高い個人情報は収集せず、個人開発者が丁寧に運営しています。',
  'app.closeAlert': '通知を閉じる',

  // Background Music Toggle
  'bgm.off': '音楽オフ',
  'bgm.on': '再生中',
  'bgm.ariaOn': 'BGMをオフにする',
  'bgm.ariaOff': 'BGMをオンにする',
  'bgm.unavailable': 'BGMファイルが読み込めませんでした（/audio/bgm-quiet.mp3）',

  // Bottom Navigation
  'nav.ariaLabel': 'メインナビゲーション',
  'nav.wall': '日記ウォール',
  'nav.write': '日記を書く',
  'nav.connections': '心のつながり',
  'nav.notebook': 'マイノート',
  'nav.badgePending': '未返信 {count} 件',

  // Auth Gate Prompts
  'authPrompt.write': 'ログインすると、今日の日記を書いて公開できます。',
  'authPrompt.connections':
    'ログインすると、心のつながりや1対1チャットを利用できます。',
  'authPrompt.react': 'ログインすると、この日記にあたたかい反応を送れます。',
  'authPrompt.chat': 'ログインすると、1対1のチャットを開けます。',
  'authPrompt.report': '通報するには先にログインしてください。',
  'authPrompt.block': 'ブロックするには先にログインしてください。',

  // Mood Filters
  'mood.ariaLabel': '気分で絞り込み',
  'mood.全部': 'すべて',
  'mood.平靜': 'おだやか',
  'mood.微光': '微光',
  'mood.低潮': 'すこし疲れ',
  'mood.思考': '思索',

  // Reactions
  'reaction.暖心拍拍': 'そっと寄り添う',
  'reaction.深深共鳴': '深く共鳴',
  'reaction.替你加油': '応援してるよ',
  'reaction.會心一笑': 'ほっこり',

  // Diary Wall Guest & Empty States
  'wall.ariaLabel': '日記ウォール',
  'wall.sectionTitle': '公開日記ウォール',
  'wall.sectionSubtitle': '静かなページのあいだで、誰かの日々の微光を読む',
  'wall.guestBanner':
    'ゲスト閲覧モードです · ログインすると日記の投稿やリアクションができます',
  'wall.guestSignInNow': 'ログイン →',
  'wall.loading': '公開日記を読み込んでいます…',
  'wall.emptyAll':
    '今日はまだ投稿がありません。最初のひとりとして静かな気持ちを残しませんか。',
  'wall.emptyMood':
    '「{mood}」の日記はまだありません。別の気分を見てみましょう。',
  'wall.goWrite': '今日の日記を書く',
  'wall.unlockPrompt':
    'もっとあたたかな物語を読んでみませんか？ログインするとすべての日記が読めて、自分の日記や想いも届けられます。',
  'wall.unlockCountHint':
    'ゲスト試読は最新 {limit} 件まで · あと {count} 件の日記が待っています',
  'wall.unlockSampleHint':
    'ゲスト試読モード · ログイン前は最大 {limit} 件まで閲覧できます',
  'wall.unlockAction': 'ログイン / 新規登録',

  // Guest Demo Diaries
  'demo.diary1.author': '月下の茶席',
  'demo.diary1.time': '今夜 21:40',
  'demo.diary1.title': '雨上がりのベランダ、葉先に宿る小さな灯り',
  'demo.diary1.content':
    '仕事帰りの終バスに間に合い、家に着くころには雨も上がっていた。あたたかいほうじ茶を淹れてベランダに立つと、隣の窓辺から漏れるやわらかな光が葉の水滴に映っていて、言葉にできなかった疲れまでそっと受け止められた気がした。',
  'demo.diary2.author': '古本のしおり',
  'demo.diary2.time': '今日 18:15',
  'demo.diary2.title': '去年の秋に書きかけたノートを開き直す',
  'demo.diary2.content':
    '机を片づけていたら去年のノートが出てきた。あのころあれほど悩んでいたことも、いまはもう静かに通り過ぎていた。余白に「立ち止まって深呼吸する自分を、手放さなくてありがとう」と書き添えた。',
  'demo.diary3.author': '星屑ポスト',
  'demo.diary3.time': '昨日 23:05',
  'demo.diary3.title': 'すべての気持ちを世界へ叫ばなくていい夜',
  'demo.diary3.content':
    '騒がしいタイムラインを眺めるほど心は遠のくけれど、眠る前の五分間に紙の上へひと文字ずつ思いを下ろすと、不思議と呼吸が整ってくる。今夜この言葉に出会ったあなたにも、静かな眠りが訪れますように。',

  // Diary Card
  'card.editedSuffix': '（編集済み）',
  'card.incomingGlimmer': 'あなたの日記に反応しました',
  'card.unlockedChat': 'チャットを開く',
  'card.editBtn': '✎ 編集',
  'card.reportBtn': '通報',
  'card.blockBtn': 'ブロック',
  'card.sendReactionPrompt': 'あたたかい想いを届ける',
  'card.reactedPrefix': '送信済み · {reaction}',
  'card.receivedReactions': '届いた想い：',
  'card.inlineEditTitle':
    '今日の日記を編集（日記を書く・マイノートと同期されます）',
  'card.inlineEditMood': '気分タグ',
  'card.inlineEditTitlePlaceholder': '日記のタイトルを入力…',
  'card.inlineEditContentPlaceholder': '今日の静かな想いをつづる…',
  'card.inlineEditTitleRequired': 'タイトルを入力してください。',
  'card.inlineEditContentRequired': '本文を入力してください。',
  'card.cancel': 'キャンセル',
  'card.saveEdit': '変更を保存',

  // Glimmer Companion Widget
  'companion.sectionTitle': 'ともしびの仲間',
  'companion.sectionSubtitle': '解放された仲間は机や窓辺の背景イラストに登場します',
  'companion.mobileStripAria': '解放済みのともしびの仲間',
  'companion.diariesLabel': '日記 {count} 件',
  'companion.stageLabel': '段階 {stage}',
  'companion.currentStageBadge': '現在',
  'companion.lockedBadge': '未解放',
  'companion.unlockedBadge': '解放済み',
  'companion.unlockRule1': '0〜5件',
  'companion.unlockRule2': '6〜11件',
  'companion.unlockRule3': '12件以上',
  'companion.stage1Name': '幼児期',
  'companion.stage2Name': '成長期',
  'companion.stage3Name': '成人期',
  'companion.guestHint':
    '未ログイン時はすべての仲間がロックされています。ログインして条件を満たすと背景の机や窓辺に現れます。',
  'companion.guestLockPrefix': 'ログインが必要です · ',
  'companion.prince.lockRule':
    'ログインして日記を3件以上書くと解放されます（現在：{current} / 3 件）',
  'companion.fox.lockRule':
    'ログインして「心のつながり」で2人以上と会話すると解放されます（現在：{current} / 2 人）',
  'companion.rose.lockRule':
    'ログインして10件以上の日記に「あたたかい反応」を送ると解放されます（現在：{current} / 10 件）',
  'companion.memberHintNext':
    '「{nextStage}」まであと {remaining} 件の日記',
  'companion.memberHintMax': '最高成長段階に到達しました',
  'companion.prince.name': '星の王子さま',
  'companion.prince.role': 'B612の点灯人',
  'companion.prince.stage1':
    '「小さな気持ちでも紙に書き留めれば、どんなに静かな夜にも、きみだけの星がひとつ灯るんだよ。」',
  'companion.prince.stage2':
    '「ぼくは毎晩、きみの綴ったことばの草原を見にくるんだ。自分のために灯りをともしてくれてありがとう。」',
  'companion.prince.stage3':
    '「自分の日々にそっと耳を澄ませたとき、夜空ぜんぶが紙のインクみたいにやさしく応えてくれるよ。」',
  'companion.rose.name': 'バラの花',
  'companion.rose.role': 'ガラス覆いの微香',
  'companion.rose.stage1':
    '「今日が少し不器用だったからって隠れないで。その小さな想い、まずは静かなページに預けてみて。」',
  'companion.rose.stage2':
    '「あなたが自分のことばに水を注ぐその数分間が、大切に想われる心地よさを思い出させてくれるわ。」',
  'companion.rose.stage3':
    '「あなたが自分の物語にかけたゆっくりとした時間こそが、この何気ないノートをかけがえのないものにするの。」',
  'companion.fox.name': 'キツネ',
  'companion.fox.role': '麦畑の聞き手',
  'companion.fox.stage1':
    '「誰かにすぐ分かってもらおうと急がなくていい。まずは同じ午後に座って、ひと行だけ書いてみよう。」',
  'companion.fox.stage2':
    '「きみがここへ帰ってくる日が増えたね。金色の麦の穂も、きみの息づかいと足音を覚えはじめたよ。」',
  'companion.fox.stage3':
    '「本当に大切な心は目に見えないけれど、正直なことばのあいだでは、もう静かな灯り同士が懐きあっているんだ。」',

  // No-Login Glimmer Note Card
  'glimmerNote.title': 'ログイン不要・微光メモカード',
  'glimmerNote.subtitle':
    'ログインせずに、心に残ったひとことを正方形のカードにして保存・共有できます。',
  'glimmerNote.defaultQuote': 'SNSに流したくない想いは、静かな紙のあいだに。',
  'glimmerNote.inputAriaLabel': 'カードにする短いことばを入力（45文字まで）',
  'glimmerNote.generateBtn': 'カードを作成',
  'glimmerNote.generatingBtn': '作成中…',
  'glimmerNote.downloadBtn': 'PNG を保存',
  'glimmerNote.previewAlt': '紙間微光メモカードのプレビュー',
  'glimmerNote.previewReady':
    '1080×1080 の正方形カードが完成しました。上の「PNG を保存」からダウンロードできます。',
  'glimmerNote.guestSaveLink':
    'この想いを日記としてずっと残しませんか？ログイン / 新規登録 →',
  'glimmerNote.memberSaveLink':
    '今日の日記をしっかり綴ってクラウドに保存しますか？日記を書く →',
  'glimmerNote.canvasTitle': '紙間微光｜ともしびメモ',
  'glimmerNote.canvasError':
    'キャンバスを初期化できませんでした。別のブラウザでお試しください。',
  'glimmerNote.genericError':
    'カードの作成中にエラーが発生しました。もう一度お試しください。',

  // Install & Platform Guides
  'apk.buttonLabel': '📱 Android アプリ (APK) を入手',
  'apk.helperText':
    'ダウンロード後にファイルを開き、提供元不明アプリのインストールを許可すると全画面で使えます。',
  'iosGuide.title': 'iPhone ホーム画面に追加（PWA）ガイド',
  'iosGuide.collapse': '閉じる',
  'iosGuide.expand': '手順を見る',
  'iosGuide.step1Pre': 'iPhone の ',
  'iosGuide.step1Safari': 'Safari ブラウザ',
  'iosGuide.step1Mid': ' で次を開く：',
  'iosGuide.step2Pre': '画面下の ',
  'iosGuide.step2Share': '共有',
  'iosGuide.step2Post': ' アイコン（四角に上向き矢印）をタップします。',
  'iosGuide.step3Pre': '下にスクロールして ',
  'iosGuide.step3AddHome': 'ホーム画面に追加',
  'iosGuide.step3Mid': ' を選び、右上の ',
  'iosGuide.step3Add': '「追加」',
  'iosGuide.step3Post': ' を押すと、ホーム画面から全画面で開けます。',
  'pwa.compactBtn': 'ホームに追加',
  'pwa.cardTitle': '紙間微光をホーム画面に追加',
  'pwa.cardSubtitle':
    '独立したウィンドウで開いて、より静かで純粋な執筆時間を。',
  'pwa.cardBtn': 'アプリを追加',
  'pwa.iosTitle': 'iPhone / iPad ホーム画面に追加',
  'pwa.iosGotIt': 'わかりました',
  'pwa.desktopBtn': 'PC版をインストール',
  'pwa.desktopCardTitle': '紙間微光 デスクトップ版',
  'pwa.desktopCardSubtitle':
    'ブラウザのタブを離れ、静かな専用ウィンドウで集中して執筆できます。',
  'pwa.desktopInstalledBadge': 'デスクトップアプリで起動中',
  'pwa.desktopModalTitle': 'デスクトップ版インストール案内',
  'pwa.desktopModalIntro':
    '自動ウィンドウが表示されない場合（導入済みまたは非対応ブラウザ）は、以下の手順をお試しください：',
  'pwa.desktopBarHint': 'アドレスバー右端のアイコン',
  'pwa.desktopMenuHint': '右上メニュー → アプリとして導入',
  'pwa.desktopStep1':
    'ブラウザのアドレスバー右端にある「インストール」または「アプリで開く」アイコンをクリックします。',
  'pwa.desktopStep2':
    'または右上のメニュー（⋮ / ⋯）→「アプリ」または「キャスト、保存、共有」→「このサイトをアプリとしてインストール」を選択します。',
  'pwa.desktopStep3':
    'すでに導入済みの場合は、デスクトップやスタートメニュー、Dock から専用アプリとして開けます。',
  'pwa.desktopGotIt': 'わかりました',

  // Write Diary & Guest Local Mode
  'write.ariaLabel': '今日の日記を書く',
  'write.guestNotice':
    'ゲスト保存モード：日記はこの端末に一時保存され、ログインまたは新規登録後にアカウントへ自動統合されます。',
  'write.guestSignInBtn': 'ログインして統合',
  'write.guestCountBadge': '端末保存 {count} 件',
  'write.titleCreate': '今日の日記を書く',
  'write.titleEdit': '今日の日記を編集',
  'write.subtitleMember':
    '{date} · 1日1件まで投稿でき、当日はいつでも編集できます',
  'write.subtitleGuest':
    '{date} · 未ログイン時は端末に一時保存され、ログイン後に自動統合されます',
  'write.changePrompt': '別のヒント',
  'write.promptPrefix': 'ヒント：',
  'write.moodLabel': '今日の気分タグ',
  'write.titleLabel': '日記のタイトル',
  'write.titlePlaceholder': '今日のひとことタイトル…',
  'write.contentLabel': '日記の本文',
  'write.contentPlaceholder': '今日言えなかった想いを、静かに紙の上へ…',
  'write.errorTitle': '今日の日記のタイトルを入力してください。',
  'write.errorContent': '今日のことばを少しだけ書いてみてください。',
  'write.updatedCloudNotice': '今日の日記を更新し、クラウドへ同期しました。',
  'write.guestSavedNotice':
    '日記を端末に一時保存しました（計 {count} 件）。ログインまたは新規登録後にアカウントへ自動統合されます。',
  'write.submitUpdate': '今日の編集を保存',
  'write.submitPublishMember': '今日の日記を投稿',
  'write.submitPublishGuest': '端末に日記を保存',
  'write.viewLocalNotebook': 'マイノートで確認 →',

  // Guest Local Notebook & Auto-Merge Feedback
  'notebook.guestLocalTitle': '未統合のローカル日記（{count}）',
  'notebook.guestLocalHint':
    '以下の日記は現在このブラウザに一時保存されています。ログインまたは新規登録すると自動的にアカウントへ統合され、ともしびの仲間の進捗に反映されます。',
  'notebook.guestAuthorLabel': 'ゲスト端末保存',
  'sync.guestMergedSuccess':
    '以前に作成した {count} 件のローカル日記をアカウントへ統合し、ともしびの仲間の進捗を更新しました。',
  'sync.guestMergeCloudError':
    'クラウドへの統合時にエラーが発生しました（{error}）。{count} 件のローカル日記は削除せず保持しています。時間をおいて「今すぐ同期」をお試しください。',
  'sync.cloudErrorPreserveLocal': '{error}（ローカルデータは安全に保持されています）',

  // First-Visit Welcome Hint Card
  'welcome.ariaLabel': 'はじめての方へのガイド',
  'welcome.title': 'はじめての方へ',
  'welcome.body': '日記を3つ書くと、B612の星の王子さまがそばで寄り添ってくれます。',
  'welcome.startWriteBtn': '日記を書く',
  'welcome.dismissBtn': 'わかりました',
  'welcome.replayLink': 'はじめの案内を見る',
};

export const translations: Record<
  Language,
  Partial<Record<TranslationKey, string>>
> = {
  'zh-TW': zhTW,
  en,
  ja,
};
