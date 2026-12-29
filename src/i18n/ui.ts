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
 * Results cut a description at a pixel width that holds roughly 155-160 Latin
 * characters; the English composition exceeds that limit and would cut off
 * mid-sentence, losing the developer's name. Keep the three names (Shattered
 * Realms, 碎界, Hoshivel) in this line for the same reason `site.summary`
 * carries them.
 */
export const META_DESCRIPTION: Partial<Record<Locale, string>> = {
  en: "Shattered Realms (碎界) is a turn-based strategy game by Hoshivel. Play instantly in your browser—reshape terrain with cards & skills, zero daily chores.",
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
    "《碎界》（Shattered Realms）是由 Hoshivel 開發的回合制策略遊戲。瀏覽器免下載即開即玩——調度手牌、以火與冰改寫戰場地形，無每日打卡與體力限制，在交錯的旅途中拼回破碎的世界。",
  "site.title": "碎界（Shattered Realms）｜Hoshivel",

  "nav.world": "碎裂",
  "nav.gameplay": "玩法",
  "nav.chapters": "碎界樹",
  "nav.characters": "角色",
  "nav.play": "開始遊戲",

  "cta.play": "開始遊戲",
  "cta.learn": "探索碎界",
  "cta.demo": "免登入試玩",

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
    "偏好 Cookie 在 Hoshivel 各站記住語言與外觀，不用於分析或追蹤；必要 Cookie 一律啟用。",
  "cookie.essential": "只使用必要 Cookie",
  "cookie.remember": "記住偏好",
  "langPrompt.label": "語言建議",
  "langPrompt.message": "要切換為正體中文嗎？",
  "langPrompt.switch": "切換",
  "langPrompt.dismiss": "保持目前語言",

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
  "world.titleA": "天地最後的一次自救，",
  "world.titleB": "—— 碎裂並不是天罰",
  "world.lead":
    "二十多年前，維繫萬物地溫與記憶的常理無聲退潮；先民在腐壞蔓延整片大陸前打下巨型界芯、炸斷地脈，將病重的大地切離拋入虛空，化作漂浮在極端天象下的片片「碎界」。",
  // The work's central claim: nobody is the chosen protagonist; everyone fights for a way through.
  "world.claim": "沒人是這片大地上的主角，每個人都在替自己與身邊的人，掙一條活路。",
  "world.ensemble":
    "二十年後，孤島與大陸雙雙熬到絕境。有人踏過浮橋、尋找界芯試圖重新接通生路，也有人在暗處揮刀阻截；當各懷執念的腳步在碎界交會，被冰雪與死寂星痕掩埋的往事才一點一點顯形。",

  // Gameplay (#gameplay) -- only the heading and the focus of the four cards, with no explanation
  "gameplay.eyebrow": "核心玩法",
  "gameplay.titleA": "手牌、走位與技能，",
  "gameplay.titleB": "每一回合都能改寫戰場",
  "gameplay.cards.name": "手牌調度",
  "gameplay.cards.claim": "帶著戰術入場，臨場取捨每一張牌",
  "gameplay.board.name": "戰場走位",
  "gameplay.board.claim": "搶高地、封退路，以站位與工事逆轉攻防",
  "gameplay.skills.name": "角色技能",
  "gameplay.skills.claim": "連攜、壓制與反擊，掌握交戰節奏",
  "gameplay.srpg.name": "回合戰術",
  "gameplay.srpg.claim": "焚草成焦土、凍河成冰路，算準每一步行動順序",

  // Characters (#characters)
  // The information order is deliberately "who they are first, what they can do second": role and seeking lead, while fantasy is stepped down to secondary.
  "char.eyebrow": "角色",
  "char.titleA": "各自前行，",
  "char.titleB": "終在碎界相逢",
  "char.lead":
    "在常理退潮、孤島斷絕的碎界裡，沒有誰是天選的救世主。有人在封山大雪裡執拗地撿回活人，有人在暗處揮刀斬斷浮橋，也有人握著毛筆記下沿途未滅的痕跡。",
  "char.combat": "戰鬥",
  "char.slotNote": "角色形象即將公開",
  "char.hakuto.name": "白棠",
  "char.hakuto.epithet": "雪境之棠",
  "char.hakuto.element": "冰霜 · 純淨",
  "char.hakuto.role": "〈風雪過境〉同行者",
  "char.hakuto.seeking":
    "獨自在北山風口守著一株白花過了二十餘年的白衣女子。她說話乾淨直白、不通人情世故，記不清自己的來歷，只對冰層深處那座空無一人的陌生石城留著零星殘影；在這片連泥炭都快燒盡的封山大雪裡，她卻始終改不掉一個執拗的習慣——只要看見胸口還熱著的人倒在雪裡，就一定要把人撿回山坳。",
  "char.hakuto.fantasy": "在後排鋪開冰霜、凝結霜刺並引發凍結，封住敵人的推進路線。",
  "char.shadow.name": "暗影",
  "char.shadow.epithet": "影之君主",
  "char.shadow.element": "暗影 · 侵蝕",
  "char.shadow.role": "風雪與星墟的獨行者",
  "char.shadow.seeking":
    "借著他人的影子穿過封界、獨自遊走在風雪與星墟之間的刺客。他是極少數曾深入裂縫彼端又活著回來的人；當各地求生的人們拼命架起浮橋、試圖撬動界芯重接大地時，唯獨他反其道而行，一次次在暗處揮刀斬斷通路。他從不解釋自己在裂縫對面見過什麼，也不在乎被活人視作死敵——凡是企圖拔開界芯的手，都會先迎上他反握的雙刃。",
  "char.shadow.fantasy": "穿梭陰影切入後排、展開領域累積侵蝕，再以〈萬影歸一〉完成收割。",
  "char.sekien.name": "赤焰",
  "char.sekien.epithet": "炎陽之子",
  "char.sekien.element": "烈焰 · 重生",
  "char.sekien.role": "篇章未啟 · 南方的暖光",
  "char.sekien.seeking":
    "駐守南方暖光之地的年輕先鋒，體內燃著的不是借來的法術，而是拿自身血肉與壽數接下的火種。他嗓門敞亮、打起架來大開大合，最受不了屋裡徹底安靜下來；只要還有人需要一簇不滅的火光取暖開路，他就會扛著流火巨劍站在隊伍最前面，哪怕燃盡倒下也能化作火鳳凰重燃戰局。",
  "char.sekien.fantasy": "自由切換焰弓與巨劍雙形態、累積餘燼爆發；即使倒下也能浴火化鳳重燃戰局。",
  "char.aoiro.name": "青蘿",
  "char.aoiro.epithet": "噬星荊棘",
  "char.aoiro.element": "劇毒 · 藤蔓",
  "char.aoiro.role": "〈星痕紀元〉同行射手",
  "char.aoiro.seeking":
    "當年聚落為了自保，把她連同腳下那塊受蝕的苗床一併切進了虛空；靠著與體內劇毒荊棘共生才活下來的她從此帶刺多疑，最痛恨別人嘴裡「為了大局」的漂亮話。她只按價碼受僱帶路，從不把同行者稱作同伴——誰要是想拿身邊的人當棄子換路，最好先提防她搭在荊棘長弓上的毒箭。",
  "char.aoiro.fantasy": "以毒箭將敵人逼近神經臨界、用寄生藤蔓封鎖走位，再以連射引爆攻勢。",
  "char.kaijin.name": "灰燼",
  "char.kaijin.epithet": "末頁記錄者",
  "char.kaijin.element": "灰霧 · 殘響",
  "char.kaijin.role": "〈星痕紀元〉同行記錄者",
  "char.kaijin.seeking":
    "碎裂初期自裂縫生還的學者，代價是失去雙肘以下的肉身與前半生全部記憶，只能以翻滾灰霧凝成指爪握住毛筆，靠紙頁上的沙沙聲確認自己還在。在這場連活人痕跡都會被無聲抹去的天災裡，他不寫宏大史詩，只用鐵鏈鎖緊的日誌記下沿途每一句話與每一道傷痕——哪怕哪天連他自己都忘了身旁的人是誰，紙上至少還留著一行墨跡。",
  "char.kaijin.fantasy": "召喚無面失形者佔位協戰、鋪開遮斷視線的灰霧與褪色領域，並隨時與幻影換位脫身。",

  // Chapters (#chapters), the Shattered Realms Tree. Its proper name is 「碎界樹」
  // -- it belongs to 碎界 itself and is not a generic world tree. The one
  // exception is the epigraph in chapters.titleA/B below,
  // 「沿著碎界之樹，看見旅途交會」, which the user ruled should keep its wording.
  "chapters.eyebrow": "篇章",
  "chapters.titleA": "沿著碎界之樹，",
  "chapters.titleB": "看見旅途交會",
  "chapters.hint": "拖曳瀏覽 · 點選查看篇章",
  "chapters.status.root": "世界之根",
  "chapters.status.live": "已上線",
  "chapters.status.unlock": "已開放 · 通關第一章故事解鎖",
  "chapters.status.soon": "即將開放",
  "chapters.close": "關閉",
  "theme.shattered.name": "碎界",
  "theme.shattered.kicker": "起源",
  "theme.shattered.tagline": "破碎星空之下，萬章由此而生。",
  "theme.shattered.story":
    "被切離主大陸、拋入虛空的各片碎界在絕境中重新摸索通路。人們帶著各自的傷口與盤算踏過斷崖，在交會的旅途中觸碰當年封界的往事。",
  "theme.snowpass.name": "風雪過境",
  "theme.snowpass.kicker": "第一章",
  "theme.snowpass.tagline": "封山二十年的大雪不是在下，是在把整座北境死死蓋住。",
  "theme.snowpass.story":
    "北境大雪連封二十餘年，霜檻村的泥炭與口糧已見了底。探索隊踏過結冰的虛空浮橋深入北山，在山坳白花旁遇見總把沒斷氣的活人撿回來的白棠，一步步走向冰層下封存的界芯與空城。",
  "theme.starseal.name": "星痕紀元",
  "theme.starseal.kicker": "第二章",
  "theme.starseal.tagline": "星辰早已熄滅，夜空只剩死寂不動的灰白裂痕。",
  "theme.starseal.story":
    "離開雪原的旅人踏入焦林與荒蕪星墟。天幕上既不閃爍也不挪動的灰白星痕無聲俯瞰大地，各方勢力在殘存的觀星遺址間交鋒，追索失溫蔓延與星痕背後的記載。",

  // Play (#play)
  "play.eyebrow": "開始遊戲",
  "play.titleA": "星圖已展，",
  "play.titleB": "此刻啟程",
  "play.serversTitle": "連線地區",
  "play.recommended": "建議地區",
  "play.enter": "前往戰場",
  "play.unknownRegion": "其他地區",
  "play.defaultRegion": "自動選擇地區",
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
    "《碎界》（Shattered Realms）是由 Hoshivel 开发的回合制策略游戏。浏览器免下载即开即玩——调度手牌、以火与冰改写战场地形，无每日打卡与体力限制，在交错的旅途中拼回破碎的世界。",
  "site.title": "碎界（Shattered Realms）｜Hoshivel",

  "nav.world": "碎裂",
  "nav.gameplay": "玩法",
  "nav.chapters": "碎界树",
  "nav.characters": "角色",
  "nav.play": "开始游戏",

  "cta.play": "开始游戏",
  "cta.learn": "探索碎界",
  "cta.demo": "免登录试玩",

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
    "偏好 Cookie 在 Hoshivel 各站记住语言与外观，不用于分析或跟踪；必要 Cookie 始终启用。",
  "cookie.essential": "仅使用必要 Cookie",
  "cookie.remember": "记住偏好",
  "langPrompt.label": "语言建议",
  "langPrompt.message": "要切换为简体中文吗？",
  "langPrompt.switch": "切换",
  "langPrompt.dismiss": "保持当前语言",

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
  "world.titleA": "天地最后的一次自救，",
  "world.titleB": "—— 碎裂并不是天罚",
  "world.lead":
    "二十多年前，维系万物地温与记忆的常理无声退潮；先民在腐坏蔓延整片大陆前打下巨型界芯、炸断地脉，将病重的大地切离抛入虚空，化作漂浮在极端天象下的片片「碎界」。",
  "world.claim": "没人是这片大地上的主角，每个人都在替自己与身边的人，挣一条活路。",
  "world.ensemble":
    "二十年后，孤岛与大陆双双熬到绝境。有人踏过浮桥、寻找界芯试图重新接通生路，也有人在暗处挥刀阻截；当各怀执念的脚步在碎界交会，被冰雪与死寂星痕掩埋的往事才一点一点显形。",

  "gameplay.eyebrow": "核心玩法",
  "gameplay.titleA": "手牌、走位与技能，",
  "gameplay.titleB": "每一回合都能改写战场",
  "gameplay.cards.name": "手牌调度",
  "gameplay.cards.claim": "带着战术入场，临场取舍每一张牌",
  "gameplay.board.name": "战场走位",
  "gameplay.board.claim": "抢高地、封退路，以站位与工事逆转攻防",
  "gameplay.skills.name": "角色技能",
  "gameplay.skills.claim": "连携、压制与反击，掌握交战节奏",
  "gameplay.srpg.name": "回合战术",
  "gameplay.srpg.claim": "焚草成焦土、冻河成冰路，算准每一步行动顺序",

  "char.eyebrow": "角色",
  "char.titleA": "各自前行，",
  "char.titleB": "终在碎界相逢",
  "char.lead":
    "在常理退潮、孤岛断绝的碎界里，没有谁是天选的救世主。有人在封山大雪里执拗地捡回活人，有人在暗处挥刀斩断浮桥，也有人握着毛笔记下沿途未灭的痕迹。",
  "char.combat": "战斗",
  "char.slotNote": "角色形象即将公开",
  "char.hakuto.name": "白棠",
  "char.hakuto.epithet": "雪境之棠",
  "char.hakuto.element": "冰霜 · 纯净",
  "char.hakuto.role": "〈风雪过境〉同行者",
  "char.hakuto.seeking":
    "独自在北山风口守着一株白花过了二十余年的白衣女子。她说话干净直白、不通人情世故，记不清自己的来历，只对冰层深处那座空无一人的陌生石城留着零星残影；在这片连泥炭都快烧尽的封山大雪里，她却始终改不掉一个执拗的习惯——只要看见胸口还热着的人倒在雪里，就一定要把人捡回山坳。",
  "char.hakuto.fantasy": "在后排铺开冰霜、凝结霜刺并引发冻结，封住敌人的推进路线。",
  "char.shadow.name": "暗影",
  "char.shadow.epithet": "影之君主",
  "char.shadow.element": "暗影 · 侵蚀",
  "char.shadow.role": "风雪与星墟的独行者",
  "char.shadow.seeking":
    "借着他人的影子穿过封界、独自游走在风雪与星墟之间的刺客。他是极少数曾深入裂缝彼端又活着回来的人；当各地求生的人们拼命架起浮桥、试图撬动界芯重接大地时，唯独他反其道而行，一次次在暗处挥刀斩断通路。他从不解释自己在裂缝对面见过什么，也不在乎被活人视作死敌——凡是企图拔开界芯的手，都会先迎上他反握的双刃。",
  "char.shadow.fantasy": "穿梭阴影切入后排、展开领域累积侵蚀，再以〈万影归一〉完成收割。",
  "char.sekien.name": "赤焰",
  "char.sekien.epithet": "炎阳之子",
  "char.sekien.element": "烈焰 · 重生",
  "char.sekien.role": "篇章未启 · 南方的暖光",
  "char.sekien.seeking":
    "驻守南方暖光之地的年轻先锋，体内燃着的不是借来的法术，而是拿自身血肉与寿数接下的火种。他嗓门敞亮、打起架来大开大合，最受不了屋里彻底安静下来；只要还有人需要一簇不灭的火光取暖开路，他就会扛着流火巨剑站在队伍最前面，哪怕燃尽倒下也能化作火凤凰重燃战局。",
  "char.sekien.fantasy": "自由切换焰弓与巨剑双形态、累积余烬爆发；即使倒下也能浴火化凤重燃战局。",
  "char.aoiro.name": "青萝",
  "char.aoiro.epithet": "噬星荆棘",
  "char.aoiro.element": "剧毒 · 藤蔓",
  "char.aoiro.role": "〈星痕纪元〉同行射手",
  "char.aoiro.seeking":
    "当年聚落为了自保，把她连同脚下那块受蚀的苗床一并切进了虚空；靠着与体内剧毒荆棘共生才活下来的她从此带刺多疑，最痛恨别人嘴里「为了大局」的漂亮话。她只按价码受雇带路，从不把同行者称作同伴——谁要是想拿身边的人当弃子换路，最好先提防她搭在荆棘长弓上的毒箭。",
  "char.aoiro.fantasy": "以毒箭将敌人逼近神经临界、用寄生藤蔓封锁走位，再以连射引爆攻势。",
  "char.kaijin.name": "灰烬",
  "char.kaijin.epithet": "末页记录者",
  "char.kaijin.element": "灰雾 · 残响",
  "char.kaijin.role": "〈星痕纪元〉同行记录者",
  "char.kaijin.seeking":
    "碎裂初期自裂缝生还的学者，代价是失去双肘以下的肉身与前半生全部记忆，只能以翻滚灰雾凝成指爪握住毛笔，靠纸页上的沙沙声确认自己还在。在这场连活人痕迹都会被无声抹去的天灾里，他不写宏大史诗，只用铁链锁紧的日志记下沿途每一句话与每一道伤痕——哪怕哪天连他自己都忘了身旁的人是谁，纸上至少还留着一行墨迹。",
  "char.kaijin.fantasy": "召唤无面失形者占位协战、铺开遮断视线的灰雾与褪色领域，并随时与幻影换位脱身。",

  "chapters.eyebrow": "篇章",
  "chapters.titleA": "沿着碎界之树，",
  "chapters.titleB": "看见旅途交会",
  "chapters.hint": "拖动浏览 · 点击查看篇章",
  "chapters.status.root": "世界之根",
  "chapters.status.live": "已上线",
  "chapters.status.unlock": "已开放 · 通过第一章故事解锁",
  "chapters.status.soon": "即将开放",
  "chapters.close": "关闭",
  "theme.shattered.name": "碎界",
  "theme.shattered.kicker": "起源",
  "theme.shattered.tagline": "破碎星空之下，万章由此而生。",
  "theme.shattered.story":
    "被切离主大陆、抛入虚空的各片碎界在绝境中重新摸索通路。人们带着各自的伤口与盘算踏过断崖，在交会的旅途中触碰当年封界的往事。",
  "theme.snowpass.name": "风雪过境",
  "theme.snowpass.kicker": "第一章",
  "theme.snowpass.tagline": "封山二十年的大雪不是在下，是在把整座北境死死盖住。",
  "theme.snowpass.story":
    "北境大雪连封二十余年，霜槛村的泥炭与口粮已见了底。探索队踏过结冰的虚空浮桥深入北山，在山坳白花旁遇见总把没断气的活人捡回来的白棠，一步步走向冰层下封存的界芯与空城。",
  "theme.starseal.name": "星痕纪元",
  "theme.starseal.kicker": "第二章",
  "theme.starseal.tagline": "星辰早已熄灭，夜空只剩死寂不动的灰白裂痕。",
  "theme.starseal.story":
    "离开雪原的旅人踏入焦林与荒芜星墟。天幕上既不闪烁也不挪动的灰白星痕无声俯瞰大地，各方势力在残存的观星遗址间交锋，追索失温蔓延与星痕背后的记载。",

  "play.eyebrow": "开始游戏",
  "play.titleA": "星图已展，",
  "play.titleB": "此刻启程",
  "play.serversTitle": "连接地区",
  "play.recommended": "推荐地区",
  "play.enter": "前往战场",
  "play.unknownRegion": "其他地区",
  "play.defaultRegion": "自动选择地区",
  "play.newTab": "在新标签页游玩",
  "play.unavailable": "目前没有可连接的游戏服务器",
  "play.unavailableHint": "请稍后重试，或点击“重新连接”刷新可用地区。",
  "play.retry": "重新连接",
  "play.stale": "暂时无法更新连接信息，目前显示最近一次可用的地区。",
};

