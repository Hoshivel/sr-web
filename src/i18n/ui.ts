/*
  Shattered Realms sr-web -- the UI copy dictionary (four languages).

  Sources: the game's `frontend/src/i18n/translations.ts` and
  `story/themes/<id>/theme.json` (theme.json is authoritative for the official
  English chapter names: Snowstorm's Passage / Age of Starmarks).
  zh-Hant is the primary language; zh-CN / en / ja carry every key (the type
  enforces completeness, so a missing key fails to compile).
  The game's own dictionary has no such type (`Dict = Record<string, string>`), so
  completeness has to be verified separately over there; here a single missing key
  will not compile.
*/

export const LOCALES = ["zh-Hant", "zh-CN", "en", "ja"] as const;
export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "zh-Hant";

/** URL path prefix (the default locale lives at the root, the rest under a subpath). */
export const LOCALE_PATH: Record<Locale, string> = {
  "zh-Hant": "",
  "zh-CN": "zh-cn",
  en: "en",
  ja: "ja",
};

/** The `<html lang>` attribute value. */
export const HTML_LANG: Record<Locale, string> = {
  "zh-Hant": "zh-Hant",
  "zh-CN": "zh-CN",
  en: "en",
  ja: "ja",
};

/**
 * The `og:locale` value: language_TERRITORY, the only shape Open Graph readers
 * accept. There is no script form, so Traditional Chinese is written as zh_TW;
 * `zh_Hant` is not a locale they know.
 */
export const OG_LOCALE: Record<Locale, string> = {
  "zh-Hant": "zh_TW",
  "zh-CN": "zh_CN",
  en: "en_US",
  ja: "ja_JP",
};

/**
 * The home page's meta description, for the locales where the default -- the
 * tagline and the introduction joined (`site.tagline — site.summary`) -- is too
 * long for a search result.
 *
 * Results cut a description at a pixel width that holds roughly 155 Latin
 * characters; the English composition runs to about 250 and was cut mid-sentence,
 * losing the developer's name. The Chinese and Japanese compositions fit, so
 * they keep showing the same introduction as the page itself. Keep the three
 * names (Shattered Realms, 碎界, Hoshivel) in this line for the same reason
 * `site.summary` carries them.
 */
export const META_DESCRIPTION: Partial<Record<Locale, string>> = {
  en: "Shattered Realms (碎界) is a 2D hex-grid turn-based strategy game by Hoshivel. Click to play in your browser — build your hand and position your cast.",
};

/** Display name in the language switcher (each written in its own language). */
export const LOCALE_LABEL: Record<Locale, string> = {
  "zh-Hant": "正體中文",
  "zh-CN": "简体中文",
  en: "English",
  ja: "日本語",
};

/** Short label (for the header language switcher; the full name goes in title/aria-label). */
export const LOCALE_SHORT: Record<Locale, string> = {
  "zh-Hant": "繁",
  "zh-CN": "简",
  en: "EN",
  ja: "日",
};

