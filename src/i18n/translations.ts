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
  'hero.headline': '有些心事，不必發在限動。留給安靜的紙頁，和懂的人。',
  'hero.sub': '在這裡寫日記、讀別人的日常，收到的不是按讚與留言，而是四種溫柔回應。訪客可先讀 3 篇公開日記，免登入也能做微光便利貼。',
  'hero.startWrite': '開始寫第一篇',
  'hero.reactionTitle': '沒有按讚，也沒有留言',
  'hero.reactionSub': '只有暖心拍拍、深深共鳴、替你加油、會心一笑——被溫柔回應，而不是被評論。',
  'app.signIn': '登入帳號',
  'app.langSwitcherLabel': '切換介面語言',
  'app.footerBrand': '紙間微光 Paper Glimmer',
  'app.privacyPolicy': '隱私權政策',
  'app.footerTrustNote':
    '本網站支援免登入體驗、不蒐集敏感個資，由獨立開發者溫柔維護，請安心使用。',
  'app.closeAlert': '關閉提示',
  'app.anonymousPenpal': '匿名筆友',
  'app.supabaseMissingEnv': '尚未設定 Supabase 環境變數（{diagnostic}）。',
  'app.supabaseNotConfigured': '尚未設定 Supabase 連線資訊',
  'app.signInFailedFallback': '登入連線失敗，請稍後再試。',
  'app.signUpVerifyEmailNotice':
    '註冊成功！請至信箱點擊驗證信完成啟用後再登入。',
  'app.signUpFailedFallback': '註冊連線失敗，請稍後再試。',
  'app.envDetected': '已偵測',
  'app.envMissing': '未偵測',
  'app.envInvalidUrl': '；偵測到的 URL 格式無效（需為 https:// 開頭）',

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
  'wall.toChatPrefix': '想跟寫字的人聊聊？',
  'wall.toChatSub': '山坡上有間聊天室，不用註冊，推門就能坐下來。',
  'wall.toChatLink': '去山坡上的聊天室',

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
  'card.untitledDiary': '無題日記',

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
  'companion.dewBubble.dismissAria': '收合夥伴短句',
  'companion.dewBubble.prince.平靜':
    '「平靜的夜晚像一本剛翻開的書，我幫你把這點安穩收在星光下。」',
  'companion.dewBubble.prince.微光':
    '「接住這滴微光啦！你的文字讓 B612 的小星星又多亮了一分。」',
  'companion.dewBubble.prince.低潮':
    '「心事重的時候不用急著發光，我會坐在這裡，陪你等烏雲慢慢散開。」',
  'companion.dewBubble.prince.思考':
    '「你思考的樣子很溫柔呢，那些還沒找到答案的問題，先交給夜風吧。」',
  'companion.dewBubble.rose.暖心拍拍':
    '「收到你的暖心拍拍囉，這份溫柔一定能輕輕落在對方肩上。」',
  'companion.dewBubble.rose.深深共鳴':
    '「哇，兩顆心靠得好近呢，謝謝你替這頁紙添上一抹共鳴的餘香。」',
  'companion.dewBubble.rose.替你加油':
    '「這滴為別人加油的露水亮晶晶的，也把一點勇氣留給今天的自己吧。」',
  'companion.dewBubble.rose.會心一笑':
    '「就像玻璃罩裡多了一道晨光，你的微笑讓字句都暖了起來。」',
  'companion.dewBubble.fox.tame':
    '「你願意花時間走近，這片麥田正一點一點記住你的溫度。」',

  // Fox Taming Ritual
  'foxTame.sectionTitle': '小狐狸的馴服儀式',
  'foxTame.sectionDesc':
    '在這裡選擇一位筆友作為「馴服對象」，每一次寫信問候或坐近一點，都會讓小狐狸慢慢向你走近。',
  'foxTame.noConnections':
    '先與筆友互相送出微光開啟對話，就能選擇你的馴服對象。',
  'foxTame.currentPartnerLabel': '目前的馴服對象',
  'foxTame.noneSelected': '尚未選擇馴服對象',
  'foxTame.selectPrompt': '從下方挑選一位筆友，開始安靜的馴服儀式。',
  'foxTame.chooseBtn': '設為馴服對象',
  'foxTame.selectedBadge': '馴服對象',
  'foxTame.sitCloserBtn': '今日坐近一點',
  'foxTame.satCloserDoneBtn': '今日已安靜陪伴',
  'foxTame.changePartnerHint':
    '可隨時更換對象，與每位筆友累積的陪伴時刻都會保留。',
  'foxTame.cardSubLabel': '馴服狀態',
  'foxTame.stage0Name': '遙望麥田',
  'foxTame.stage1Name': '初靠近',
  'foxTame.stage2Name': '更靠近',
  'foxTame.stage3Name': '並肩陪伴',
  'foxTame.stage0Quote':
    '「如果你要馴服我，我們先從在同一個遠處彼此張望開始吧。」',
  'foxTame.stage1Quote':
    '「今天比昨天更近了一點。原來願意花時間停留，就是馴服的開始。」',
  'foxTame.stage2Quote':
    '「常在差不多的時刻看見你的問候，我的心也悄悄向你傾了一點。」',
  'foxTame.stage3Quote':
    '「正是你花在我們身上的時間，讓我們成為彼此世界裡並肩同坐的微光。」',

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
  'glimmerNote.errorMinLength':
    '請先輸入至少 {min} 個字（不含前後空白與換行），再製作微光便利貼。',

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
  'write.submittingBtn': '送出中…',
  'write.viewLocalNotebook': '前往我的本子查看 →',
  'write.prompt1': '今天有哪個瞬間讓你覺得被療癒了？',
  'write.prompt2': '如果把今天的心情折成一張信紙，你想對誰說些什麼？',
  'write.prompt3': '最近一次停下腳步好好呼吸，是在什麼樣的場景裡？',
  'write.prompt4': '有沒有一個微小的日常習慣，悄悄撐住了這陣子的你？',
  'write.prompt5': '此刻窗外的光線或天氣，讓你聯想到了什麼記憶？',
  'write.prompt6': '寫一件今天雖然有點遺憾，但仍想溫柔看待的小事。',
  'validation.minContentLength': '內容去除前後空白後至少需要 {min} 個字喔。',
  'validation.cooldownActive': '送出太快了，請稍候一下再試。',

  // Guest Local Notebook & Auto-Merge Feedback
  'notebook.guestLocalTitle': '尚未合併的本機日記（{count}）',
  'notebook.guestLocalHint':
    '以下日記目前暫存於此瀏覽器。完成註冊或登入後，將自動合併寫入您的帳號並納入微光夥伴計算。',
  'notebook.guestAuthorLabel': '訪客本機日記',
  'notebook.ariaLabel': '我的本子',
  'notebook.cloudTitle': '雲端同步我的本子',
  'notebook.cloudDesc':
    '登入或註冊帳號後，你的日記、微光夥伴成長天數與心意連結將安全同步至雲端。',
  'notebook.supabaseSetupError':
    '尚未完成 Supabase 環境變數設定（{diagnostic}）。請確認已設定 VITE_SUPABASE_URL 與 VITE_SUPABASE_ANON_KEY。',
  'notebook.writingDaysBadge': '書寫 {days} 天',
  'notebook.editProfileBtn': '編輯檔案',
  'notebook.nicknameField': '筆友暱稱',
  'notebook.bioField': '一句自我介紹',
  'notebook.bioPlaceholder': '寫一句描述自己日常的話…',
  'notebook.saveBtn': '儲存',
  'notebook.defaultBio': '在霧氣與茶香之間，安靜記錄每個日常微光。',
  'notebook.syncingBtn': '同步中…',
  'notebook.syncNowBtn': '立即雲端同步',
  'notebook.signOutBtn': '登出帳號',
  'notebook.myDiariesTitle': '我寫下的日記（{count}）',
  'notebook.emptyDiaries': '這本子裡還沒有日記，去「寫日記」留下第一頁吧。',
  'notebook.blockedTitle': '已封鎖名單（{count}）',
  'notebook.unblockBtn': '解除封鎖',

  'sync.guestMergedSuccess':
    '已為您將先前寫下的 {count} 篇本機日記合併至帳號，微光夥伴進度已同步更新。',
  'sync.guestMergeCloudError':
    '合併寫入雲端時發生錯誤（{error}），已為您完整保留 {count} 篇本機日記不刪除，請稍後點擊「立即雲端同步」重試。',
  'sync.cloudErrorPreserveLocal': '{error}（已為您安全保留本機資料）',
  'sync.cloudReadErrorFallback': '無法讀取雲端資料',
  'sync.publicWallLoadError': '公開日記牆載入失敗：{error}',
  'sync.reactionCloudError': '心意回應雲端寫入未完成：{error}',
  'sync.reactionRefreshError': '重新讀取回應狀態失敗：{error}',
  'sync.publishCloudError': '日記發布雲端同步失敗：{error}',
  'sync.updateCloudError': '日記修改雲端同步失敗：{error}',
  'sync.messageSendError': '訊息送出失敗：{error}',
  'sync.dailyLimitError':
    '今天已經發布過一篇日記了，每日限發布一篇，當日仍可直接修改內容。',
  'sync.syncedUploadedNotice':
    '已將 {uploaded} 篇本機日記上傳並完成雲端同步（共 {total} 篇）',
  'sync.syncedAllNotice': '已完成雲端同步（共 {total} 篇個人日記）',
  'sync.errLoadPublicWall': '無法讀取公開日記牆',
  'sync.errSyncSupabase': '同步 Supabase 資料時發生錯誤',
  'sync.errUpdateProfile': '無法更新個人檔案',
  'sync.errUpsertDiary': '無法寫入日記至 Supabase',
  'sync.errSaveDiaryCloud': '無法儲存日記到雲端',
  'sync.errUpdateDiaryCloud': '無法更新雲端日記',
  'sync.errReactionRls':
    '權限不足，無法寫入雲端心意回應（請確認資料表 RLS 政策）。',
  'sync.errReactionDuplicate':
    '雲端已存在同一組心意回應紀錄，請重新整理後再試一次。',
  'sync.errUpdateReaction': '無法更新心意回應',
  'sync.errWriteReactionCloud': '無法寫入心意回應至雲端',
  'sync.errSyncReaction': '無法同步心意回應',
  'sync.errSendMessageCloud': '無法寄出雲端訊息',

  // Auth Modal
  'auth.titleSignIn': '回到紙間微光',
  'auth.titleSignUp': '建立你的紙間帳號',
  'auth.descSignIn': '登入後即可完整瀏覽日記牆、寫下心情並送出微光回應。',
  'auth.descSignUp': '只需電子信箱即可加入，所有心事都在安靜的紙頁之間。',
  'auth.closeAria': '關閉登入視窗',
  'auth.tabSignIn': '登入帳號',
  'auth.tabSignUp': '註冊新帳號',
  'auth.nicknameLabel': '筆友暱稱（選填）',
  'auth.nicknamePlaceholder': '例如：月下茶席',
  'auth.emailLabel': '電子信箱',
  'auth.passwordLabel': '密碼（至少 6 碼）',
  'auth.errorInvalidEmail': '請輸入有效的電子信箱。',
  'auth.errorShortPassword': '密碼至少需 6 個字元。',
  'auth.busyBtn': '處理中…',
  'auth.submitSignIn': '登入並同步日記',
  'auth.submitSignUp': '註冊並加入',
  'auth.privacyPre': '繼續即表示同意我們的',
  'auth.privacyPost': '，我們不會公開顯示你的信箱。',

  // Connections Tab
  'connections.ariaLabel': '心意連結',
  'connections.chatAriaLabel': '專屬對話空間',
  'connections.backAria': '返回心意連結列表',
  'connections.unlockedAt': '{time} 開啟對話',
  'connections.contextTitle': '彼此留下的微光印記',
  'connections.rereadDiary': '重讀對方日記',
  'connections.contextSummary':
    '對方對你的〈{myTitle}〉送出「{theirReaction}」；你對〈{theirTitle}〉送出「{myReaction}」。',
  'connections.emptyMessages': '你們已經交換了微光，寫下第一句安靜的問候吧。',
  'connections.messagePlaceholder': '寫一句溫暖的訊息…',
  'connections.sendAria': '送出訊息',
  'connections.incomingTitle': '收到的微光回應',
  'connections.incomingEmpty':
    '目前沒有待回應的微光。寫下日記並對有共鳴的文章送出回應，就有機會開啟一對一對話。',
  'connections.sentReactionPrefix': '送出了 {reaction}',
  'connections.incomingDiaryMeta': '給你的〈{title}〉 · {time}',
  'connections.readTheirDiary': '去讀他的日記',
  'connections.partnersTitle': '已開啟的一對一筆友',
  'connections.partnersEmpty':
    '尚未解鎖雙向對話。當你與某位作者彼此送出心意回應後，這裡會為你們保留專屬的書信對話空間。',
  'connections.resonatedFrom': '因〈{title}〉產生共鳴',

  // Unlock Banner
  'unlockBanner.title': '你與「{name}」互相送出了微光回應',
  'unlockBanner.subtitle': '已開啟安靜的一對一對話空間',
  'unlockBanner.goChat': '前往對話',

  // Safety Modals & Feedback
  'safety.reason1': '垃圾廣告或推銷內容',
  'safety.reason2': '騷擾、攻擊或不友善言論',
  'safety.reason3': '涉及自傷或危險內容',
  'safety.reason4': '其他不適當的內容',
  'safety.reportTitle': '檢舉「{name}」的內容',
  'safety.closeReportAria': '關閉檢舉視窗',
  'safety.reportReasonLabel': '檢舉原因',
  'safety.reportDetailsLabel': '補充說明（選填）',
  'safety.reportDetailsPlaceholder': '簡述令你感到不適的地方…',
  'safety.submitReport': '送出檢舉',
  'safety.blockTitle': '確定封鎖「{name}」？',
  'safety.closeBlockAria': '關閉封鎖確認',
  'safety.blockDesc':
    '封鎖後將立刻隱藏對方的所有公開日記與心意對話，之後也可隨時於「我的本子」解除封鎖。',
  'safety.confirmBlock': '確認封鎖',
  'safety.reportSubmittedNotice': '已收到您的檢舉，我們將儘快處理',
  'safety.blockedNotice': '已封鎖「{name}」，已隱藏其所有日記與對話。',
  'safety.unblockedNotice':
    '已將「{name}」移出封鎖名單，已恢復顯示其日記與對話。',

  // Privacy Policy Page
  'privacy.backHome': '返回首頁',
  'privacy.title': '隱私權政策',
  'privacy.s1Title': '1. 我們如何保護你的心事與資料',
  'privacy.s1Body':
    '《紙間微光 Paper Glimmer》支援免登入試閱與「微光便利貼」圖卡生成，訪客體驗期間不會蒐集你的電子郵件或身分資訊。',
  'privacy.s2Title': '2. 帳號與日記資料用途',
  'privacy.s2Body':
    '若你選擇註冊帳號，我們僅透過 Supabase 安全儲存你的電子信箱（用於登入驗證，不會對其他使用者公開）、筆友暱稱、日記內容與心意回應紀錄。你的資料只用於提供本服務，不會用於行銷或廣告，不會出售，也不會提供給任何第三方。',
  'privacy.s3Title': '3. 本機儲存與語系偏好',
  'privacy.s3Body':
    '介面語系偏好（pg_lang）與登入後的使用者暫存資料僅存於你的瀏覽器 localStorage，並於登出或切換帳號時自動清除異帳號快取。',
  'privacy.s4Title': '4. 封鎖與檢舉機制',
  'privacy.s4Body':
    '當你封鎖特定作者或送出檢舉時，系統會立即隱藏對方的日記與對話，維護安靜且不被打擾的書寫空間。',
  'privacy.s5Title': '5. 你公開的內容與你的權利',
  'privacy.s5Body':
    '出現在公開日記牆上的日記，都是你自己選擇公開的。你隨時可以刪除自己的日記；若想查詢、更正或刪除你的個人資料（包含帳號與信箱），可以與我們聯繫，我們會協助處理。',
  'auth.emailPrivacyNote':
    'Email 只用於帳號驗證與登入，不會挪作行銷，也不會提供給第三方。',

  // Error Boundary
  'errorBoundary.title': '紙間微光暫時無法顯示',
  'errorBoundary.fallbackMessage': '頁面載入時發生未預期的執行錯誤。',
  'errorBoundary.reloadBtn': '重新整理頁面',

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
  'hero.headline': 'Some feelings do not belong in a story. Leave them on quiet paper, for people who understand.',
  'hero.sub': 'Write a diary, read other people\'s everyday moments, and receive four gentle responses instead of likes and comments. Guests can read 3 public diaries first, and make a glimmer note without signing in.',
  'hero.startWrite': 'Write your first entry',
  'hero.reactionTitle': 'No likes. No comments.',
  'hero.reactionSub': 'Just a warm pat, deep resonance, cheering you on, and a knowing smile — responded to gently, never judged.',
  'app.signIn': 'Sign In',
  'app.langSwitcherLabel': 'Switch interface language',
  'app.footerBrand': 'Paper Glimmer · 紙間微光',
  'app.privacyPolicy': 'Privacy Policy',
  'app.footerTrustNote':
    'No sign-up required to explore. No sensitive personal data collected. Maintained with care by an indie developer.',
  'app.closeAlert': 'Dismiss notice',
  'app.anonymousPenpal': 'Anonymous Penpal',
  'app.supabaseMissingEnv':
    'Supabase environment variables are not configured ({diagnostic}).',
  'app.supabaseNotConfigured': 'Supabase connection is not configured.',
  'app.signInFailedFallback': 'Sign-in failed. Please try again later.',
  'app.signUpVerifyEmailNotice':
    'Sign-up successful! Please check your inbox and confirm your email before signing in.',
  'app.signUpFailedFallback': 'Sign-up failed. Please try again later.',
  'app.envDetected': 'detected',
  'app.envMissing': 'missing',
  'app.envInvalidUrl': '; invalid URL format (must start with https://)',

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
  'wall.toChatPrefix': 'Want to talk with the writers?',
  'wall.toChatSub': 'There is a chat room on the hill — no sign-up, just walk in and sit down.',
  'wall.toChatLink': 'Go to the chat room on the hill',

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
  'card.untitledDiary': 'Untitled Diary',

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
  'companion.dewBubble.dismissAria': 'Dismiss companion note',
  'companion.dewBubble.prince.平靜':
    '"A calm evening feels like a freshly opened page. I will keep this stillness safe under starlight."',
  'companion.dewBubble.prince.微光':
    '"Caught your drop of glimmer! Your words just made a tiny star on B612 shine a little brighter."',
  'companion.dewBubble.prince.低潮':
    '"You don’t have to shine on heavy days. I will sit right here with you until the clouds drift by."',
  'companion.dewBubble.prince.思考':
    '"Your quiet reflections are gentle—let the night breeze hold the questions still seeking answers."',
  'companion.dewBubble.rose.暖心拍拍':
    '"I caught your warm pat—that quiet kindness will surely rest gently on their shoulder."',
  'companion.dewBubble.rose.深深共鳴':
    '"Two hearts just drew closer. Thank you for leaving a lasting scent of resonance on this page."',
  'companion.dewBubble.rose.替你加油':
    '"That cheering dewdrop sparkles softly—remember to save a little of that courage for yourself too."',
  'companion.dewBubble.rose.會心一笑':
    '"Like morning light touching the glass dome, your warm smile softened every word."',
  'companion.dewBubble.fox.tame':
    '"Because you take time to draw near, this wheat field is gently remembering your warmth."',

  // Fox Taming Ritual
  'foxTame.sectionTitle': 'Fox Taming Ritual',
  'foxTame.sectionDesc':
    'Choose a penpal as your taming partner—every message and quiet visit brings the Fox a step closer.',
  'foxTame.noConnections':
    'Unlock a 1-on-1 chat with a penpal first to choose your taming partner.',
  'foxTame.currentPartnerLabel': 'Taming Partner',
  'foxTame.noneSelected': 'No partner selected yet',
  'foxTame.selectPrompt':
    'Pick an unlocked penpal below to begin your quiet taming ritual.',
  'foxTame.chooseBtn': 'Choose to Tame',
  'foxTame.selectedBadge': 'Taming Partner',
  'foxTame.sitCloserBtn': 'Sit a Little Closer Today',
  'foxTame.satCloserDoneBtn': 'Sat Closer Today',
  'foxTame.changePartnerHint':
    'You can switch partners anytime—your quiet steps with each penpal stay saved.',
  'foxTame.cardSubLabel': 'Taming Closeness',
  'foxTame.stage0Name': 'Watching Afar',
  'foxTame.stage1Name': 'First Approach',
  'foxTame.stage2Name': 'Drawing Closer',
  'foxTame.stage3Name': 'Side by Side',
  'foxTame.stage0Quote':
    '"If you wish to tame me, let us begin by quietly noticing each other across the wheat."',
  'foxTame.stage1Quote':
    '"A step closer than yesterday. Taking time to linger is how taming truly begins."',
  'foxTame.stage2Quote':
    '"Hearing from you around this hour makes my heart lean a little closer toward yours."',
  'foxTame.stage3Quote':
    '"It is the time you gave to us that makes our companionship a quiet glimmer side by side."',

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
  'glimmerNote.errorMinLength':
    'Please enter at least {min} characters (excluding spaces) before generating your card.',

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
  'write.submittingBtn': 'Saving…',
  'write.viewLocalNotebook': 'View in My Notebook →',
  'write.prompt1': 'What small moment today made you feel gently comforted?',
  'write.prompt2':
    'If you folded today’s feelings into a letter, who would you write to and what would you say?',
  'write.prompt3':
    'When was the last time you paused to take a slow, quiet breath, and where were you?',
  'write.prompt4':
    'Is there a small daily ritual that has quietly been holding you steady lately?',
  'write.prompt5':
    'What memory does the light or weather outside your window remind you of right now?',
  'write.prompt6':
    'Write about one small regret from today that you still want to hold gently.',
  'validation.minContentLength':
    'Please write at least {min} characters (excluding leading/trailing spaces).',
  'validation.cooldownActive':
    'You are submitting too quickly—please wait a moment and try again.',

  // Guest Local Notebook & Auto-Merge Feedback
  'notebook.guestLocalTitle': 'Local Guest Diaries ({count})',
  'notebook.guestLocalHint':
    'These entries are currently stored in this browser. When you sign in or register, they will merge automatically into your account and count toward companion progress.',
  'notebook.guestAuthorLabel': 'Guest Local Entry',
  'notebook.ariaLabel': 'My Notebook',
  'notebook.cloudTitle': 'Cloud Sync My Notebook',
  'notebook.cloudDesc':
    'Sign in or register to safely sync your diaries, companion progress, and glimmer links across devices.',
  'notebook.supabaseSetupError':
    'Supabase environment variables are not configured ({diagnostic}). Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.',
  'notebook.writingDaysBadge': '{days} writing days',
  'notebook.editProfileBtn': 'Edit Profile',
  'notebook.nicknameField': 'Penpal Nickname',
  'notebook.bioField': 'Short Bio',
  'notebook.bioPlaceholder': 'Write a quiet line about your days…',
  'notebook.saveBtn': 'Save',
  'notebook.defaultBio':
    'Quietly capturing daily glimmers between morning mist and warm tea.',
  'notebook.syncingBtn': 'Syncing…',
  'notebook.syncNowBtn': 'Sync Now',
  'notebook.signOutBtn': 'Sign Out',
  'notebook.myDiariesTitle': 'My Diaries ({count})',
  'notebook.emptyDiaries':
    'No diaries in this notebook yet. Go to Write to leave your first page.',
  'notebook.blockedTitle': 'Blocked Writers ({count})',
  'notebook.unblockBtn': 'Unblock',

  'sync.guestMergedSuccess':
    'Merged {count} previously saved local diary entries into your account and updated your companion progress.',
  'sync.guestMergeCloudError':
    'Cloud merge failed ({error}). Your {count} local diary entries are kept safe on this device—please retry with Sync Now later.',
  'sync.cloudErrorPreserveLocal': '{error} (Local data safely preserved)',
  'sync.cloudReadErrorFallback': 'Unable to load cloud data',
  'sync.publicWallLoadError': 'Failed to load public diary wall: {error}',
  'sync.reactionCloudError': 'Could not save reaction to cloud: {error}',
  'sync.reactionRefreshError': 'Failed to refresh reaction status: {error}',
  'sync.publishCloudError': 'Failed to sync published diary to cloud: {error}',
  'sync.updateCloudError': 'Failed to sync diary edit to cloud: {error}',
  'sync.messageSendError': 'Failed to send message: {error}',
  'sync.dailyLimitError':
    'You have already published today’s diary (1 entry per day). You can still edit today’s entry directly.',
  'sync.syncedUploadedNotice':
    'Uploaded {uploaded} local diary entries and synced to cloud ({total} total).',
  'sync.syncedAllNotice': 'Cloud sync complete ({total} personal diaries).',
  'sync.errLoadPublicWall': 'Unable to load public diary wall',
  'sync.errSyncSupabase': 'Error syncing data with Supabase',
  'sync.errUpdateProfile': 'Unable to update profile',
  'sync.errUpsertDiary': 'Unable to save diary to Supabase',
  'sync.errSaveDiaryCloud': 'Unable to save diary to cloud',
  'sync.errUpdateDiaryCloud': 'Unable to update cloud diary',
  'sync.errReactionRls':
    'Permission denied while saving reaction to cloud (check RLS policies).',
  'sync.errReactionDuplicate':
    'A reaction record already exists in the cloud. Please refresh and try again.',
  'sync.errUpdateReaction': 'Unable to update reaction',
  'sync.errWriteReactionCloud': 'Unable to write reaction to cloud',
  'sync.errSyncReaction': 'Unable to sync reaction',
  'sync.errSendMessageCloud': 'Unable to send message to cloud',

  // Auth Modal
  'auth.titleSignIn': 'Welcome Back',
  'auth.titleSignUp': 'Create Your Account',
  'auth.descSignIn':
    'Sign in to read the full diary wall, write your reflections, and send warm glimmers.',
  'auth.descSignUp':
    'Join with just your email—keep your quiet thoughts safely between calm pages.',
  'auth.closeAria': 'Close sign-in modal',
  'auth.tabSignIn': 'Sign In',
  'auth.tabSignUp': 'Sign Up',
  'auth.nicknameLabel': 'Penpal Nickname (optional)',
  'auth.nicknamePlaceholder': 'e.g. Moonlit Tea',
  'auth.emailLabel': 'Email',
  'auth.passwordLabel': 'Password (min. 6 characters)',
  'auth.errorInvalidEmail': 'Please enter a valid email address.',
  'auth.errorShortPassword': 'Password must be at least 6 characters.',
  'auth.busyBtn': 'Please wait…',
  'auth.submitSignIn': 'Sign In & Sync',
  'auth.submitSignUp': 'Create Account',
  'auth.privacyPre': 'By continuing, you agree to our',
  'auth.privacyPost': '—we never display your email publicly.',

  // Connections Tab
  'connections.ariaLabel': 'Glimmer Links',
  'connections.chatAriaLabel': 'Private Chat Space',
  'connections.backAria': 'Back to Glimmer Links',
  'connections.unlockedAt': 'Unlocked {time}',
  'connections.contextTitle': 'Shared Glimmer Moments',
  'connections.rereadDiary': 'Re-read Diary',
  'connections.contextSummary':
    'They sent “{theirReaction}” to “{myTitle}”; you sent “{myReaction}” to “{theirTitle}”.',
  'connections.emptyMessages':
    'You’ve exchanged a quiet glimmer—write your first gentle hello.',
  'connections.messagePlaceholder': 'Write a warm message…',
  'connections.sendAria': 'Send message',
  'connections.incomingTitle': 'Incoming Glimmers',
  'connections.incomingEmpty':
    'No pending glimmers yet. Write a diary and react to entries that resonate with you to unlock 1-on-1 chats.',
  'connections.sentReactionPrefix': 'sent {reaction}',
  'connections.incomingDiaryMeta': 'For your “{title}” · {time}',
  'connections.readTheirDiary': 'Read Their Diary',
  'connections.partnersTitle': 'Unlocked 1-on-1 Penpals',
  'connections.partnersEmpty':
    'No mutual chats unlocked yet. When you and another writer both react to each other’s diaries, a private space opens here.',
  'connections.resonatedFrom': 'Connected through “{title}”',

  // Unlock Banner
  'unlockBanner.title': 'You and “{name}” exchanged warm glimmers',
  'unlockBanner.subtitle': 'A quiet 1-on-1 chat space is now open',
  'unlockBanner.goChat': 'Open Chat',

  // Safety Modals & Feedback
  'safety.reason1': 'Spam or promotional content',
  'safety.reason2': 'Harassment, hostility, or unkind remarks',
  'safety.reason3': 'Self-harm or dangerous content',
  'safety.reason4': 'Other inappropriate content',
  'safety.reportTitle': 'Report content from “{name}”',
  'safety.closeReportAria': 'Close report modal',
  'safety.reportReasonLabel': 'Reason for reporting',
  'safety.reportDetailsLabel': 'Additional details (optional)',
  'safety.reportDetailsPlaceholder':
    'Briefly describe what made you uncomfortable…',
  'safety.submitReport': 'Submit Report',
  'safety.blockTitle': 'Block “{name}”?',
  'safety.closeBlockAria': 'Close block confirmation',
  'safety.blockDesc':
    'All of their public diaries and chats will be hidden immediately. You can unblock them anytime in My Notebook.',
  'safety.confirmBlock': 'Confirm Block',
  'safety.reportSubmittedNotice':
    'Thank you—your report has been received and will be reviewed shortly.',
  'safety.blockedNotice':
    'Blocked “{name}”. All their diaries and chats are now hidden.',
  'safety.unblockedNotice':
    'Unblocked “{name}”. Their diaries and chats are visible again.',

  // Privacy Policy Page
  'privacy.backHome': 'Back Home',
  'privacy.title': 'Privacy Policy',
  'privacy.s1Title': '1. How We Protect Your Thoughts & Data',
  'privacy.s1Body':
    'Paper Glimmer supports guest reading and Glimmer Note card creation without signing in. We do not collect your email or identity during guest browsing.',
  'privacy.s2Title': '2. Account & Diary Data Usage',
  'privacy.s2Body':
    'If you choose to register, we securely store only your email via Supabase (used for authentication and never shown publicly), penpal nickname, diary entries, and reaction records. Your data is used only to provide this service — never for marketing or advertising, never sold, and never shared with any third party.',
  'privacy.s3Title': '3. Local Storage & Language Preferences',
  'privacy.s3Body':
    'Your language preference (pg_lang) and signed-in session caches are stored only in your browser’s localStorage, and foreign-account caches are cleared automatically on sign-out or account switch.',
  'privacy.s4Title': '4. Blocking & Reporting Safety Tools',
  'privacy.s4Body':
    'When you block a writer or submit a report, their diaries and conversations are hidden immediately to preserve a quiet, respectful writing space.',
  'privacy.s5Title': '5. Content You Publish & Your Rights',
  'privacy.s5Body':
    'Diaries on the public wall are there because you chose to publish them. You can delete your own diaries at any time. If you would like to review, correct, or delete your personal data (including your account and email), please contact us and we will help.',
  'auth.emailPrivacyNote':
    'Your email is used only for account verification and sign-in — never for marketing, and never shared with third parties.',

  // Error Boundary
  'errorBoundary.title': 'Paper Glimmer could not be displayed',
  'errorBoundary.fallbackMessage':
    'An unexpected error occurred while loading the page.',
  'errorBoundary.reloadBtn': 'Reload Page',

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
  'hero.headline': 'ストーリーに載せなくていい気持ちを、静かな紙の上へ。',
  'hero.sub': '日記を書いて、誰かの日常を読んで、いいねやコメントの代わりに四つのやさしい反応を受け取る場所。ゲストは公開日記を3篇まで読め、ログインなしで微光メモも作れます。',
  'hero.startWrite': '最初の一篇を書く',
  'hero.reactionTitle': 'いいねも、コメントもありません',
  'hero.reactionSub': 'あるのは、そっと背中を押す四つの反応だけ。評価されるのではなく、やさしく受け止められる場所です。',
  'app.signIn': 'ログイン',
  'app.langSwitcherLabel': '表示言語を切り替え',
  'app.footerBrand': '紙間微光 Paper Glimmer',
  'app.privacyPolicy': 'プライバシーポリシー',
  'app.footerTrustNote':
    'ログイン不要でお試しいただけます。機密性の高い個人情報は収集せず、個人開発者が丁寧に運営しています。',
  'app.closeAlert': '通知を閉じる',
  'app.anonymousPenpal': '匿名のペンパル',
  'app.supabaseMissingEnv':
    'Supabase の環境変数が設定されていません（{diagnostic}）。',
  'app.supabaseNotConfigured': 'Supabase の接続情報が設定されていません。',
  'app.signInFailedFallback':
    'ログインに失敗しました。しばらくしてからもう一度お試しください。',
  'app.signUpVerifyEmailNotice':
    '登録が完了しました！届いた確認メールのリンクから有効化してからログインしてください。',
  'app.signUpFailedFallback':
    '登録に失敗しました。しばらくしてからもう一度お試しください。',
  'app.envDetected': '検出済み',
  'app.envMissing': '未設定',
  'app.envInvalidUrl': '；URL の形式が正しくありません（https:// で始まる必要があります）',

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
  'wall.toChatPrefix': '書いた人と話してみたい？',
  'wall.toChatSub': '丘の上にチャットルームがあります。登録不要、気軽にどうぞ。',
  'wall.toChatLink': '丘の上のチャットルームへ',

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
  'card.untitledDiary': '無題の日記',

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
  'companion.dewBubble.dismissAria': '仲間のひとことを閉じる',
  'companion.dewBubble.prince.平靜':
    '「おだやかな夜は開いたばかりのページみたいだね。この静けさ、星の下にそっと預かっておくよ。」',
  'companion.dewBubble.prince.微光':
    '「あたたかなしずく、受け取ったよ。きみの言葉でB612の星がまたひとつ明るくなったんだ。」',
  'companion.dewBubble.prince.低潮':
    '「心が重い日に無理して光らなくていいよ。雲が流れていくまで、ここで一緒に座っていよう。」',
  'companion.dewBubble.prince.思考':
    '「思索するきみのまなざしはやさしいね。まだ答えのない問いも、今夜は風に預けておこう。」',
  'companion.dewBubble.rose.暖心拍拍':
    '「そっと寄り添うしずくが届いたわ。そのやさしさはきっと相手の肩にふんわり降り立つわね。」',
  'companion.dewBubble.rose.深深共鳴':
    '「ふたつの心が近づいたみたい。このページに共鳴の余韻を添えてくれてありがとう。」',
  'companion.dewBubble.rose.替你加油':
    '「誰かを応援するしずくがきらりと光ったわ。その勇気、少しだけ今日のあなたにも残しておいてね。」',
  'companion.dewBubble.rose.會心一笑':
    '「ガラス覆いに朝の光が差し込んだみたいに、あなたのほほえみで言葉があたたかくなったわ。」',
  'companion.dewBubble.fox.tame':
    '「時間をかけて歩み寄ってくれるから、麦畑も少しずつきみのぬくもりを覚えていくよ。」',

  // Fox Taming Ritual
  'foxTame.sectionTitle': 'キツネの懐きあう時間',
  'foxTame.sectionDesc':
    'ペンパルからひとり「懐きあう相手」を選ぶと、お便りや日々のひとときに合わせてキツネが少しずつ歩み寄ります。',
  'foxTame.noConnections':
    'ペンパルと1対1の会話をひらくと、懐きあう相手を選べるようになります。',
  'foxTame.currentPartnerLabel': '現在の相手',
  'foxTame.noneSelected': 'まだ相手が選ばれていません',
  'foxTame.selectPrompt':
    '下のペンパルからひとり選んで、静かな懐きあいの時間を始めましょう。',
  'foxTame.chooseBtn': '相手に選ぶ',
  'foxTame.selectedBadge': '懐きあい中',
  'foxTame.sitCloserBtn': '今日は少し近づく',
  'foxTame.satCloserDoneBtn': '今日はそばに座った',
  'foxTame.changePartnerHint':
    '相手はいつでも変更でき、それぞれのペンパルと重ねた歩みはそのまま残ります。',
  'foxTame.cardSubLabel': '懐きあいの距離',
  'foxTame.stage0Name': '麦畑の向こう',
  'foxTame.stage1Name': 'そっと近づく',
  'foxTame.stage2Name': 'もっと近くへ',
  'foxTame.stage3Name': '並んで寄り添う',
  'foxTame.stage0Quote':
    '「もしぼくを懐かせたいなら、まずは少し離れた麦畑から、互いをそっと見守るところから始めよう。」',
  'foxTame.stage1Quote':
    '「昨日より一歩近づけたね。急がず立ち止まって時間をかけることが、懐きあいの始まりなんだ。」',
  'foxTame.stage2Quote':
    '「きみのお便りに触れるたび、ぼくの心も少しずつきみの方へ傾いていくのがわかるよ。」',
  'foxTame.stage3Quote':
    '「きみがかけてくれた時間そのものが、ぼくらを世界でただひとつの、並んで寄り添う灯りにしてくれたんだ。」',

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
  'glimmerNote.errorMinLength':
    'カードを作成するには、前後の空白を除いて {min} 文字以上入力してください。',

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
  'write.submittingBtn': '送信中…',
  'write.viewLocalNotebook': 'マイノートで確認 →',
  'write.prompt1': '今日、ふと心が癒やされた瞬間はありましたか？',
  'write.prompt2':
    '今日の気持ちを便せんに折りたたむなら、誰にどんな言葉を送りたいですか？',
  'write.prompt3':
    '最近、立ち止まってゆっくり深呼吸できたのはどんな場面でしたか？',
  'write.prompt4':
    'このごろのあなたをそっと支えている、小さな毎日の習慣はありますか？',
  'write.prompt5':
    'いま窓の外に見える光や天気から、どんな記憶が思い浮かびますか？',
  'write.prompt6':
    '今日は少し心残りだったけれど、それでもやさしく見つめたい小さな出来事を書いてみてください。',
  'validation.minContentLength':
    '前後の空白を除いて {min} 文字以上入力してください。',
  'validation.cooldownActive':
    '送信が速すぎます。少し待ってからもう一度お試しください。',

  // Guest Local Notebook & Auto-Merge Feedback
  'notebook.guestLocalTitle': '未統合のローカル日記（{count}）',
  'notebook.guestLocalHint':
    '以下の日記は現在このブラウザに一時保存されています。ログインまたは新規登録すると自動的にアカウントへ統合され、ともしびの仲間の進捗に反映されます。',
  'notebook.guestAuthorLabel': 'ゲスト端末保存',
  'notebook.ariaLabel': 'マイノート',
  'notebook.cloudTitle': 'マイノートをクラウド同期',
  'notebook.cloudDesc':
    'ログインまたは新規登録すると、日記や仲間の成長記録、心のつながりがクラウドに安全に同期されます。',
  'notebook.supabaseSetupError':
    'Supabase の環境変数が設定されていません（{diagnostic}）。VITE_SUPABASE_URL と VITE_SUPABASE_ANON_KEY をご確認ください。',
  'notebook.writingDaysBadge': '執筆 {days} 日',
  'notebook.editProfileBtn': '編集',
  'notebook.nicknameField': 'ペンネーム',
  'notebook.bioField': 'ひとこと自己紹介',
  'notebook.bioPlaceholder': '日々のことをひとこと綴ってみましょう…',
  'notebook.saveBtn': '保存',
  'notebook.defaultBio': '霧と茶の香りのあいだで、日々の小さな微光を静かに綴っています。',
  'notebook.syncingBtn': '同期中…',
  'notebook.syncNowBtn': '今すぐ同期',
  'notebook.signOutBtn': 'ログアウト',
  'notebook.myDiariesTitle': '書いた日記（{count}）',
  'notebook.emptyDiaries':
    'まだ日記がありません。「日記を書く」から最初のページを残しましょう。',
  'notebook.blockedTitle': 'ブロックリスト（{count}）',
  'notebook.unblockBtn': '解除',

  'sync.guestMergedSuccess':
    '以前に作成した {count} 件のローカル日記をアカウントへ統合し、ともしびの仲間の進捗を更新しました。',
  'sync.guestMergeCloudError':
    'クラウドへの統合時にエラーが発生しました（{error}）。{count} 件のローカル日記は削除せず保持しています。時間をおいて「今すぐ同期」をお試しください。',
  'sync.cloudErrorPreserveLocal': '{error}（ローカルデータは安全に保持されています）',
  'sync.cloudReadErrorFallback': 'クラウドデータを読み込めませんでした',
  'sync.publicWallLoadError':
    '公開日記ウォールの読み込みに失敗しました：{error}',
  'sync.reactionCloudError':
    'リアクションのクラウド保存に失敗しました：{error}',
  'sync.reactionRefreshError':
    'リアクション状態の再読み込みに失敗しました：{error}',
  'sync.publishCloudError': '日記のクラウド同期に失敗しました：{error}',
  'sync.updateCloudError': '日記の編集内容のクラウド同期に失敗しました：{error}',
  'sync.messageSendError': 'メッセージの送信に失敗しました：{error}',
  'sync.dailyLimitError':
    '本日はすでに日記を投稿しています（1日1件まで）。当日の記事はそのまま編集できます。',
  'sync.syncedUploadedNotice':
    '{uploaded} 件のローカル日記をアップロードし、クラウド同期を完了しました（計 {total} 件）。',
  'sync.syncedAllNotice':
    'クラウド同期が完了しました（マイ日記計 {total} 件）。',
  'sync.errLoadPublicWall': '公開日記ウォールを読み込めません',
  'sync.errSyncSupabase': 'Supabase とのデータ同期中にエラーが発生しました',
  'sync.errUpdateProfile': 'プロフィールを更新できませんでした',
  'sync.errUpsertDiary': 'Supabase に日記を保存できませんでした',
  'sync.errSaveDiaryCloud': 'クラウドに日記を保存できませんでした',
  'sync.errUpdateDiaryCloud': 'クラウド上の日記を更新できませんでした',
  'sync.errReactionRls':
    '権限が不足しているためリアクションを保存できません（RLS ポリシーをご確認ください）。',
  'sync.errReactionDuplicate':
    'クラウド上に同じリアクション記録がすでに存在します。再読み込みしてお試しください。',
  'sync.errUpdateReaction': 'リアクションを更新できませんでした',
  'sync.errWriteReactionCloud': 'クラウドにリアクションを保存できませんでした',
  'sync.errSyncReaction': 'リアクションを同期できませんでした',
  'sync.errSendMessageCloud': 'クラウドへメッセージを送信できませんでした',

  // Auth Modal
  'auth.titleSignIn': 'おかえりなさい',
  'auth.titleSignUp': 'アカウントを作成',
  'auth.descSignIn':
    'ログインすると日記ウォールの全記事閲覧、日記の投稿、リアクションの送信ができます。',
  'auth.descSignUp':
    'メールアドレスだけで登録できます。静かなページの間で思いを綴りましょう。',
  'auth.closeAria': 'ログインウィンドウを閉じる',
  'auth.tabSignIn': 'ログイン',
  'auth.tabSignUp': '新規登録',
  'auth.nicknameLabel': 'ペンネーム（任意）',
  'auth.nicknamePlaceholder': '例：月下の茶席',
  'auth.emailLabel': 'メールアドレス',
  'auth.passwordLabel': 'パスワード（6文字以上）',
  'auth.errorInvalidEmail': '有効なメールアドレスを入力してください。',
  'auth.errorShortPassword': 'パスワードは6文字以上で入力してください。',
  'auth.busyBtn': '処理中…',
  'auth.submitSignIn': 'ログインして同期',
  'auth.submitSignUp': '登録して始める',
  'auth.privacyPre': '続行すると',
  'auth.privacyPost':
    'に同意したものとみなされます。メールアドレスは公開されません。',

  // Connections Tab
  'connections.ariaLabel': '心のつながり',
  'connections.chatAriaLabel': '専用チャット空間',
  'connections.backAria': '心のつながり一覧へ戻る',
  'connections.unlockedAt': '{time} に会話開始',
  'connections.contextTitle': '互いに届け合った微光のしるし',
  'connections.rereadDiary': '相手の日記を読む',
  'connections.contextSummary':
    '相手はあなたの「{myTitle}」に「{theirReaction}」を送り、あなたは「{theirTitle}」に「{myReaction}」を送りました。',
  'connections.emptyMessages':
    '互いに微光を届け合いました。最初のおだやかな挨拶を書いてみましょう。',
  'connections.messagePlaceholder': 'あたたかなメッセージを書く…',
  'connections.sendAria': 'メッセージを送信',
  'connections.incomingTitle': '届いたリアクション',
  'connections.incomingEmpty':
    '未返信のリアクションはありません。日記を書いたり、共感した記事に反応を送ると1対1の会話がひらきます。',
  'connections.sentReactionPrefix': 'が {reaction} を送りました',
  'connections.incomingDiaryMeta': 'あなたの「{title}」へ · {time}',
  'connections.readTheirDiary': '日記を読む',
  'connections.partnersTitle': '1対1チャット中のペンパル',
  'connections.partnersEmpty':
    'まだ相互チャットはありません。お互いに日記へリアクションを送り合うと、ここに専用の会話スペースがひらきます。',
  'connections.resonatedFrom': '「{title}」での共鳴からつながりました',

  // Unlock Banner
  'unlockBanner.title': '「{name}」さんと互いにリアクションを届け合いました',
  'unlockBanner.subtitle': '静かな1対1のチャット空間がひらきました',
  'unlockBanner.goChat': 'チャットへ',

  // Safety Modals & Feedback
  'safety.reason1': 'スパム・宣伝目的の内容',
  'safety.reason2': '嫌がらせ・攻撃的・不親切な言動',
  'safety.reason3': '自傷行為や危険な内容を含む',
  'safety.reason4': 'その他の不適切な内容',
  'safety.reportTitle': '「{name}」さんの内容を通報',
  'safety.closeReportAria': '通報ウィンドウを閉じる',
  'safety.reportReasonLabel': '通報の理由',
  'safety.reportDetailsLabel': '補足説明（任意）',
  'safety.reportDetailsPlaceholder': '不快に感じた点をご記入ください…',
  'safety.submitReport': '通報を送信',
  'safety.blockTitle': '「{name}」さんをブロックしますか？',
  'safety.closeBlockAria': 'ブロック確認を閉じる',
  'safety.blockDesc':
    'ブロックすると相手の日記とチャットが即座に非表示になります。あとから「マイノート」でいつでも解除できます。',
  'safety.confirmBlock': 'ブロックする',
  'safety.reportSubmittedNotice':
    'ご報告を受け付けました。内容を確認のうえ対応いたします。',
  'safety.blockedNotice':
    '「{name}」さんをブロックし、すべての投稿と会話を非表示にしました。',
  'safety.unblockedNotice':
    '「{name}」さんのブロックを解除し、投稿と会話を再表示しました。',

  // Privacy Policy Page
  'privacy.backHome': 'ホームへ戻る',
  'privacy.title': 'プライバシーポリシー',
  'privacy.s1Title': '1. あなたの想いとデータの保護について',
  'privacy.s1Body':
    '「紙間微光 Paper Glimmer」はログインなしでの閲覧や微光メモカード作成に対応しており、ゲスト利用中はメールアドレスや個人情報を収集しません。',
  'privacy.s2Title': '2. アカウントと日記データの利用目的',
  'privacy.s2Body':
    'アカウント登録を行った場合は、Supabase を通じてメールアドレス（認証専用・非公開）、ペンネーム、日記内容、リアクション履歴のみを安全に保管します。あなたのデータは本サービスの提供にのみ利用し、マーケティングや広告には使用せず、販売したり第三者に提供したりすることはありません。',
  'privacy.s3Title': '3. ローカル保存と言語設定について',
  'privacy.s3Body':
    '表示言語設定（pg_lang）およびログイン後のキャッシュはブラウザの localStorage にのみ保存され、ログアウトやアカウント切り替え時に他アカウントのデータは自動的に消去されます。',
  'privacy.s4Title': '4. ブロックと通報機能について',
  'privacy.s4Body':
    '特定の投稿者をブロックまたは通報すると、相手の日記や会話が即座に非表示となり、静かで安心できる執筆空間が守られます。',
  'privacy.s5Title': '5. 公開したコンテンツとあなたの権利',
  'privacy.s5Body':
    '公開日記ウォールに表示される日記は、あなた自身が公開を選んだものです。自分の日記はいつでも削除できます。個人データ（アカウントとメールアドレスを含みます）の確認・訂正・削除をご希望の場合は、ご連絡ください。対応いたします。',
  'auth.emailPrivacyNote':
    'メールアドレスはアカウント認証とログインにのみ使用し、マーケティングには使用せず、第三者に提供することもありません。',

  // Error Boundary
  'errorBoundary.title': '紙間微光を一時的に表示できません',
  'errorBoundary.fallbackMessage':
    'ページの読み込み中に予期しないエラーが発生しました。',
  'errorBoundary.reloadBtn': 'ページを再読み込み',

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

export function getStoredLanguage(): Language {
  if (typeof window === 'undefined') return DEFAULT_LANGUAGE;
  try {
    const saved = window.localStorage.getItem('pg_lang');
    if (
      saved &&
      (SUPPORTED_LANGUAGES as readonly string[]).includes(saved)
    ) {
      return saved as Language;
    }
  } catch {
    // Ignore storage read errors
  }
  return DEFAULT_LANGUAGE;
}

export function translateStatic(
  key: TranslationKey,
  vars?: Record<string, string | number>,
): string {
  const lang = getStoredLanguage();
  const targetTable = translations[lang];
  const fallbackTable = translations[DEFAULT_LANGUAGE];
  let text = targetTable?.[key] ?? fallbackTable[key] ?? key;

  if (vars) {
    for (const [varName, varValue] of Object.entries(vars)) {
      text = text.replaceAll(`{${varName}}`, String(varValue));
    }
  }
  return text;
}