const en: Record<UIKey, string> = {
  "site.name": "Shattered Realms",
  "site.nameLatin": "Shattered Realms",
  "site.tagline": "Beneath a shattered sky, an unfinished journey awaits",
  "site.summary":
    "Shattered Realms (碎界) is a turn-based strategy game developed by Hoshivel. Play instantly in your browser with zero downloads—play your hand, reshape the battlefield with fire and ice, and piece together a broken world without daily chores or stamina caps.",
  "site.title": "Shattered Realms | Hoshivel",

  "nav.world": "The Shattering",
  "nav.gameplay": "Gameplay",
  "nav.chapters": "Shattered Realms Tree",
  "nav.characters": "Cast",
  "nav.play": "Play",

  "cta.play": "Play now",
  "cta.learn": "Explore the world",
  "cta.demo": "Try Offline Demo",

  "a11y.skip": "Skip to main content",
  "a11y.langMenu": "Switch language",
  "a11y.home": "Back to home",
  "a11y.menu": "Menu",
  "a11y.primaryNav": "Primary navigation",
  "a11y.footerNav": "Footer navigation",

  "notFound.title": "This page shattered into the void",
  "notFound.body": "The page you are looking for may have moved, or may never have existed.",

  "footer.langLabel": "Language",
  "footer.summary": "Beneath a shattered sky, an unfinished journey awaits",
  "footer.rights": "Shattered Realms",
  "footer.usagePolicy": "Usage Policy",
  "footer.privacyPolicy": "Privacy Policy",

  "cookie.settings": "Cookie settings",
  "cookie.title": "Remember your display preferences",
  "cookie.body":
    "Preference cookies remember your language and appearance across Hoshivel sites. No analytics or tracking. Essential cookies are always on.",
  "cookie.essential": "Essential only",
  "cookie.remember": "Remember preferences",
  "langPrompt.label": "Language suggestion",
  "langPrompt.message": "Switch to English?",
  "langPrompt.switch": "Switch",
  "langPrompt.dismiss": "Stay in current language",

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
  "world.titleA": "The world's last act of self-preservation,",
  "world.titleB": "— the Shattering was no punishment",
  "world.lead":
    "Over twenty years ago, the underlying order sustaining warmth and memory quietly ebbed away. Before the rot could overrun the continent, the ancients drove colossal realm cores into the earth to sever its ley lines, casting afflicted lands into the void as drifting fragments of the Shattered Realms.",
  "world.claim":
    "No one is the chosen hero of this land — everyone is simply fighting for a way through for themselves and those beside them.",
  "world.ensemble":
    "Twenty years on, isolated fragments and the mainland alike have run out of time. Some cross floating bridges in search of realm cores to reopen a path to survival, while another strikes from the dark to cut them off; as driven footsteps cross, the history buried beneath ice and dead starmarks comes to light.",

  "gameplay.eyebrow": "Core Gameplay",
  "gameplay.titleA": "Cards, position and skills — ",
  "gameplay.titleB": "every turn can reshape the field",
  "gameplay.cards.name": "Hand Tactics",
  "gameplay.cards.claim": "Build your plan, then adapt card by card",
  "gameplay.board.name": "Field Positioning",
  "gameplay.board.claim": "Seize high ground, seal routes and fortify the field",
  "gameplay.skills.name": "Character Skills",
  "gameplay.skills.claim": "Chain skills, apply pressure and counter at the right moment",
  "gameplay.srpg.name": "Turn Tactics",
  "gameplay.srpg.claim": "Burn grassland, bridge rivers with ice and read the turn order",

  "char.eyebrow": "Cast",
  "char.titleA": "Each walks their own road, ",
  "char.titleB": "bound to meet in the Realms",
  "char.lead":
    "In a shattered world of receding warmth and isolated islands, there is no chosen savior. One stubbornly hauls the living out of mountain blizzards, another cuts down floating bridges from the dark, and another grips an ink brush to record every trace before it fades.",
  "char.combat": "In combat",
  "char.slotNote": "Character reveal coming soon",
  "char.hakuto.name": "Hakuto",
  "char.hakuto.epithet": "Bloom of the Snowbound Realm",
  "char.hakuto.element": "Frost · Purity",
  "char.hakuto.role": "Snowstorm's Passage · Companion",
  "char.hakuto.seeking":
    "A woman in white who has guarded a lone white blossom in a windswept northern hollow for over twenty years. Blunt, plain-spoken and unfamiliar with worldly tact, she cannot recall where she came from — only faint fragments of an empty stone city sealed deep beneath the ice. Yet in a twenty-year blizzard where even peat is running out, she refuses to break one stubborn habit: anyone who collapses in the snow with warmth still in their chest gets carried back to her hollow.",
  "char.hakuto.fantasy":
    "Spreads frost from the back row, forms piercing frostbarbs and triggers Freeze to lock down enemy advances.",
  "char.shadow.name": "Dark Shadow",
  "char.shadow.epithet": "Lord of Shadows",
  "char.shadow.element": "Shadow · Erosion",
  "char.shadow.role": "Lone walker of snow and star-ruins",
  "char.shadow.seeking":
    "An assassin who slips past realm seals through other people's shadows, roaming alone between blizzards and star-ruins. One of the very few to venture beyond the rift and return alive, he moves against everyone fighting to survive: while expeditions throw floating bridges across the void and try to pry loose realm cores to rejoin the land, he strikes from the dark again and again to sever every crossing. He never explains what he saw on the far side, nor cares that the living treat him as a mortal enemy — any hand reaching to pull a realm core meets his reverse-gripped twin blades first.",
  "char.shadow.fantasy":
    "Slips through shadow into the backline, unfurls his domain to stack Erosion, and reaps the field with All Shadows as One.",
  "char.sekien.name": "Sekien",
  "char.sekien.epithet": "Son of the Blazing Sun",
  "char.sekien.element": "Flame · Rebirth",
  "char.sekien.role": "Chapter unopened · a warm light to the south",
  "char.sekien.seeking":
    "A young vanguard stationed in the warm light of the south, burning not borrowed magic, but a living ember taken into his own flesh and lifespan. Loud, wide-swinging in a brawl and unable to stand a room going completely quiet, he shoulders his molten greatsword at the very front for as long as anyone still needs an undying fire for warmth and an open road — ready to rise as a fire phoenix and reignite the fight even if he burns out and falls.",
  "char.sekien.fantasy":
    "Freely switches between flame bow and greatsword, banks Ember for burst damage, and rises as a phoenix to reignite the fight.",
  "char.aoiro.name": "Aoiro",
  "char.aoiro.epithet": "Star-Devouring Bramble",
  "char.aoiro.element": "Venom · Vines",
  "char.aoiro.role": "Age of Starmarks · Traveling archer",
  "char.aoiro.seeking":
    "To save itself years ago, her settlement severed her into the void along with the blighted seedbed beneath her feet. Surviving only through symbiosis with the venomous brambles inside her body, she grew thorny, suspicious, and allergic to fine speeches about the greater good. She guides strictly for a fee and never calls fellow travelers companions — and anyone plotting to spend the person beside them as a pawn for an open road had better watch the poisoned arrow nocked on her bramble longbow.",
  "char.aoiro.fantasy":
    "Drives enemies to neural collapse with venom arrows, locks movement with parasitic vines, and unleashes rapid-fire volleys.",
  "char.kaijin.name": "Kaijin",
  "char.kaijin.epithet": "Recorder of the Final Page",
  "char.kaijin.element": "Grey Mist · Remnants",
  "char.kaijin.role": "Age of Starmarks · Traveling chronicler",
  "char.kaijin.seeking":
    "A scholar who survived a rift in the early days of the Shattering at the cost of every memory from his former life and both arms below the elbow. Rolling grey mist forms claws that grip an ink brush, its scratch against paper his only proof that he is still here. In a calamity that quietly erases every trace of the living, he writes no grand epics — only an iron-chained journal recording every passing remark and every scar along the road, so that even if he one day forgets who stands beside him, a line of ink still remains.",
  "char.kaijin.fantasy":
    "Summons faceless Remnants to hold ground, spreads sight-blocking grey mist and Fading Domains, and swaps places with phantoms to slip away.",

  "chapters.eyebrow": "Chapters",
  "chapters.titleA": "Follow the Shattered Realms Tree, ",
  "chapters.titleB": "see where journeys cross",
  "chapters.hint": "Drag to explore · Select a chapter",
  "chapters.status.root": "World Root",
  "chapters.status.live": "Live",
  "chapters.status.unlock": "Live · Clear Ch. 1 Story",
  "chapters.status.soon": "Coming soon",
  "chapters.close": "Close",
  "theme.shattered.name": "Shattered Realms",
  "theme.shattered.kicker": "Origin",
  "theme.shattered.tagline": "Beneath a shattered sky, every chapter is born.",
  "theme.shattered.story":
    "Cut loose into the void, the scattered fragments grope for paths back from the brink. Travelers carry their own wounds and calculations across sheer cliffs, brushing against the buried history of how the realms were sealed.",
  "theme.snowpass.name": "Snowstorm's Passage",
  "theme.snowpass.kicker": "Chapter 1",
  "theme.snowpass.tagline":
    "Twenty years of mountain-sealing snow is not merely falling — it is burying the entire north shut.",
  "theme.snowpass.story":
    "After more than two decades under unbroken blizzards, peat and rations in Frostsill Village have hit bottom. An expedition crosses frozen void-bridges deep into the northern mountains, meets Hakuto beside a white blossom where she stubbornly hauls back anyone still breathing, and presses toward the realm core and empty city sealed beneath the ice.",
  "theme.starseal.name": "Age of Starmarks",
  "theme.starseal.kicker": "Chapter 2",
  "theme.starseal.tagline": "The stars died out long ago; only motionless grey-white fissures scar the night sky.",
  "theme.starseal.story":
    "Travelers leaving the snowfields step into charred woods and barren star-ruins. Neither twinkling nor shifting, pale starmarks look down in silence as rival factions clash among ruined observatories, tracing the spread of fading warmth and the records left behind.",

  "play.eyebrow": "Play",
  "play.titleA": "The chart is open, ",
  "play.titleB": "step into the realm",
  "play.serversTitle": "Connection regions",
  "play.recommended": "Recommended",
  "play.enter": "Go to the battlefield",
  "play.unknownRegion": "Other region",
  "play.defaultRegion": "Automatic region selection",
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
    "『砕界』（Shattered Realms）は Hoshivel が開発するターン制ストラテジー。ダウンロード不要でブラウザからすぐ遊べます。手札とスキルで炎と氷を操って戦場の地形を書き換え、日課やスタミナに縛られず砕けた世界を繋ぎ直す。",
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
  "cta.demo": "ログイン不要で試遊",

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
    "設定 Cookie は Hoshivel の各サイトで言語と外観を記憶します。分析や追跡には使いません。必須 Cookie は常に有効です。",
  "cookie.essential": "必須 Cookie のみ",
  "cookie.remember": "設定を保存",
  "langPrompt.label": "言語の切り替え",
  "langPrompt.message": "日本語に切り替えますか？",
  "langPrompt.switch": "切り替える",
  "langPrompt.dismiss": "このままにする",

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
  "world.titleA": "天地が自らを救う最後の手、",
  "world.titleB": "—— 砕裂は天罰ではない",
  "world.lead":
    "二十余年前、万物の地温と記憶をつなぎ留めていた理が音もなく引き始めた。腐敗が大陸全土へ広がる前に、先人は巨大な界芯を打ち込んで地脈を断ち切り、病んだ大地を虚空へ切り離して、極限の天象の下に漂う「砕界」へと変えた。",
  "world.claim":
    "この大地に選ばれた主人公などいない。誰もが自分と傍らの者のために、生き延びる道をもがいている。",
  "world.ensemble":
    "二十年後、孤島も大陸もともに限界を迎えた。浮橋を渡り、界芯を探して生きる道を繋ぎ直そうとする者もいれば、闇から刃を振るって行く手を断つ者もいる。それぞれの執念が砕界で交差するとき、氷雪と動かぬ星痕に埋もれていた過去が少しずつ姿を現す。",

  "gameplay.eyebrow": "コアゲームプレイ",
  "gameplay.titleA": "手札、立ち回り、そして技能。",
  "gameplay.titleB": "一手ごとに戦場は書き換わる",
  "gameplay.cards.name": "手札運用",
  "gameplay.cards.claim": "戦術を携えて挑み、一枚ごとにその場で選び取る",
  "gameplay.board.name": "戦場の立ち回り",
  "gameplay.board.claim": "高所を奪い、退路を断ち、陣地で攻防を覆す",
  "gameplay.skills.name": "キャラクター技能",
  "gameplay.skills.claim": "連携・制圧・反撃で、交戦の呼吸を握る",
  "gameplay.srpg.name": "ターン戦術",
  "gameplay.srpg.claim": "草原を焦がし、河を凍らせて渡り、行動順を読み切る",

  "char.eyebrow": "キャラクター",
  "char.titleA": "それぞれの道を往き、",
  "char.titleB": "やがて砕界で出会う",
  "char.lead":
    "理が退き、孤島が隔絶された砕界に、選ばれた救世主はいない。山を封じる吹雪のなかで執拗に生きている者を拾い帰る者、闇から浮橋を斬り落とす者、そして消えゆく痕跡を毛筆で書き留め続ける者がいるだけだ。",
  "char.combat": "戦闘では",
  "char.slotNote": "キャラクタービジュアルは近日公開",
  "char.hakuto.name": "白棠",
  "char.hakuto.epithet": "雪境の棠",
  "char.hakuto.element": "氷霜 · 純潔",
  "char.hakuto.role": "〈風雪の通り道〉同行者",
  "char.hakuto.seeking":
    "北山の風口で一輪の白い花を二十余年にわたりひとりで守り続けてきた白衣の女性。飾り気のない率直な物言いで世間の機微に疎く、自らの来歴も思い出せないまま、氷層の奥に眠る無人の石造りの街の断片だけを記憶に残している。泥炭すら尽きかけた封山の吹雪のなかで、彼女にはどうしても改められない癖がある——胸にまだ温もりのある者が雪に倒れていれば、必ず山あいへ拾い帰ってしまうことだ。",
  "char.hakuto.fantasy": "後衛から氷霜を広げ、霜の刺を凝結させて凍結を起こし、敵の進路を封じる。",
  "char.shadow.name": "暗影",
  "char.shadow.epithet": "影の君主",
  "char.shadow.element": "暗影 · 侵蝕",
  "char.shadow.role": "風雪と星墟を往く独行者",
  "char.shadow.seeking":
    "他人の影を借りて封界を抜け、風雪と星墟のあいだをひとり渡り歩くアサシン。裂け目の向こう側へ踏み込みながら生きて戻ったごくわずかなひとりであり、各地の人々が生き延びるために浮橋を架け、界芯を動かして大地を繋ぎ直そうとするなか、ただひとり逆らうように闇から刃を振るって通り道を断ち続けている。裂け目の先で何を見たのかを語ることはなく、生きる者に宿敵と憎まれることも厭わない——界芯を抜こうと伸ばされた手は、まず逆手に構えた彼の双刃と向き合うことになる。",
  "char.shadow.fantasy": "影を渡って後衛へ斬り込み、領域を広げて侵蝕を重ね、〈万影帰一〉で刈り取る。",
  "char.sekien.name": "赤焰",
  "char.sekien.epithet": "炎陽の子",
  "char.sekien.element": "烈焰 · 再生",
  "char.sekien.role": "章は未だ開かれず · 南の暖かな光",
  "char.sekien.seeking":
    "南の暖かな光の地に駐屯する若き先鋒。その身に燃えているのは借り物の術ではなく、自らの血肉と寿命を代償に引き受けた火種だ。声は大きく戦い方も豪快で、部屋が完全に静まり返るのを何より嫌う。暖を取り道を切り開く不滅の灯火を必要とする者がいる限り、彼は流火の大剣を担いで隊列の先頭に立ち、たとえ燃え尽きて倒れても火の鳳凰となって戦局を再び燃え立たせる。",
  "char.sekien.fantasy":
    "炎の弓と大剣を自在に切り替え、余燼を溜めて爆発させる。倒れてもなお火の鳳凰となって戦局を再び燃え立たせる。",
  "char.aoiro.name": "青蘿",
  "char.aoiro.epithet": "星を喰らう荊",
  "char.aoiro.element": "劇毒 · 蔓",
  "char.aoiro.role": "〈星痕の紀元〉同行する射手",
  "char.aoiro.seeking":
    "かつて集落が生き残るため、足もとの蝕まれた苗床ごと虚空へ切り離された少女。体内の猛毒の荊棘と共生することでのみ生き延びた彼女は、それ以来とげとげしく疑り深くなり、「大局のため」という綺麗事を何よりも憎んでいる。報酬の分だけ道案内を請け負い、同行者を決して仲間とは呼ばない——もし傍らの人間を捨て石にして道を買おうとする者がいれば、まず荊棘の長弓につがえられた毒矢を警戒すべきだろう。",
  "char.aoiro.fantasy": "毒矢で敵を神経崩壊の寸前まで追い詰め、寄生する蔓で足場を封じ、連射で一気に攻勢を爆ぜさせる。",
  "char.kaijin.name": "灰燼",
  "char.kaijin.epithet": "末頁の記録者",
  "char.kaijin.element": "灰霧 · 残響",
  "char.kaijin.role": "〈星痕の紀元〉同行する記録者",
  "char.kaijin.seeking":
    "砕裂の初期に裂け目から生還した学者。その代償として両肘から先の肉体と前半生の記憶をすべて失い、渦巻く灰霧で指を形づくって毛筆を握り、紙を走るかさかさという音だけで自分がまだ在ることを確かめている。生きた痕跡さえ音もなく消されていく天災のなかで、彼は壮大な叙事詩を書かず、鎖で固く閉ざした日誌に道すがらの言葉と傷痕をひとつ残らず書き留める——いつか傍らにいる人が誰かさえ忘れてしまっても、紙の上にひと筋の墨跡だけは残るように。",
  "char.kaijin.fantasy": "顔のない失形者を召喚して要所を押さえ、視界を遮る灰霧と褪色領域を敷き、幻影と瞬時に入れ替わって離脱する。",

  "chapters.eyebrow": "章",
  "chapters.titleA": "砕界の樹をたどり、",
  "chapters.titleB": "旅路の交わる場所を見る",
  "chapters.hint": "ドラッグで移動 · 章を選択して詳細を見る",
  "chapters.status.root": "世界の根",
  "chapters.status.live": "公開中",
  "chapters.status.unlock": "公開中 · 第一章の物語読了で解放",
  "chapters.status.soon": "近日公開",
  "chapters.close": "閉じる",
  "theme.shattered.name": "砕界",
  "theme.shattered.kicker": "起源",
  "theme.shattered.tagline": "砕けた星空の下、すべての章がここから生まれる。",
  "theme.shattered.story":
    "虚空へ切り離された各砕界は、極限のなかで再び通り道を手探りし始める。人々はそれぞれの傷と算段を抱えて断崖を渡り、交差する旅路のなかでかつて封界が施された過去に触れていく。",
  "theme.snowpass.name": "風雪の通り道",
  "theme.snowpass.kicker": "第一章",
  "theme.snowpass.tagline":
    "山を二十年封じてきた大雪は、降っているのではない——北境そのものを覆い閉じているのだ。",
  "theme.snowpass.story":
    "北境を封じる大雪が二十余年続き、霜檻の村では泥炭も食糧も底をついた。凍りついた虚空の浮橋を渡って北山へ踏み入った探索隊は、山あいの白い花のそばで息のある者を拾い帰る白棠と出会い、氷の下に封じられた界芯と無人の街へと歩みを進める。",
  "theme.starseal.name": "星痕の紀元",
  "theme.starseal.kicker": "第二章",
  "theme.starseal.tagline": "星々はとうに消え果て、夜空には動かぬ灰白の裂け目だけが残った。",
  "theme.starseal.story":
    "雪原を抜けた旅人は、焼け焦げた森と荒涼たる星墟へ足を踏み入れる。瞬きも動きもしない灰白の星痕が天幕から無言で見下ろすなか、残された観星遺跡のあいだで諸勢力が交錯し、広がる失温と星痕の裏に眠る記録を追う。",

  "play.eyebrow": "ゲームを始める",
  "play.titleA": "星図は開かれた、",
  "play.titleB": "いざ砕界へ",
  "play.serversTitle": "接続地域",
  "play.recommended": "おすすめ",
  "play.enter": "戦場へ向かう",
  "play.unknownRegion": "その他の地域",
  "play.defaultRegion": "地域を自動選択",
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