// zh-Hant is the authoritative source of keys; the other languages are forced into alignment by Record<UIKey, string>.
const zhHant = {
  "site.name": "碎界",
  // Normal case, not an all-caps literal -- the all-caps look is done in CSS with
  // `text-transform`.
  // A search engine reads the text itself, and while "Shattered Realms" and
  // "SHATTERED REALMS" are one name to a person, they are not to a string comparison.
  "site.nameLatin": "Shattered Realms",
  "site.tagline": "破碎星空之下，啟程未竟之旅",
  // All three names (碎界 / Shattered Realms / Hoshivel) are deliberately put in one sentence:
  // The same introduction appears in metadata and below the playable area.
  "site.summary":
    "《碎界》（Shattered Realms）是由 Hoshivel 開發的 2D 六角格回合制策略遊戲。點擊即玩，構築手牌、調度角色，在交錯的旅途中拼回破碎的世界。",
  "site.title": "碎界（Shattered Realms）｜Hoshivel",

  "nav.world": "碎裂",
  "nav.gameplay": "玩法",
  "nav.chapters": "碎界樹",
  "nav.characters": "角色",
  "nav.play": "開始遊戲",

  "cta.play": "開始遊戲",
  "cta.learn": "探索碎界",

  "a11y.skip": "跳到主要內容",
  "a11y.langMenu": "切換語言",
  "a11y.home": "回首頁",
  "a11y.menu": "選單",
  // The page holds several navigation landmarks: their accessible names must differ, or a screen reader cannot tell them apart.
  "a11y.primaryNav": "主要導覽",
  "a11y.footerNav": "頁尾導覽",

  // 404 -- one `dist/404.html` serves every unmatched path, so the locale cannot
  // be decided at build time (`/ja/typo` and `/en/typo` receive the same bytes).
  // The page therefore leads in the default locale with one English line; all four
  // languages are kept complete so the copy stays in step when edited, not so the
  // page can cycle through them.
  "notFound.title": "頁面碎散於虛空",
  "notFound.body": "你尋找的頁面可能已經移動，或從未存在。",

  "footer.langLabel": "語言",
  "footer.summary": "破碎星空之下，啟程未竟之旅",
  "footer.rights": "碎界 Shattered Realms",
  "footer.usagePolicy": "使用政策",
  "footer.privacyPolicy": "隱私政策",

  "cookie.settings": "Cookie 設定",
  "cookie.title": "記住你的顯示偏好",
  "cookie.body":
    "偏好 Cookie 會在 Hoshivel 各網站間記住你的語言，並在支援的頁面套用外觀設定，不用於分析或追蹤。登入與安全所需的 Cookie 一律啟用。",
  "cookie.essential": "只使用必要 Cookie",
  "cookie.remember": "記住偏好",
  "langPrompt.label": "語言建議",
  "langPrompt.message": "要切換為正體中文嗎？",
  "langPrompt.switch": "切換",
  "langPrompt.dismiss": "保持目前語言",

  "hero.badge": "正式上線",

  // Teaser (#teaser) -- only an eyebrow and the player, with no explanatory text
  "teaser.eyebrow": "預覽",
  "teaser.videoLabel": "碎界預覽片段",
  "teaser.prev": "上一段",
  "teaser.next": "下一段",
  "teaser.play": "播放",
  "teaser.pause": "暫停",
  "teaser.mute": "靜音",
  "teaser.unmute": "取消靜音",
  "teaser.volume": "音量",
  "teaser.seek": "播放進度",
  "teaser.fullscreen": "全螢幕",
  "teaser.exitFullscreen": "離開全螢幕",

  // The Shattering (#world)
  "world.eyebrow": "世界觀",
  "world.titleA": "碎裂不是天罰，",
  "world.titleB": "是天地最後一次自救。",
  "world.lead": "當星痕斷裂，大地失去固定的形狀，世界碎成漂浮於虛空的殘片。",
  // The work's central claim: with no protagonist there is no center. The whole site's narrative grows out of this sentence.
  "world.claim": "沒有誰站在世界的中心。",
  "world.ensemble":
    "每個人都懷著自己的理由前行；當道路交錯，失落的大地與碎裂的真相也逐漸顯形。",

  // Gameplay (#gameplay) -- only the heading and the focus of the four cards, with no explanation
  "gameplay.eyebrow": "核心玩法",
  "gameplay.titleA": "手牌、走位與技能，",
  "gameplay.titleB": "每一回合都能改寫戰場",
  "gameplay.cards.name": "牌組構築",
  "gameplay.cards.claim": "帶著戰術入場，臨場取捨每一張牌",
  "gameplay.board.name": "六角走位",
  "gameplay.board.claim": "搶位置、卡路線，讓站位改變攻防",
  "gameplay.skills.name": "角色技能",
  "gameplay.skills.claim": "連攜、壓制與反擊，掌握交戰節奏",
  "gameplay.srpg.name": "回合戰術",
  "gameplay.srpg.claim": "讀懂地形、射程與行動順序",

  // Characters (#characters)
  // The information order is deliberately "who they are first, what they can do second": role and seeking lead, while fantasy is stepped down to secondary.
  "char.eyebrow": "角色",
  "char.titleA": "交錯的旅途，",
  "char.titleB": "各自走向不同的答案",
  "char.lead":
    "有人尋找失去的人，有人追逐仍有光的碎片；每一次相遇，都會在彼此的旅途中留下痕跡。",
  "char.combat": "戰鬥",
  "char.slotNote": "角色形象即將公開",
  "char.hakuto.name": "白棠",
  "char.hakuto.epithet": "雪境之棠",
  "char.hakuto.element": "冰霜 · 純淨",
  "char.hakuto.role": "〈風雪過境〉主要視角",
  "char.hakuto.seeking":
    "她在尋找一個她沒能護住的人。所有人都說那個人早已不在了——而她的傷口，比她的誕生更老。",
  "char.hakuto.fantasy": "在後排累積冰霜、引發凍結，封住敵人的前進路線。",
  "char.shadow.name": "暗影",
  "char.shadow.epithet": "影之君主",
  "char.shadow.element": "暗影 · 侵蝕",
  "char.shadow.role": "〈星痕紀元〉交錯而過",
  "char.shadow.seeking": "他在尋找一把鑰匙。他沒說那把鑰匙開的是什麼。",
  "char.shadow.fantasy": "穿梭陰影、累積侵蝕，再以〈萬影歸一〉完成收割。",
  "char.sekien.name": "赤焰",
  "char.sekien.epithet": "炎陽之子",
  "char.sekien.element": "烈焰 · 重生",
  "char.sekien.role": "篇章未啟 · 南方的暖光",
  "char.sekien.seeking":
    "他在尋找還照得到太陽的那片碎界。當人們習慣了在殘骸上活著，他問的是：還記不記得天亮的樣子。",
  "char.sekien.fantasy": "切換弓劍、累積餘燼；即使倒下，也能化作鳳凰重燃戰局。",
  "char.aoiro.name": "青蘿",
  "char.aoiro.epithet": "噬星荊棘",
  "char.aoiro.element": "劇毒 · 藤蔓",
  "char.aoiro.role": "〈星痕紀元〉同行一程",
  "char.aoiro.seeking":
    "她在尋找一個不必靠誰記得也活得下去的位置。聚落曾把她連著那塊地一起切走——所以她受僱同行，不說是同伴。",
  "char.aoiro.fantasy": "以毒素逼近臨界、用藤蔓封鎖退路，再以連射引爆攻勢。",

  // Chapters (#chapters), the Shattered Realms Tree. Its proper name is 「碎界樹」
  // -- it belongs to 碎界 itself and is not a generic world tree. The one
  // exception is the epigraph in chapters.titleA/B below,
  // 「沿著碎界之樹，看見旅途交會」, which the user ruled should keep its wording.
  "chapters.eyebrow": "篇章",
  "chapters.titleA": "沿著碎界之樹，",
  "chapters.titleB": "看見旅途交會",
  "chapters.lead":
    "每一片碎界都承載一段旅途。當道路交錯，失落的大地也逐漸拼回原貌。",
  "chapters.hint": "拖曳瀏覽 · 點選查看篇章",
  "chapters.status.root": "世界之根",
  "chapters.status.live": "已上線",
  "chapters.status.soon": "即將開放",
  "chapters.close": "關閉",
  "theme.shattered.name": "碎界",
  "theme.shattered.kicker": "起源",
  "theme.shattered.tagline": "破碎星空之下，萬章由此而生。",
  "theme.shattered.story":
    "來自各片碎界的人們踏上各自的旅途，在漂浮於虛空的碎片間相遇，拼回失落的大地；後續篇章都由這些交會展開。",
  "theme.snowpass.name": "風雪過境",
  "theme.snowpass.kicker": "第一章",
  "theme.snowpass.tagline": "世界破碎後的第一場暴風雪，與冰原上僅存的善意。",
  "theme.snowpass.story":
    "白棠誕生於冰原深處的一朵白棠花，在暴風雪吞沒大地後，守著世界最後的善意與希望。",
  "theme.starseal.name": "星痕紀元",
  "theme.starseal.kicker": "第二章",
  "theme.starseal.tagline": "星辰已經消失，只剩下痕跡。",
  "theme.starseal.story":
    "星痕曾把河流、山脈、森林與命運刻在天空。當它碎裂，觀星者踏上重塑世界法則的旅程。",

  // Play (#play)
  "play.eyebrow": "開始遊戲",
  "play.titleA": "備妥戰術，",
  "play.titleB": "踏入戰場",
  "play.serversTitle": "連線地區",
  "play.recommended": "建議地區",
  "play.enter": "進入戰場",
  "play.disconnect": "離開遊戲",
  "play.frameTitle": "碎界遊戲畫面",
  "play.loading": "正在載入遊戲…",
  "play.unknownRegion": "其他地區",
  "play.defaultRegion": "自動選擇地區",
  "play.viewSize": "顯示模式",
  "play.size.normal": "標準",
  "play.size.theater": "寬螢幕",
  "play.size.fullscreen": "全螢幕",
  "play.newTab": "在新分頁遊玩",
  "play.unavailable": "目前沒有可連線的遊戲伺服器",
  "play.unavailableHint": "請稍後再試，或按下「重新連線」更新可用地區。",
  "play.retry": "重新連線",
  "play.stale": "暫時無法更新連線資訊，目前顯示最近一次可用的地區。",
} satisfies Record<string, string>;

export type UIKey = keyof typeof zhHant;

const zhCN: Record<UIKey, string> = {
  "site.name": "碎界",
  "site.nameLatin": "Shattered Realms",
  "site.tagline": "破碎星空之下，启程未竟之旅",
  "site.summary":
    "《碎界》（Shattered Realms）是由 Hoshivel 开发的 2D 六角格回合制策略游戏。点击即玩，构筑手牌、调度角色，在交错的旅途中拼回破碎的世界。",
  "site.title": "碎界（Shattered Realms）｜Hoshivel",

  "nav.world": "碎裂",
  "nav.gameplay": "玩法",
  "nav.chapters": "碎界树",
  "nav.characters": "角色",
  "nav.play": "开始游戏",

  "cta.play": "开始游戏",
  "cta.learn": "探索碎界",

  "a11y.skip": "跳到主要内容",
  "a11y.langMenu": "切换语言",
  "a11y.home": "回首页",
  "a11y.menu": "菜单",
  "a11y.primaryNav": "主要导览",
  "a11y.footerNav": "页尾导览",

  "notFound.title": "页面碎散于虚空",
  "notFound.body": "你寻找的页面可能已经移动，或从未存在。",

  "footer.langLabel": "语言",
  "footer.summary": "破碎星空之下，启程未竟之旅",
  "footer.rights": "碎界 Shattered Realms",
  "footer.usagePolicy": "使用政策",
  "footer.privacyPolicy": "隐私政策",

  "cookie.settings": "Cookie 设置",
  "cookie.title": "记住你的显示偏好",
  "cookie.body":
    "偏好 Cookie 会在 Hoshivel 各网站间记住你的语言，并在支持的页面应用外观设置，不用于分析或跟踪。登录与安全所需的 Cookie 始终启用。",
  "cookie.essential": "仅使用必要 Cookie",
  "cookie.remember": "记住偏好",
  "langPrompt.label": "语言建议",
  "langPrompt.message": "要切换为简体中文吗？",
  "langPrompt.switch": "切换",
  "langPrompt.dismiss": "保持当前语言",

  "hero.badge": "正式上线",

  "teaser.eyebrow": "预览",
  "teaser.videoLabel": "碎界预览片段",
  "teaser.prev": "上一段",
  "teaser.next": "下一段",
  "teaser.play": "播放",
  "teaser.pause": "暂停",
  "teaser.mute": "静音",
  "teaser.unmute": "取消静音",
  "teaser.volume": "音量",
  "teaser.seek": "播放进度",
  "teaser.fullscreen": "全屏",
  "teaser.exitFullscreen": "退出全屏",

  "world.eyebrow": "世界观",
  "world.titleA": "碎裂不是天罚，",
  "world.titleB": "是天地最后一次自救。",
  "world.lead": "当星痕断裂，大地失去固定的形状，世界碎成漂浮于虚空的残片。",
  "world.claim": "没有谁站在世界的中心。",
  "world.ensemble":
    "每个人都怀着自己的理由前行；当道路交错，失落的大地与碎裂的真相也逐渐显形。",

  "gameplay.eyebrow": "核心玩法",
  "gameplay.titleA": "手牌、走位与技能，",
  "gameplay.titleB": "每一回合都能改写战场",
  "gameplay.cards.name": "牌组构筑",
  "gameplay.cards.claim": "带着战术入场，临场取舍每一张牌",
  "gameplay.board.name": "六角走位",
  "gameplay.board.claim": "抢位置、卡路线，让站位改变攻防",
  "gameplay.skills.name": "角色技能",
  "gameplay.skills.claim": "连携、压制与反击，掌握交战节奏",
  "gameplay.srpg.name": "回合战术",
  "gameplay.srpg.claim": "读懂地形、射程与行动顺序",

  "char.eyebrow": "角色",
  "char.titleA": "交错的旅途，",
  "char.titleB": "各自走向不同的答案",
  "char.lead":
    "有人寻找失去的人，有人追逐仍有光的碎片；每一次相遇，都会在彼此的旅途中留下痕迹。",
  "char.combat": "战斗",
  "char.slotNote": "角色形象即将公开",
  "char.hakuto.name": "白棠",
  "char.hakuto.epithet": "雪境之棠",
  "char.hakuto.element": "冰霜 · 纯净",
  "char.hakuto.role": "〈风雪过境〉主要视角",
  "char.hakuto.seeking":
    "她在寻找一个她没能护住的人。所有人都说那个人早已不在了——而她的伤口，比她的诞生更老。",
  "char.hakuto.fantasy": "在后排累积冰霜、引发冻结，封住敌人的前进路线。",
  "char.shadow.name": "暗影",
  "char.shadow.epithet": "影之君主",
  "char.shadow.element": "暗影 · 侵蚀",
  "char.shadow.role": "〈星痕纪元〉交错而过",
  "char.shadow.seeking": "他在寻找一把钥匙。他没说那把钥匙开的是什么。",
  "char.shadow.fantasy": "穿梭阴影、累积侵蚀，再以〈万影归一〉完成收割。",
  "char.sekien.name": "赤焰",
  "char.sekien.epithet": "炎阳之子",
  "char.sekien.element": "烈焰 · 重生",
  "char.sekien.role": "篇章未启 · 南方的暖光",
  "char.sekien.seeking":
    "他在寻找还照得到太阳的那片碎界。当人们习惯了在残骸上活着，他问的是：还记不记得天亮的样子。",
  "char.sekien.fantasy": "切换弓剑、累积余烬；即使倒下，也能化作凤凰重燃战局。",
  "char.aoiro.name": "青萝",
  "char.aoiro.epithet": "噬星荆棘",
  "char.aoiro.element": "剧毒 · 藤蔓",
  "char.aoiro.role": "〈星痕纪元〉同行一程",
  "char.aoiro.seeking":
    "她在寻找一个不必靠谁记得也活得下去的位置。聚落曾把她连着那块地一起切走——所以她受雇同行，不说是同伴。",
  "char.aoiro.fantasy": "以毒素逼近临界、用藤蔓封锁退路，再以连射引爆攻势。",

  "chapters.eyebrow": "篇章",
  "chapters.titleA": "沿着碎界之树，",
  "chapters.titleB": "看见旅途交会",
  "chapters.lead":
    "每一片碎界都承载一段旅途。当道路交错，失落的大地也逐渐拼回原貌。",
  "chapters.hint": "拖动浏览 · 点击查看篇章",
  "chapters.status.root": "世界之根",
  "chapters.status.live": "已上线",
  "chapters.status.soon": "即将开放",
  "chapters.close": "关闭",
  "theme.shattered.name": "碎界",
  "theme.shattered.kicker": "起源",
  "theme.shattered.tagline": "破碎星空之下，万章由此而生。",
  "theme.shattered.story":
    "来自各片碎界的人们踏上各自的旅途，在漂浮于虚空的碎片间相遇，拼回失落的大地；后续篇章都由这些交会展开。",
  "theme.snowpass.name": "风雪过境",
  "theme.snowpass.kicker": "第一章",
  "theme.snowpass.tagline": "世界破碎后的第一场暴风雪，与冰原上仅存的善意。",
  "theme.snowpass.story":
    "白棠诞生于冰原深处的一朵白棠花，在暴风雪吞没大地后，守着世界最后的善意与希望。",
  "theme.starseal.name": "星痕纪元",
  "theme.starseal.kicker": "第二章",
  "theme.starseal.tagline": "星辰已经消失，只剩下痕迹。",
  "theme.starseal.story":
    "星痕曾把河流、山脉、森林与命运刻在天空。当它碎裂，观星者踏上重塑世界法则的旅程。",

  "play.eyebrow": "开始游戏",
  "play.titleA": "备妥战术，",
  "play.titleB": "踏入战场",
  "play.serversTitle": "连接地区",
  "play.recommended": "推荐地区",
  "play.enter": "进入战场",
  "play.disconnect": "离开游戏",
  "play.frameTitle": "碎界游戏画面",
  "play.loading": "正在加载游戏…",
  "play.unknownRegion": "其他地区",
  "play.defaultRegion": "自动选择地区",
  "play.viewSize": "显示模式",
  "play.size.normal": "标准",
  "play.size.theater": "宽屏",
  "play.size.fullscreen": "全屏",
  "play.newTab": "在新标签页游玩",
  "play.unavailable": "目前没有可连接的游戏服务器",
  "play.unavailableHint": "请稍后重试，或点击“重新连接”刷新可用地区。",
  "play.retry": "重新连接",
  "play.stale": "暂时无法更新连接信息，目前显示最近一次可用的地区。",
};

const en: Record<UIKey, string> = {
  "site.name": "Shattered Realms",
  "site.nameLatin": "Shattered Realms",
  "site.tagline": "Beneath a shattered sky, the journey begins",
  "site.summary":
    "Shattered Realms (碎界) is a 2D turn-based strategy game on a hex grid, developed by Hoshivel. Click to play — build your hand, position your cast, and piece together a broken world through intersecting journeys.",
  "site.title": "Shattered Realms | Hoshivel",

  "nav.world": "The Shattering",
  "nav.gameplay": "Gameplay",
  "nav.chapters": "Shattered Realms Tree",
  "nav.characters": "Cast",
  "nav.play": "Play",

  "cta.play": "Play now",
  "cta.learn": "Explore the world",

  "a11y.skip": "Skip to main content",
  "a11y.langMenu": "Switch language",
  "a11y.home": "Back to home",
  "a11y.menu": "Menu",
  "a11y.primaryNav": "Primary navigation",
  "a11y.footerNav": "Footer navigation",

  "notFound.title": "This page shattered into the void",
  "notFound.body": "The page you are looking for may have moved, or may never have existed.",

  "footer.langLabel": "Language",
  "footer.summary": "Beneath a shattered sky, the journey begins",
  "footer.rights": "Shattered Realms",
  "footer.usagePolicy": "Usage Policy",
  "footer.privacyPolicy": "Privacy Policy",

  "cookie.settings": "Cookie settings",
  "cookie.title": "Remember your display preferences",
  "cookie.body":
    "Preference cookies remember your language across Hoshivel sites and your appearance settings on supported pages. We do not use them for analytics or tracking. Cookies needed for sign-in and security are always enabled.",
  "cookie.essential": "Essential only",
  "cookie.remember": "Remember preferences",
  "langPrompt.label": "Language suggestion",
  "langPrompt.message": "Switch to English?",
  "langPrompt.switch": "Switch",
  "langPrompt.dismiss": "Stay in current language",

  "hero.badge": "Now live",

  "teaser.eyebrow": "Preview",
  "teaser.videoLabel": "Shattered Realms preview clip",
  "teaser.prev": "Previous clip",
  "teaser.next": "Next clip",
  "teaser.play": "Play",
  "teaser.pause": "Pause",
  "teaser.mute": "Mute",
  "teaser.unmute": "Unmute",
  "teaser.volume": "Volume",
  "teaser.seek": "Seek",
  "teaser.fullscreen": "Fullscreen",
  "teaser.exitFullscreen": "Exit fullscreen",

  "world.eyebrow": "The World",
  "world.titleA": "The Shattering was not a punishment —",
  "world.titleB": "it was the world's final attempt to save itself.",
  "world.lead":
    "When the starmarks broke, the land lost its fixed shape and the world scattered into fragments adrift in the void.",
  "world.claim": "Nobody stands at the center of this world.",
  "world.ensemble":
    "Everyone travels for a reason of their own. As their roads cross, lost lands — and the truth of the Shattering — come into view.",

  "gameplay.eyebrow": "Core Gameplay",
  "gameplay.titleA": "Cards, position and skills — ",
  "gameplay.titleB": "every turn can reshape the field",
  "gameplay.cards.name": "Deckbuilding",
  "gameplay.cards.claim": "Build your plan, then adapt card by card",
  "gameplay.board.name": "Hex Positioning",
  "gameplay.board.claim": "Claim space, block routes and turn position into advantage",
  "gameplay.skills.name": "Character Skills",
  "gameplay.skills.claim": "Chain skills, apply pressure and counter at the right moment",
  "gameplay.srpg.name": "Turn Tactics",
  "gameplay.srpg.claim": "Read the terrain, range and action order",

  "char.eyebrow": "Cast",
  "char.titleA": "Journeys that cross, ",
  "char.titleB": "each walking toward a different answer",
  "char.lead":
    "Some search for people they lost; others chase fragments that still hold light. Every meeting leaves a mark on the journeys that follow.",
  "char.combat": "In combat",
  "char.slotNote": "Character reveal coming soon",
  "char.hakuto.name": "Hakuto",
  "char.hakuto.epithet": "Bloom of the Snowbound Realm",
  "char.hakuto.element": "Frost · Purity",
  "char.hakuto.role": "Viewpoint of Snowstorm's Passage",
  "char.hakuto.seeking":
    "She is looking for someone she failed to protect. Everyone tells her that person is long gone — and her wound is older than her own birth.",
  "char.hakuto.fantasy":
    "A backline frost caster who builds toward Freeze and locks down enemy routes.",
  "char.shadow.name": "Dark Shadow",
  "char.shadow.epithet": "Lord of Shadows",
  "char.shadow.element": "Shadow · Erosion",
  "char.shadow.role": "Crossing through the Age of Starmarks",
  "char.shadow.seeking":
    "He is looking for a key. He won't say what it opens.",
  "char.shadow.fantasy":
    "Moves through shadow, builds Erosion, then finishes the fight with All Shadows as One.",
  "char.sekien.name": "Sekien",
  "char.sekien.epithet": "Son of the Blazing Sun",
  "char.sekien.element": "Flame · Rebirth",
  "char.sekien.role": "Chapter unopened · a warm light to the south",
  "char.sekien.seeking":
    "He is looking for the fragment the sun still reaches. Where people have grown used to living on wreckage, his question is whether they remember what daybreak looked like.",
  "char.sekien.fantasy":
    "Switches between bow and sword, banks Ember and can rise as a phoenix to reignite the fight.",
  "char.aoiro.name": "Aoiro",
  "char.aoiro.epithet": "Star-Devouring Bramble",
  "char.aoiro.element": "Venom · Vines",
  "char.aoiro.role": "Walking one stretch of the Age of Starmarks",
  "char.aoiro.seeking":
    "She is looking for a place to live that depends on nobody remembering her. A settlement once cut her away along with the ground she stood on — so she travels for hire, and won't call it company.",
  "char.aoiro.fantasy":
    "Pushes venom to its limit, seals escape routes with vines and detonates the pressure with rapid fire.",

  "chapters.eyebrow": "Chapters",
  "chapters.titleA": "Follow the Shattered Realms Tree, ",
  "chapters.titleB": "see where journeys cross",
  "chapters.lead":
    "Every realm-fragment holds a journey. As the roads cross, the lost world begins to take shape again.",
  "chapters.hint": "Drag to explore · Select a chapter",
  "chapters.status.root": "World Root",
  "chapters.status.live": "Live",
  "chapters.status.soon": "Coming soon",
  "chapters.close": "Close",
  "theme.shattered.name": "Shattered Realms",
  "theme.shattered.kicker": "Origin",
  "theme.shattered.tagline": "Beneath a shattered sky, every chapter is born.",
  "theme.shattered.story":
    "Across fragments adrift in the void, many journeys meet and piece the lost lands back together; every later chapter grows from these crossings.",
  "theme.snowpass.name": "Snowstorm's Passage",
  "theme.snowpass.kicker": "Chapter 1",
  "theme.snowpass.tagline":
    "The first blizzard after the world shattered — and the last kindness left on the ice.",
  "theme.snowpass.story":
    "Born from a lone snow-plum blossom deep in the ice, Hakuto guards the world's last kindness after the blizzard swallows the land.",
  "theme.starseal.name": "Age of Starmarks",
  "theme.starseal.kicker": "Chapter 2",
  "theme.starseal.tagline": "The stars are gone; only their marks remain.",
  "theme.starseal.story":
    "Starmarks once inscribed rivers, mountains, forests and fate across the sky. When they shatter, a Stargazer sets out to reshape the world's laws.",

  "play.eyebrow": "Play",
  "play.titleA": "Ready your tactics, ",
  "play.titleB": "step onto the battlefield",
  "play.serversTitle": "Connection regions",
  "play.recommended": "Recommended",
  "play.enter": "Enter the battlefield",
  "play.disconnect": "Leave game",
  "play.frameTitle": "Shattered Realms game",
  "play.loading": "Loading game…",
  "play.unknownRegion": "Other region",
  "play.defaultRegion": "Automatic region selection",
  "play.viewSize": "Display mode",
  "play.size.normal": "Standard",
  "play.size.theater": "Wide",
  "play.size.fullscreen": "Fullscreen",
  "play.newTab": "Play in a new tab",
  "play.unavailable": "No game servers are available right now",
  "play.unavailableHint": "Try again later, or select “Reconnect” to refresh the available regions.",
  "play.retry": "Reconnect",
  "play.stale": "Connection details could not be refreshed. Showing the most recently available regions.",
};

const ja: Record<UIKey, string> = {
  "site.name": "砕界",
  "site.nameLatin": "Shattered Realms",
  "site.tagline": "砕けた星空の下、未完の旅へ",
  "site.summary":
    "『砕界』（Shattered Realms）は Hoshivel が開発する 2D ヘックス制ターンベース・ストラテジー。クリックしてすぐ遊べます。手札を組み、仲間を配し、交わる旅路の果てに砕けた世界を繋ぎ直す。",
  "site.title": "砕界（Shattered Realms）｜Hoshivel",

  // The event (zh 「碎裂」 / en "The Shattering"). It is a different word from the
  // brand name 「砕界」, so 「砕裂」 is used here to keep the one-character
  // difference from blurring the two.
  "nav.world": "砕裂",
  "nav.gameplay": "遊び方",
  "nav.chapters": "砕界樹",
  "nav.characters": "キャラクター",
  "nav.play": "ゲームを始める",

  "cta.play": "ゲームを始める",
  "cta.learn": "世界を知る",

  "a11y.skip": "本文へスキップ",
  "a11y.langMenu": "言語を切り替える",
  "a11y.home": "ホームへ戻る",
  "a11y.menu": "メニュー",
  "a11y.primaryNav": "メインナビゲーション",
  "a11y.footerNav": "フッターナビゲーション",

  "notFound.title": "ページは虚空へ砕け散った",
  "notFound.body": "お探しのページは移動したか、はじめから存在しないようです。",

  "footer.langLabel": "言語",
  "footer.summary": "砕けた星空の下、未完の旅へ",
  "footer.rights": "砕界 Shattered Realms",
  "footer.usagePolicy": "利用ポリシー",
  "footer.privacyPolicy": "プライバシーポリシー",

  "cookie.settings": "Cookie 設定",
  "cookie.title": "表示設定を保存",
  "cookie.body":
    "設定 Cookie は、Hoshivel の各サイトで言語を記憶し、対応ページで外観の設定を反映するために使います。分析や追跡には使用しません。ログインとセキュリティに必要な Cookie は常に有効です。",
  "cookie.essential": "必須 Cookie のみ",
  "cookie.remember": "設定を保存",
  "langPrompt.label": "言語の切り替え",
  "langPrompt.message": "日本語に切り替えますか？",
  "langPrompt.switch": "切り替える",
  "langPrompt.dismiss": "このままにする",

  "hero.badge": "正式サービス中",

  "teaser.eyebrow": "プレビュー",
  "teaser.videoLabel": "砕界プレビュー映像",
  "teaser.prev": "前のクリップ",
  "teaser.next": "次のクリップ",
  "teaser.play": "再生",
  "teaser.pause": "一時停止",
  "teaser.mute": "ミュート",
  "teaser.unmute": "ミュート解除",
  "teaser.volume": "音量",
  "teaser.seek": "再生位置",
  "teaser.fullscreen": "全画面",
  "teaser.exitFullscreen": "全画面を終了",

  "world.eyebrow": "世界観",
  "world.titleA": "砕けたのは天罰ではなく、",
  "world.titleB": "天地が自らを救う最後の手だった。",
  "world.lead":
    "星痕が断たれ、大地は定まった形を失い、世界は虚空に漂う欠片へと砕けた。",
  "world.claim": "この世界の中心に立つ者は、誰もいない。",
  "world.ensemble":
    "誰もが自分の理由を抱いて進む。道が交わるとき、失われた大地と砕けた真実が、少しずつ姿を現す。",

  "gameplay.eyebrow": "コアゲームプレイ",
  "gameplay.titleA": "手札、立ち回り、そして技能。",
  "gameplay.titleB": "一手ごとに戦場は書き換わる",
  "gameplay.cards.name": "デッキ構築",
  "gameplay.cards.claim": "戦術を携えて挑み、一枚ごとにその場で選び取る",
  "gameplay.board.name": "ヘックスの立ち回り",
  "gameplay.board.claim": "位置を奪い、道を塞ぎ、立ち位置で攻防を変える",
  "gameplay.skills.name": "キャラクター技能",
  "gameplay.skills.claim": "連携・制圧・反撃で、交戦の呼吸を握る",
  "gameplay.srpg.name": "ターン戦術",
  "gameplay.srpg.claim": "地形と射程、そして行動順を読み解く",

  "char.eyebrow": "キャラクター",
  "char.titleA": "交わる旅路の先で、",
  "char.titleB": "それぞれが違う答えへ向かう",
  "char.lead":
    "失った人を探す者、まだ光の残る欠片を追う者。出会いのひとつひとつが、互いの旅路に痕を残していく。",
  "char.combat": "戦闘では",
  "char.slotNote": "キャラクタービジュアルは近日公開",
  "char.hakuto.name": "白棠",
  "char.hakuto.epithet": "雪境の棠",
  "char.hakuto.element": "氷霜 · 純潔",
  "char.hakuto.role": "〈風雪の通り道〉主視点",
  "char.hakuto.seeking":
    "彼女は、守りきれなかった一人を探している。その人はとうにいないと誰もが言う——そして彼女の傷は、彼女の誕生より古い。",
  "char.hakuto.fantasy": "後衛で氷霜を重ねて凍結を起こし、敵の進路を封じる。",
  "char.shadow.name": "暗影",
  "char.shadow.epithet": "影の君主",
  "char.shadow.element": "暗影 · 侵蝕",
  "char.shadow.role": "〈星痕の紀元〉で交差する",
  "char.shadow.seeking": "彼は一本の鍵を探している。それが何を開けるのかは、語らない。",
  "char.shadow.fantasy": "影を渡り、侵蝕を重ね、〈万影帰一〉で刈り取る。",
  "char.sekien.name": "赤焰",
  "char.sekien.epithet": "炎陽の子",
  "char.sekien.element": "烈焰 · 再生",
  "char.sekien.role": "章は未だ開かれず · 南の暖かな光",
  "char.sekien.seeking":
    "彼は、まだ陽の届く砕界を探している。人々が残骸の上で生きることに慣れてしまった今、彼が問うのは——夜明けの姿を、まだ覚えているか。",
  "char.sekien.fantasy":
    "弓と剣を切り替えて余燼を溜め、倒れてもなお鳳凰となって戦局を燃え直す。",
  "char.aoiro.name": "青蘿",
  "char.aoiro.epithet": "星を喰らう荊",
  "char.aoiro.element": "劇毒 · 蔓",
  "char.aoiro.role": "〈星痕の紀元〉を一区間ともに往く",
  "char.aoiro.seeking":
    "彼女は、誰かに覚えていてもらわなくても生きていける居場所を探している。集落はかつて、彼女を足もとの土地ごと切り離した——だから雇われて同行し、仲間とは言わない。",
  "char.aoiro.fantasy": "毒を臨界まで押し上げ、蔓で退路を塞ぎ、連射で一気に爆ぜさせる。",

  "chapters.eyebrow": "章",
  "chapters.titleA": "砕界の樹をたどり、",
  "chapters.titleB": "旅路の交わる場所を見る",
  "chapters.lead":
    "砕界の欠片は、それぞれがひとつの旅路を宿している。道が交わるとき、失われた大地は少しずつ元の姿を取り戻す。",
  "chapters.hint": "ドラッグで移動 · 章を選択して詳細を見る",
  "chapters.status.root": "世界の根",
  "chapters.status.live": "公開中",
  "chapters.status.soon": "近日公開",
  "chapters.close": "閉じる",
  "theme.shattered.name": "砕界",
  "theme.shattered.kicker": "起源",
  "theme.shattered.tagline": "砕けた星空の下、すべての章がここから生まれる。",
  "theme.shattered.story":
    "虚空に漂う欠片を越えて、それぞれの旅路が交わり、失われた大地を繋ぎ直していく。以降のすべての章は、こうした出会いから広がっていく。",
  "theme.snowpass.name": "風雪の通り道",
  "theme.snowpass.kicker": "第一章",
  "theme.snowpass.tagline":
    "世界が砕けたのちの、最初の吹雪。そして氷原に残された、最後の優しさ。",
  "theme.snowpass.story":
    "氷原の奥に咲いた一輪の白棠花から生まれた白棠は、吹雪が大地を呑み込んだのちも、世界最後の善意と希望を守り続けている。",
  "theme.starseal.name": "星痕の紀元",
  "theme.starseal.kicker": "第二章",
  "theme.starseal.tagline": "星はもう消えた。残されたのは、その痕だけ。",
  "theme.starseal.story":
    "星痕はかつて、河も山も森も運命も、すべて空に刻んでいた。それが砕けたとき、観星者は世界の理を編み直す旅に出る。",

  "play.eyebrow": "ゲームを始める",
  "play.titleA": "戦術を整え、",
  "play.titleB": "戦場へ踏み出す",
  "play.serversTitle": "接続地域",
  "play.recommended": "おすすめ",
  "play.enter": "戦場へ入る",
  "play.disconnect": "ゲームを離れる",
  "play.frameTitle": "砕界のゲーム画面",
  "play.loading": "ゲームを読み込んでいます…",
  "play.unknownRegion": "その他の地域",
  "play.defaultRegion": "地域を自動選択",
  "play.viewSize": "表示モード",
  "play.size.normal": "標準",
  "play.size.theater": "ワイド",
  "play.size.fullscreen": "全画面",
  "play.newTab": "新しいタブで遊ぶ",
  "play.unavailable": "現在、接続できるゲームサーバーがありません",
  "play.unavailableHint": "しばらく待ってから再度お試しください。「再接続」で利用可能な地域を更新できます。",
  "play.retry": "再接続",
  "play.stale": "接続情報を更新できませんでした。直近で利用できた地域を表示しています。",
};

export const ui: Record<Locale, Record<UIKey, string>> = {
  "zh-Hant": zhHant,
  "zh-CN": zhCN,
  en,
  ja,
};
