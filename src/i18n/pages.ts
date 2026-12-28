/*
  Shattered Realms sr-web -- copy for the subpages (characters, world, gameplay,
  FAQ), in four languages.

  The home page stays a focused introduction; these pages carry the detail a
  search engine (and a curious reader) looks for. They were added on 2026-11-01
  at the user's request, after the SEO baseline found the site had a single
  indexable page per language.

  Sources, so the next edit knows where to check:
  - Character titles, quotes, roles and skill names are the game's own strings
    (`frontend/src/i18n/translations.ts`, `char.<id>.*` and `skill.*.name`).
  - Mode, difficulty and victory names follow the game's lobby and rules text
    (`lobbyTranslations.ts`, `rules.*`), so the site and the game use one word
    for each thing.
  - Skill and rule descriptions are written for the site **without numbers**:
    damage, ranges, turn counts and timers change with balance, and a page that
    quotes them goes stale without anyone noticing. The game shows the numbers.
  - Nothing here describes chapters that are not out yet beyond what the home
    page already says.

  The same naming rules as `ui.ts` apply (the Shattered Realms Tree is 碎界樹 /
  碎界树 / Shattered Realms Tree / 砕界樹). `test/pages-copy.test.mjs` checks
  that every locale has the same entries in the same shape -- the types cannot
  see array lengths.
*/

import type { Locale } from "./ui.ts";

export const CHARACTER_IDS = ["hakuto", "shadow", "sekien", "aoiro", "kaijin"] as const;
export type CharacterId = (typeof CHARACTER_IDS)[number];

/** Logical (locale-free) paths of the subpages; `localizedPath` adds the prefix. */
export const PAGE_PATH = {
  characters: "/characters/",
  world: "/world/",
  gameplay: "/gameplay/",
  faq: "/faq/",
} as const;
export type PageId = keyof typeof PAGE_PATH;

export const characterPath = (id: CharacterId): string => `${PAGE_PATH.characters}${id}/`;

export interface Skill {
  name: string;
  text: string;
}
export interface CoreSkill extends Skill {
  /** The in-match level that unlocks it (Lv.5 is the ultimate). */
  level: 1 | 3 | 5;
}

export interface CharacterCopy {
  /** The page name; the components append `labels.titleSuffix` for <title>. */
  title: string;
  description: string;
  /** The game's `char.<id>.title`: the names others call them by. */
  titles: string;
  /** The game's `char.<id>.epithet`: their own line. */
  quote: string;
  /** The game's `char.<id>.role`: what they do in a fight. */
  role: string;
  /** How they fight, in a few sentences and without numbers. */
  style: string[];
  passives: Skill[];
  core: CoreSkill[];
  cards: Skill[];
}

export interface Term {
  term: string;
  text: string;
}
export interface Section {
  /** Fragment id, so other pages and the FAQ can link straight to it. */
  id: string;
  heading: string;
  body: string[];
  terms?: Term[];
}

/** Where an FAQ answer points for more: a subpage or the play section. */
export type FaqLink = PageId | "play";
export interface FaqEntry {
  id: string;
  q: string;
  a: string[];
  link?: FaqLink;
}

export interface PageCopy {
  title: string;
  description: string;
}

export interface PagesCopy {
  labels: {
    /** Appended to every subpage name to form its <title>. */
    titleSuffix: string;
    /** Accessible name of the breadcrumb trail. */
    breadcrumb: string;
    home: string;
    /** The footer's list of subpages. */
    explore: string;
    /** Link from a character on the home page to their page (the name follows, visually hidden). */
    profile: string;
    story: string;
    style: string;
    skills: string;
    passives: string;
    passivesNote: string;
    core: string;
    coreNote: string;
    ultimate: string;
    cards: string;
    cardsNote: string;
    /** Character page: the chapter they appear in. */
    chapter: string;
    others: string;
    /** Before the link that follows an FAQ answer. */
    more: string;
  };
  /** Each subpage's name in navigation and breadcrumbs. */
  nav: Record<PageId, string>;
  characters: PageCopy;
  character: Record<CharacterId, CharacterCopy>;
  world: PageCopy & { sections: Section[]; chaptersHeading: string; chaptersLead: string };
  gameplay: PageCopy & { lead: string; sections: Section[] };
  faq: PageCopy & { lead: string; entries: FaqEntry[] };
}

const zhHant: PagesCopy = {
  labels: {
    titleSuffix: "｜碎界 Shattered Realms",
    breadcrumb: "頁面位置",
    home: "首頁",
    explore: "深入了解",
    profile: "完整介紹",
    story: "故事",
    style: "戰鬥風格",
    skills: "技能",
    passives: "被動",
    passivesNote: "出生即有，永久生效。",
    core: "核心技能",
    coreNote: "隨局內等級解鎖，固定在技能列上。",
    ultimate: "終極",
    cards: "卡牌技能",
    cardsNote: "抽到並打出對應的技能牌時施放。",
    chapter: "登場篇章",
    others: "其他角色",
    more: "延伸閱讀：",
  },
  nav: {
    characters: "角色",
    world: "世界觀",
    gameplay: "玩法說明",
    faq: "常見問題",
  },
  characters: {
    title: "角色介紹",
    description:
      "認識《碎界》的五位角色——白棠、暗影、赤焰、青蘿與灰燼：他們各自的處境與執念、在哪一段旅途登場，以及在戰鬥中擅長什麼。",
  },
  character: {
    hakuto: {
      title: "白棠（雪境之棠）",
      description:
        "白棠是《碎界》〈風雪過境〉的同行者：獨自在北山風口守著白花、總把沒斷氣的活人撿回山坳的白衣女子，在後排以冰霜與凍結封鎖敵人推進。她的故事、戰鬥風格與全部技能。",
      titles: "雪境之棠、霜華聖女、白銀庭園的守望者",
      quote: "雪骨冰姿，潔白無瑕。",
      role: "控制 · 冰霜法系後排",
      style: [
        "以 EP 為核心資源的後排法系。普通攻擊與技能都會在敵人身上疊加冰霜，冰霜疊滿就轉為凍結，讓她能從後方封住對手的前進路線。",
        "她同時帶著治療、淨化與冰晶護盾：消耗的 EP 越多，回復與護盾就越厚，前線的隊友因此撐得更久。",
      ],
      passives: [
        { name: "霜刺", text: "普通攻擊每次命中都會疊加冰霜，並定期附帶依目前 EP 計算的真實傷害。" },
        { name: "冰清玉潔", text: "生命首次跌入危險區時，立即獲得冰晶護盾；護盾被擊破時，向周圍的敵人爆發冰霜。" },
      ],
      core: [
        { level: 1, name: "風雪欲來", text: "對一片範圍造成魔法傷害並附加冰霜，同時鋪下暫時的冰雪地形。" },
        { level: 3, name: "白棠花開", text: "淨化範圍內友方（含自己）的負面狀態並回復生命；消耗的 EP 越多，回復越多。" },
        {
          level: 5,
          name: "霜華永眠",
          text: "把一大片土地化為冰雪庭園，接下來數回合持續造成傷害並疊加冰霜；冰霜疊滿的敵人會被凍結並承受重擊。",
        },
      ],
      cards: [
        { name: "冰晶守護", text: "為自己或一名友方加上冰晶護盾；選擇友方時，兩人同時上盾。" },
        { name: "寒鋒冰錐", text: "朝一個方向射出貫穿冰錐，對沿線每個敵人造成冰霜魔法傷害並附加冰霜。" },
        { name: "白蓮聖詠", text: "立即治療一名友方或自己；剩餘與消耗的 EP 越多，回復越多。" },
      ],
    },
    shadow: {
      title: "暗影（影之君主）",
      description:
        "暗影是《碎界》中獨自遊走於風雪與星墟的刺客：曾自裂縫彼端生還，一次次在暗處揮刀斬斷通路，在戰場上以侵蝕與影子收割全場。他的故事、戰鬥風格與全部技能。",
      titles: "影之君主、永夜行者、如影隨行",
      quote: "光明的背面，皆是我的國度。",
      role: "暗影主宰 · 黑暗操控刺客",
      style: [
        "以「侵蝕」與「影子」為核心的刺客。黑暗攻擊會累積敵人的侵蝕度，侵蝕夠深的敵人背後會長出緊隨的影子；在自己的暗影領域裡出手，侵蝕會加深得更快。",
        "他的終結是〈萬影歸一〉：收割全場影子，一擊處決。高機動、高暴擊，但防禦與生命偏低，講究進場、收割、撤離的節奏。",
      ],
      passives: [
        { name: "如影隨形", text: "朝附近的目標移動時，移動所需的 AP 大幅減少。" },
        { name: "墮落於黑暗", text: "黑暗攻擊把目標的侵蝕度推滿時，立即造成大量侵蝕傷害；目標若倖存而生命偏低，直接處決。" },
      ],
      core: [
        { level: 1, name: "影刃", text: "朝一個方向擲出兩把短刃，命中背負影子的目標時傷害更高。" },
        {
          level: 3,
          name: "永夜侵蝕",
          text: "以自身為中心展開逐回合擴張的暗影領域：被觸及的敵人遭到侵蝕並減速，侵蝕夠深的敵人背後會出現影子；攻擊領域內的目標時，會額外加深侵蝕。",
        },
        { level: 5, name: "萬影歸一", text: "在自己的領域內施放：收割領域中所有影子，將目標拖到領域中心，造成隨影子數量增強的侵蝕重擊。" },
      ],
      cards: [
        { name: "歸影", text: "在原地留下一道影子並大幅提升速度；持續期間再次施放，立即回到那個位置。" },
        { name: "影蝕共鳴", text: "本回合大幅提高攻擊與技能傷害，附加的侵蝕度加倍。" },
        { name: "影襲", text: "遁到射程內目標的身後，以必定暴擊的背刺重創對方並使其恐懼。" },
      ],
    },
    sekien: {
      title: "赤焰（炎陽之子）",
      description:
        "赤焰是《碎界》中以真正炎核戰鬥的先鋒：弓劍雙形態、累積餘燼，倒下也能化作鳳凰重燃。他的故事、戰鬥風格與全部技能。",
      titles: "炎陽之子、赤天烈陽、永燃之焰",
      quote: "此火非術，乃我血肉。",
      role: "輸出 · 實體火焰先鋒",
      style: [
        "他操控的不是魔力，而是一團真正的炎核；戰鬥時消耗的資源叫做烈焰。弓形態從遠處點火，每一箭都累積餘燼，在沒有出手的回合把餘燼燃回烈焰；烈焰充足時就切入劍形態，近身爆發。",
        "火焰與焦地是他的主場：站在上面時恢復更快，對身陷其中的敵人也更致命。瀕死時他會化為鳳凰，燃盡烈焰重燃血肉。",
      ],
      passives: [
        { name: "炎核共鳴", text: "火焰分為劍、弓兩種形態：劍形態的近戰傷害隨烈焰增加，弓形態每射出一箭都會累積餘燼。" },
        { name: "浴火重燃", text: "沒有攻擊的回合把部分餘燼轉回烈焰，站在火焰或焦地上時效果加倍；以火焰擊殺敵人時立即恢復烈焰。" },
        {
          name: "浴火重生",
          text: "受到致命傷害時，若烈焰足夠就保住一口氣，化作鳳凰並在周圍鋪下焦地；燃盡的烈焰化為屏障，烈焰重新積滿時重生。",
        },
      ],
      core: [
        { level: 1, name: "炎核形變", text: "在弓與劍兩種形態之間切換。" },
        { level: 1, name: "烈焰貫星", text: "朝一個方向射出巨大火矢，貫穿沿線敵人且傷害不衰減，並留下焦地。" },
        {
          level: 3,
          name: "炎劍降臨",
          text: "凝聚火焰長劍並鎖定劍形態數回合，大幅強化近戰與暴擊；劍氣能延伸到第二格，點燃敵人與地面。",
        },
        {
          level: 5,
          name: "鳳焰天翔",
          text: "放出貫穿全場的火鳳凰，飛得越遠消耗越多烈焰、威力越強；命中處燃起焦地並使最先命中的敵人暈眩，代價是暴露自己的位置。",
        },
      ],
      cards: [
        { name: "天焚流星", text: "在一片範圍召喚火流星並附加灼燒，同時累積餘燼。" },
        { name: "炎雨", text: "一次射出多支火矢，平均分散到射程內的敵人；命中站在火焰或焦地上的敵人時，灼燒更久。" },
        { name: "餘燼回收", text: "短暫蓄力後，把所有餘燼轉回烈焰；站在火焰或焦地上時立即完成。" },
      ],
    },
    aoiro: {
      title: "青蘿（噬星荊棘）",
      description:
        "青蘿是《碎界》〈星痕紀元〉中同行一程的射手：以神經毒素逼近臨界、用藤蔓封鎖退路，再以連射引爆。她的故事、戰鬥風格與全部技能。",
      titles: "噬星荊棘、苗床棄子、翠綠災厄",
      quote: "我曾是被獻祭的棄子。",
      role: "持續輸出 · 劇毒神經控制射手",
      style: [
        "以「神經毒素」為核心的射手。毒箭在敵人身上堆疊神經毒素，每推進一個階段就施加更重的減益，逼近臨界時引爆〈神經崩潰〉。",
        "她能催生藤蔓地形封鎖退路，也能進入連射模式，把整副手牌化作免費的普通攻擊一次傾瀉。",
      ],
      passives: [
        {
          name: "連射",
          text: "進入連射狀態時，手牌暫時化為免費的青棘射擊：丟出一張牌就是一次普通攻擊，回合結束時沒用完的手牌會復原。",
        },
        { name: "毒性感知", text: "敵人的神經毒素每推進一個階段就回復 EP；每回合第一次有敵人神經崩潰時，下一個技能少花 AP。" },
      ],
      core: [
        { level: 1, name: "神經超載", text: "強化下一次普通攻擊：必定命中、一次射出多支箭，附加的神經毒素也加倍。" },
        { level: 3, name: "神經阻斷", text: "對單一目標造成毒素傷害並大量附加神經毒素；毒素夠深時，立即結算一次持續傷害。" },
        { level: 5, name: "噬星過載", text: "以永久的代價換取爆發：立即進入連射模式並大幅延伸射程，直到回合結束。" },
      ],
      cards: [
        { name: "寄生蔓延", text: "在一片範圍催生藤蔓地形，範圍內的敵人受到毒素傷害並被束縛在原地。" },
        { name: "毒棘穿刺", text: "朝一個方向射出穿透荊棘彈，每穿過一格藤蔓就附加更多神經毒素。" },
        {
          name: "荊棘共鳴",
          text: "進入共鳴：攻擊藤蔓附近的目標會讓藤蔓蔓延；攻擊藤蔓中的敵人時，共鳴擴散到周圍同樣身陷藤蔓的敵人。",
        },
      ],
    },
    kaijin: {
      title: "灰燼（末頁記錄者）",
      description:
        "灰燼是《碎界》〈星痕紀元〉同行的記錄者：召喚無面失形者佔位協戰、鋪開灰霧與褪色領域遮斷視線，並隨時與幻影換位脫身。他的故事、戰鬥風格與全部技能。",
      titles: "末頁記錄者、無觸之手、灰史校勘人",
      quote: "筆尖的沙沙聲，是我仍存在的唯一證明。",
      role: "功能控制 · 視覺干擾與召喚位移",
      style: [
        "以「失形者」與「存在值」為核心的控場記錄者。普通攻擊〈灰筆〉在命中敵人時，會順帶修補射程內己方失形者的存在值；他不靠正面強攻取勝，而是召喚無面幻影佔據關鍵格位，並以此作為遠端施法的起點。",
        "他能在戰場上鋪開剝奪增益、遲滯腳步的褪色領域，或拉起大片灰霧遮斷敵方視線；一旦被近身逼迫，也能瞬間與場上的失形者交換位置、隱入霧中脫身。",
      ],
      passives: [
        {
          name: "存在殘響",
          text: "可在場上維持數名失形者。失形者沒有生命值，改由隨灰燼最大 EP 決定的「存在值」維繫，並繼承灰燼的戰鬥屬性；每次受擊或完成行動後都會損耗存在值，歸零即消散。",
        },
      ],
      core: [
        { level: 1, name: "失形摹寫", text: "在射程內的空格召喚失形者協同作戰；場上失形者已達上限時無法施放。" },
        {
          level: 3,
          name: "褪色邊緣",
          text: "以自己或己方失形者為起點展開褪色領域：踏入其中的敵人移動受阻，並在回合開始時隨機失去正面增益；領域內的己方失形者傷害提高，重疊時效果可疊加。",
        },
        {
          level: 5,
          name: "眾相歸卷",
          text: "以自己或己方失形者為起點，將周圍敵人強制拉近並使其沉默，同時為場上所有己方失形者回復存在值，並將牠們集結至起點附近。",
        },
      ],
      cards: [
        {
          name: "移形散霧",
          text: "與指定的己方失形者瞬間交換位置；灰燼進入隱匿直到自己下次回合開始，無法被敵方指定型技能選中，被交換的失形者則回復存在值。",
        },
        {
          name: "灰幕註腳",
          text: "以自己或己方失形者為起點鋪開大片灰霧，阻擋穿過霧區的單體攻擊與技能視線，並降低霧區邊緣目標被命中的機率。",
        },
        { name: "殘頁續寫", text: "依場上所有己方失形者目前的存在值總和為灰燼回復生命，再將指定失形者的存在值補滿。" },
      ],
    },
  },
  world: {
    title: "世界觀：碎裂與碎界樹",
    description:
      "《碎界》的世界：常理與地溫退潮，先民打下界芯切離病重的大地拋入虛空。沒有誰站在世界的中心——認識斷脈封界的由來、碎界樹，以及〈風雪過境〉〈星痕紀元〉等篇章。",
    sections: [
      {
        id: "shattering",
        heading: "斷脈與封界",
        body: [
          "二十多年前，維繫天地熱量、形狀與記憶的底層常理開始不可逆地退潮。腐壞順著地脈蔓延：土地接連絕收，活人在飢寒與沉睡中一點點漏掉痛覺、記憶與五官，最終化為只會原地重複生前動作的空殼——「失形者」。",
          "為了阻止腐壞傳染整片大陸，舊世界的定脈師打下巨型界芯強行炸斷地脈，把病入膏肓的地塊切離主大陸拋進虛空，並引來終年不歇的暴風雪、長晝烈日與苦海將其死死封蓋。碎裂從來不是神明降下的天罰，而是先民在全面崩毀前，斷腕止血的最後自救。",
        ],
      },
      {
        id: "ensemble",
        heading: "在絕境裡交錯的腳步",
        body: [
          "沒有天選的救世主站在世界中心，也沒有誰能替所有人做決定。二十年後，被封蓋的碎界孤島與斷裂的主大陸雙雙耗盡生機；為了讓身邊的人活過眼前的冬天，凡人探索隊不得不踏上虛空邊緣，試圖尋找界芯、重新接通失聯的道路。",
          "留守北山風口撿回活人的白衣女子、在暗處斬斷浮橋阻止拔芯的冷酷刺客、被聚落連地切走的毒弓射手、以血肉接下火種的南方先鋒，以及靠筆尖沙沙聲對抗遺忘的無手學者——當各自的路在碎界撞上，沒有人能置身事外。",
        ],
      },
      {
        id: "battlefield",
        heading: "戰場就是碎片",
        body: [
          "在對局裡，碎裂的大地就是戰場本身。浮島之間隔著無法涉足的虛空深淵，想跨過去奇襲或撤離，就得在斷崖邊親手架起傳送門，或是就地築起高牆截斷退路。",
          "冰雪、林草、河流與焦土都會隨技能即時改寫：烈焰能把林草燒成焦土、將冰雪融化為水；寒霜則能讓河面結冰成路、在敵人腳下凝結霜刺。",
        ],
      },
    ],
    chaptersHeading: "碎界樹與篇章",
    chaptersLead:
      "碎界樹是《碎界》的篇章之樹：每一片碎界承載一段旅途，旅途交錯之處長出新的篇章。在遊戲裡，從碎界樹選擇篇章，就能進入該篇章的大廳，展開故事與對戰。",
  },
  gameplay: {
    title: "玩法說明",
    description:
      "《碎界》怎麼玩：用行動點移動、出牌與施放技能，在可即時改寫的立體地形上搶佔先機；局內升級解鎖技能，以消滅、生存或佔領取勝。另有故事、匹配、試煉與娛樂模式。",
    lead: "《碎界》是回合制策略遊戲。每一局，你帶著角色踏上由碎片拼成的立體戰場，用行動點、手牌與技能搶下位置、改寫地形，直到一方取勝。",
    sections: [
      {
        id: "turns",
        heading: "回合與行動點",
        body: [
          "每一輪隨機決定行動順序，敏捷越高越容易先動。輪到你時，用行動點（AP）移動、普通攻擊、打出卡牌、施放技能、與地形互動或建造；用完或主動結束，就換下一位。",
          "所有人都行動完之後進入事件階段：野怪與召喚物行動，地形與持續效果結算，角色也會自然獲得經驗與星幣。",
        ],
      },
      {
        id: "hand",
        heading: "手牌",
        body: [
          "開局先抽牌，之後每回合自動補牌；手牌有上限，行動階段棄牌不花行動點。",
          "對手看得到你手上有幾張牌，看不到是哪幾張。",
        ],
        terms: [
          { term: "技能牌", text: "施放角色的卡牌技能。" },
          { term: "素材牌", text: "收進素材庫，用來合成裝備與建造。" },
          { term: "效果牌", text: "回復、護盾、增益或干擾。" },
          { term: "特殊牌", text: "傳送、摸牌、降低消耗、清除冷卻或淨化。" },
        ],
      },
      {
        id: "skills",
        heading: "技能與局內等級",
        body: [
          "每位角色都有出生即生效的被動、隨局內等級解鎖的核心技能，以及抽到對應技能牌才能使用的卡牌技能。施放技能需要足夠的 AP 與 EP，並等待冷卻。",
          "等級每局從頭累積：事件階段、擊敗野怪與敵方角色都會帶來經驗。",
        ],
        terms: [
          { term: "Lv.1", text: "被動與第一個核心技能。" },
          { term: "Lv.3", text: "第二個核心技能。" },
          { term: "Lv.5", text: "終極技能。" },
        ],
      },
      {
        id: "terrain",
        heading: "地形、高低差與視野",
        body: [
          "戰場由六角格組成，地形改變移動與戰鬥：森林與碎石提供掩體，河流與藤蔓拖慢腳步，山岳擋住去路與視線，冰面讓人滑行，蒸汽遮蔽視線。",
          "地形會被技能改寫：火焰燒出焦地、把河流蒸成蒸汽，冰霜讓河面結冰。戰場也有高低之分——高處的射程與視野更好，也能利用掩體遮擋視線；要跨越高低差，得靠攀爬、樓梯或攀巖鉤。",
          "戰場籠罩在迷霧裡，只看得到視野內的敵人。",
        ],
      },
      {
        id: "building",
        heading: "建造與傳送門",
        body: [
          "素材可以就地建造：橋、樓梯、牆、防禦工事、瞭望塔、路障、拒馬與篝火，各自改變通行、視野或攻防。篝火與拒馬不分敵我，放的位置要想清楚。",
          "碎片之間隔著虛空。站在虛空邊緣，就能建起跨越虛空的傳送門，開出通往對岸的路。",
        ],
      },
      {
        id: "economy",
        heading: "野怪、星使與裝備",
        body: [
          "野怪是中立單位，分普通、精英與首領，在事件階段行動，不計入勝負；擊敗牠們能拿到素材、經驗與星幣，首領的獎勵由隊伍分享。",
          "星使是在戰場上旅行的商人，位置全圖可見；走到相鄰的格子，就能用星幣購買素材、裝備與效果牌，也能易物或出售裝備。星幣只在當局有效。",
        ],
      },
      {
        id: "victory",
        heading: "勝利條件",
        body: [
          "多數對戰以消滅取勝；首領戰採用三人合作擊敗首領，自訂房間則可以自由選擇地圖與勝利條件。故事中的戰鬥一律採用消滅。",
          "3v3 中，生命歸零的角色會倒地待救治，相鄰的隊友可以把他救回來；全隊都倒下就落敗。",
        ],
        terms: [
          { term: "消滅", text: "擊敗對方所有角色。" },
          { term: "生存", text: "在指定的回合數內存活。" },
          { term: "佔領", text: "搶下並持續控制場上的要衝點，先滿足條件的一方獲勝。" },
          { term: "擊敗首領", text: "三人同隊合作，攻下中央主城的首領。" },
        ],
      },
      {
        id: "modes",
        heading: "遊戲模式",
        body: ["從碎界樹選好篇章後，大廳分成故事與對戰。對戰有三個入口："],
        terms: [
          { term: "故事", text: "沿著篇章的劇情前進，在劇情戰鬥中對上 AI。" },
          { term: "匹配", text: "依星燼排位的玩家對戰。" },
          { term: "試煉", text: "挑戰 AI，難度分為簡單、困難與煉獄；可以一個人，也能和隊友組成 3v3。" },
          { term: "娛樂", text: "休閒對戰、佔領戰、三人合作的首領戰與自訂房間，都不計入星燼。" },
        ],
      },
      {
        id: "formats",
        heading: "對戰形式",
        body: ["匹配與試煉都可以選擇以下形式："],
        terms: [
          { term: "1v1（經典單挑）", text: "經典一對一，各控一名角色。" },
          { term: "1v1+（三角接力）", text: "每人操控三名角色，共用隊伍回合，可隨時切換。" },
          { term: "3v3（三人協同）", text: "三人一隊，每人操控一名角色。" },
        ],
      },
    ],
  },
  faq: {
    title: "常見問題",
    description:
      "《碎界》常見問題：在哪裡玩、需不需要帳號、一開始有哪些角色、有哪些模式、能不能一個人或和朋友一起玩，以及目前開放的篇章。",
    lead: "關於《碎界》最常被問到的幾件事。",
    entries: [
      {
        id: "what",
        q: "《碎界》是什麼樣的遊戲？",
        a: [
          "《碎界》（Shattered Realms）是由 Hoshivel 開發的回合制策略遊戲。每回合用行動點移動、出牌與施放角色技能，以烈焰、冰霜、毒藤與現場建造即時改寫地形，直到一方取勝；遊戲內沒有體力限制與每日打卡任務，想玩多久完全由你決定。",
        ],
        link: "gameplay",
      },
      {
        id: "where",
        q: "要去哪裡玩？需要下載嗎？",
        a: ["直接在瀏覽器裡玩，不需要下載安裝。在本站的「開始遊戲」選擇連線地區即可進入，也可以改在新分頁開啟。"],
        link: "play",
      },
      {
        id: "account",
        q: "需要帳號嗎？為什麼要登入？",
        a: [
          "《碎界》不是玩完即棄的單機網頁小遊戲，也不是隨便湊幾個匿名路人的免洗對戰，而是一部包含長線故事篇章、角色養成與公平競技的完整策略作品。透過免密碼的 Hoshi ID（支援 Passkey、信箱或第三方帳號登入），你的角色進度、戰績，以及打到一半暫停的單人對局都會安全保存在雲端——在電腦關掉網頁，換到手機或另一臺設備登入，就能直接從剛才停下的那一手無縫接力，並共用同一個帳號暢玩 Hoshivel 旗下所有作品。",
        ],
      },
      {
        id: "characters",
        q: "目前有哪些角色可以用？",
        a: [
          "目前共有白棠、暗影、赤焰、青蘿與灰燼五名角色。新帳號會先進入基本教學，完成後就能獲得白棠，其餘角色也能在遊戲過程中逐步解鎖。",
          "3v3 不限制你持有幾名角色：伺服器會替那一局補足可選的角色，只限該局使用。",
        ],
        link: "characters",
      },
      {
        id: "modes",
        q: "有哪些遊戲模式？",
        a: [
          "大廳分成故事與對戰。對戰有三個入口：匹配是依星燼排位的玩家對戰（官方不會主動在 PVP 配對中偷塞假 AI 陪打或暗箱控勝率）；試煉是標示清楚的 AI 挑戰，分簡單、困難與煉獄；娛樂包含休閒對戰、佔領戰、三人同隊攻打中央主城的首領戰與自訂房間，都不計入星燼。",
          "對戰形式有 1v1（經典單挑）、每人操控三名角色的 1v1+（三角接力），以及三人一隊的 3v3（三人協同）。",
        ],
        link: "gameplay",
      },
      {
        id: "solo",
        q: "可以一個人玩嗎？",
        a: [
          "可以。故事與試煉都能一個人對上 AI。單人故事戰鬥、單人試煉與教學可隨時暫停；關閉或斷線只會暫停並為你長期保留進度，不會催你回來，隨時重進都能從停下的那一手繼續。",
        ],
      },
      {
        id: "friends",
        q: "可以和朋友一起玩嗎？",
        a: [
          "可以。組隊與自訂房間都共用同一種房間碼：分享房間碼就能找朋友組成最多三人的隊伍，一起參加匹配、試煉或首領戰；開啟自訂房間時，同一個房間碼也能邀請雙方玩家與觀戰者入席。",
        ],
      },
      {
        id: "victory",
        q: "怎麼取勝？",
        a: [
          "多數對戰以消滅取勝：擊敗對方所有角色。另有在指定回合數內存活的生存、搶下並守住要衝點的佔領，以及三人合作攻下中央主城首領的擊敗首領；故事中的戰鬥一律採用消滅。",
        ],
        link: "gameplay",
      },
      {
        id: "languages",
        q: "支援哪些語言？",
        a: ["遊戲與本站都提供正體中文、简体中文、English 與日本語。"],
      },
      {
        id: "chapters",
        q: "目前開放到哪一章？",
        a: ["第一章〈風雪過境〉已經上線，第二章〈星痕紀元〉即將開放。"],
        link: "world",
      },
    ],
  },
};

const zhCN: PagesCopy = {
  labels: {
    titleSuffix: "｜碎界 Shattered Realms",
    breadcrumb: "页面位置",
    home: "首页",
    explore: "深入了解",
    profile: "完整介绍",
    story: "故事",
    style: "战斗风格",
    skills: "技能",
    passives: "被动",
    passivesNote: "出生即有，永久生效。",
    core: "核心技能",
    coreNote: "随局内等级解锁，固定在技能栏上。",
    ultimate: "终极",
    cards: "卡牌技能",
    cardsNote: "抽到并打出对应的技能牌时施放。",
    chapter: "登场篇章",
    others: "其他角色",
    more: "延伸阅读：",
  },
  nav: {
    characters: "角色",
    world: "世界观",
    gameplay: "玩法说明",
    faq: "常见问题",
  },
  characters: {
    title: "角色介绍",
    description:
      "认识《碎界》的五位角色——白棠、暗影、赤焰、青萝与灰烬：他们各自的处境与执念、在哪一段旅途登场，以及在战斗中擅长什么。",
  },
  character: {
    hakuto: {
      title: "白棠（雪境之棠）",
      description:
        "白棠是《碎界》〈风雪过境〉的同行者：独自在北山风口守着白花、总把没断气的活人捡回山坳的白衣女子，在后排以冰霜与冻结封锁敌人推进。她的故事、战斗风格与全部技能。",
      titles: "雪境之棠、霜华圣女、白银庭园的守望者",
      quote: "雪骨冰姿，洁白无瑕。",
      role: "控制 · 冰霜法系后排",
      style: [
        "以 EP 为核心资源的后排法系。普通攻击与技能都会在敌人身上叠加冰霜，冰霜叠满就转为冻结，让她能从后方封住对手的前进路线。",
        "她同时带着治疗、净化与冰晶护盾：消耗的 EP 越多，回复与护盾就越厚，前线的队友因此撑得更久。",
      ],
      passives: [
        { name: "霜刺", text: "普通攻击每次命中都会叠加冰霜，并定期附带按当前 EP 计算的真实伤害。" },
        { name: "冰清玉洁", text: "生命首次跌入危险区时，立即获得冰晶护盾；护盾被击破时，向周围的敌人爆发冰霜。" },
      ],
      core: [
        { level: 1, name: "风雪欲来", text: "对一片范围造成魔法伤害并附加冰霜，同时铺下暂时的冰雪地形。" },
        { level: 3, name: "白棠花开", text: "净化范围内友方（含自己）的负面状态并回复生命；消耗的 EP 越多，回复越多。" },
        {
          level: 5,
          name: "霜华永眠",
          text: "把一大片土地化为冰雪庭园，接下来数回合持续造成伤害并叠加冰霜；冰霜叠满的敌人会被冻结并承受重击。",
        },
      ],
      cards: [
        { name: "冰晶守护", text: "为自己或一名友方加上冰晶护盾；选择友方时，两人同时上盾。" },
        { name: "寒锋冰锥", text: "朝一个方向射出贯穿冰锥，对沿线每个敌人造成冰霜魔法伤害并附加冰霜。" },
        { name: "白莲圣咏", text: "立即治疗一名友方或自己；剩余与消耗的 EP 越多，回复越多。" },
      ],
    },
    shadow: {
      title: "暗影（影之君主）",
      description:
        "暗影是《碎界》中独自游走于风雪与星墟的刺客：曾自裂缝彼端生还，一次次在暗处挥刀斩断通路，在战场上以侵蚀与影子收割全场。他的故事、战斗风格与全部技能。",
      titles: "影之君主、永夜行者、如影随行",
      quote: "光明的背面，皆是我的国度。",
      role: "暗影主宰 · 黑暗操控刺客",
      style: [
        "以「侵蚀」与「影子」为核心的刺客。黑暗攻击会累积敌人的侵蚀度，侵蚀够深的敌人背后会长出紧随的影子；在自己的暗影领域里出手，侵蚀会加深得更快。",
        "他的终结是〈万影归一〉：收割全场影子，一击处决。高机动、高暴击，但防御与生命偏低，讲究进场、收割、撤离的节奏。",
      ],
      passives: [
        { name: "如影随形", text: "朝附近的目标移动时，移动所需的 AP 大幅减少。" },
        { name: "堕落于黑暗", text: "黑暗攻击把目标的侵蚀度推满时，立即造成大量侵蚀伤害；目标若幸存而生命偏低，直接处决。" },
      ],
      core: [
        { level: 1, name: "影刃", text: "朝一个方向掷出两把短刃，命中背负影子的目标时伤害更高。" },
        {
          level: 3,
          name: "永夜侵蚀",
          text: "以自身为中心展开逐回合扩张的暗影领域：被触及的敌人遭到侵蚀并减速，侵蚀够深的敌人背后会出现影子；攻击领域内的目标时，会额外加深侵蚀。",
        },
        { level: 5, name: "万影归一", text: "在自己的领域内施放：收割领域中所有影子，将目标拖到领域中心，造成随影子数量增强的侵蚀重击。" },
      ],
      cards: [
        { name: "归影", text: "在原地留下一道影子并大幅提升速度；持续期间再次施放，立即回到那个位置。" },
        { name: "影蚀共鸣", text: "本回合大幅提高攻击与技能伤害，附加的侵蚀度加倍。" },
        { name: "影袭", text: "遁到射程内目标的身后，以必定暴击的背刺重创对方并使其恐惧。" },
      ],
    },
    sekien: {
      title: "赤焰（炎阳之子）",
      description:
        "赤焰是《碎界》中以真正炎核战斗的先锋：弓剑双形态、累积余烬，倒下也能化作凤凰重燃。他的故事、战斗风格与全部技能。",
      titles: "炎阳之子、赤天烈阳、永燃之焰",
      quote: "此火非术，乃我血肉。",
      role: "输出 · 实体火焰先锋",
      style: [
        "他操控的不是魔力，而是一团真正的炎核；战斗时消耗的资源叫作烈焰。弓形态从远处点火，每一箭都累积余烬，在没有出手的回合把余烬燃回烈焰；烈焰充足时就切入剑形态，近身爆发。",
        "火焰与焦地是他的主场：站在上面时恢复更快，对身陷其中的敌人也更致命。濒死时他会化为凤凰，燃尽烈焰重燃血肉。",
      ],
      passives: [
        { name: "炎核共鸣", text: "火焰分为剑、弓两种形态：剑形态的近战伤害随烈焰增加，弓形态每射出一箭都会累积余烬。" },
        { name: "浴火重燃", text: "没有攻击的回合把部分余烬转回烈焰，站在火焰或焦地上时效果加倍；以火焰击杀敌人时立即恢复烈焰。" },
        {
          name: "浴火重生",
          text: "受到致命伤害时，若烈焰足够就保住一口气，化作凤凰并在周围铺下焦地；燃尽的烈焰化为屏障，烈焰重新积满时重生。",
        },
      ],
      core: [
        { level: 1, name: "炎核形变", text: "在弓与剑两种形态之间切换。" },
        { level: 1, name: "烈焰贯星", text: "朝一个方向射出巨大火矢，贯穿沿线敌人且伤害不衰减，并留下焦地。" },
        {
          level: 3,
          name: "炎剑降临",
          text: "凝聚火焰长剑并锁定剑形态数回合，大幅强化近战与暴击；剑气能延伸到第二格，点燃敌人与地面。",
        },
        {
          level: 5,
          name: "凤焰天翔",
          text: "放出贯穿全场的火凤凰，飞得越远消耗越多烈焰、威力越强；命中处燃起焦地并使最先命中的敌人眩晕，代价是暴露自己的位置。",
        },
      ],
      cards: [
        { name: "天焚流星", text: "在一片范围召唤火流星并附加灼烧，同时累积余烬。" },
        { name: "炎雨", text: "一次射出多支火矢，平均分散到射程内的敌人；命中站在火焰或焦地上的敌人时，灼烧更久。" },
        { name: "余烬回收", text: "短暂蓄力后，把所有余烬转回烈焰；站在火焰或焦地上时立即完成。" },
      ],
    },
    aoiro: {
      title: "青萝（噬星荆棘）",
      description:
        "青萝是《碎界》〈星痕纪元〉中同行一程的射手：以神经毒素逼近临界、用藤蔓封锁退路，再以连射引爆。她的故事、战斗风格与全部技能。",
      titles: "噬星荆棘、苗床弃子、翠绿灾厄",
      quote: "我曾是被献祭的弃子。",
      role: "持续输出 · 剧毒神经控制射手",
      style: [
        "以「神经毒素」为核心的射手。毒箭在敌人身上堆叠神经毒素，每推进一个阶段就施加更重的减益，逼近临界时引爆〈神经崩溃〉。",
        "她能催生藤蔓地形封锁退路，也能进入连射模式，把整副手牌化作免费的普通攻击一次倾泻。",
      ],
      passives: [
        {
          name: "连射",
          text: "进入连射状态时，手牌暂时化为免费的青棘射击：丢出一张牌就是一次普通攻击，回合结束时没用完的手牌会复原。",
        },
        { name: "毒性感知", text: "敌人的神经毒素每推进一个阶段就回复 EP；每回合第一次有敌人神经崩溃时，下一个技能少花 AP。" },
      ],
      core: [
        { level: 1, name: "神经超载", text: "强化下一次普通攻击：必定命中、一次射出多支箭，附加的神经毒素也加倍。" },
        { level: 3, name: "神经阻断", text: "对单一目标造成毒素伤害并大量附加神经毒素；毒素够深时，立即结算一次持续伤害。" },
        { level: 5, name: "噬星过载", text: "以永久的代价换取爆发：立即进入连射模式并大幅延伸射程，直到回合结束。" },
      ],
      cards: [
        { name: "寄生蔓延", text: "在一片范围催生藤蔓地形，范围内的敌人受到毒素伤害并被束缚在原地。" },
        { name: "毒棘穿刺", text: "朝一个方向射出穿透荆棘弹，每穿过一格藤蔓就附加更多神经毒素。" },
        {
          name: "荆棘共鸣",
          text: "进入共鸣：攻击藤蔓附近的目标会让藤蔓蔓延；攻击藤蔓中的敌人时，共鸣扩散到周围同样身陷藤蔓的敌人。",
        },
      ],
    },
    kaijin: {
      title: "灰烬（末页记录者）",
      description:
        "灰烬是《碎界》〈星痕纪元〉同行的记录者：召唤无面失形者占位协战、铺开灰雾与褪色领域遮断视线，并随时与幻影换位脱身。他的故事、战斗风格与全部技能。",
      titles: "末页记录者、无触之手、灰史校勘人",
      quote: "笔尖的沙沙声，是我仍存在的唯一证明。",
      role: "功能控制 · 视觉干扰与召唤位移",
      style: [
        "以「失形者」与「存在值」为核心的控场记录者。普通攻击〈灰笔〉在命中敌人时，会顺带修补射程内己方失形者的存在值；他不靠正面强攻取胜，而是召唤无面幻影占据关键格位，并以此作为远端施法的起点。",
        "他能在战场上铺开剥夺增益、迟滞脚步的褪色领域，或拉起大片灰雾遮断敌方视线；一旦被近身逼迫，也能瞬间与场上的失形者交换位置、隐入雾中脱身。",
      ],
      passives: [
        {
          name: "存在残响",
          text: "可在场上维持数名失形者。失形者没有生命值，改由随灰烬最大 EP 决定的「存在值」维系，并继承灰烬的战斗属性；每次受击或完成行动后都会损耗存在值，归零即消散。",
        },
      ],
      core: [
        { level: 1, name: "失形摹写", text: "在射程内的空格召唤失形者协同作战；场上失形者已达上限时无法施放。" },
        {
          level: 3,
          name: "褪色边缘",
          text: "以自己或己方失形者为起点展开褪色领域：踏入其中的敌人移动受阻，并在回合开始时随机失去正面增益；领域内的己方失形者伤害提高，重叠时效果可叠加。",
        },
        {
          level: 5,
          name: "众相归卷",
          text: "以自己或己方失形者为起点，将周围敌人强制拉近并使其沉默，同时为场上所有己方失形者回复存在值，并将它们集结至起点附近。",
        },
      ],
      cards: [
        {
          name: "移形散雾",
          text: "与指定的己方失形者瞬间交换位置；灰烬进入隐匿直到自己下次回合开始，无法被敌方指定型技能选中，被交换的失形者则回复存在值。",
        },
        {
          name: "灰幕注脚",
          text: "以自己或己方失形者为起点铺开大片灰雾，阻挡穿过雾区的单体攻击与技能视线，并降低雾区边缘目标被命中的机率。",
        },
        { name: "残页续写", text: "按场上所有己方失形者当前的存在值总和为灰烬回复生命，再将指定失形者的存在值补满。" },
      ],
    },
  },
  world: {
    title: "世界观：碎裂与碎界树",
    description:
      "《碎界》的世界：常理与地温退潮，先民打下界芯切离病重的大地抛入虚空。没有谁站在世界的中心——认识断脉封界的由来、碎界树，以及〈风雪过境〉〈星痕纪元〉等篇章。",
    sections: [
      {
        id: "shattering",
        heading: "断脉与封界",
        body: [
          "二十多年前，维系天地热量、形状与记忆的底层常理开始不可逆地退潮。腐坏顺着地脉蔓延：土地接连绝收，活人在饥寒与沉睡中一点点漏掉痛觉、记忆与五官，最终化为只会原地重复生前动作的空壳——「失形者」。",
          "为了阻止腐坏传染整片大陆，旧世界的定脉师打下巨型界芯强行炸断地脉，把病入膏肓的地块切离主大陆抛进虚空，并引来终年不歇的暴风雪、长昼烈日与苦海将其死死封盖。碎裂从来不是神明降下的天罚，而是先民在全面崩毁前，断腕止血的最后自救。",
        ],
      },
      {
        id: "ensemble",
        heading: "在绝境里交错的脚步",
        body: [
          "没有天选的救世主站在世界中心，也没有谁能替所有人做决定。二十年后，被封盖的碎界孤岛与断裂的主大陆双双耗尽生机；为了让身边的人活过眼前的冬天，凡人探索队不得不踏上虚空边缘，试图寻找界芯、重新接通失联的道路。",
          "留守北山风口捡回活人的白衣女子、在暗处斩断浮桥阻止拔芯的冷酷刺客、被聚落连地切走的毒弓射手、以血肉接下火种的南方先锋，以及靠笔尖沙沙声对抗遗忘的无手学者——当各自的路在碎界撞上，没有人能置身事外。",
        ],
      },
      {
        id: "battlefield",
        heading: "战场就是碎片",
        body: [
          "在对局里，碎裂的大地就是战场本身。浮岛之间隔着无法涉足的虚空深渊，想跨过去奇袭或撤离，就得在断崖边亲手架起传送门，或是就地筑起高墙截断退路。",
          "冰雪、林草、河流与焦土都会随技能即时改写：烈焰能把林草烧成焦土、将冰雪融化为水；寒霜则能让河面结冰成路、在敌人脚下凝结霜刺。",
        ],
      },
    ],
    chaptersHeading: "碎界树与篇章",
    chaptersLead:
      "碎界树是《碎界》的篇章之树：每一片碎界承载一段旅途，旅途交错之处长出新的篇章。在游戏里，从碎界树选择篇章，就能进入该篇章的大厅，展开故事与对战。",
  },
  gameplay: {
    title: "玩法说明",
    description:
      "《碎界》怎么玩：用行动点移动、出牌与施放技能，在可即时改写的立体地形上抢占先机；局内升级解锁技能，以消灭、生存或占领取胜。另有故事、匹配、试炼与娱乐模式。",
    lead: "《碎界》是回合制策略游戏。每一局，你带着角色踏上由碎片拼成的立体战场，用行动点、手牌与技能抢下位置、改写地形，直到一方取胜。",
    sections: [
      {
        id: "turns",
        heading: "回合与行动点",
        body: [
          "每一轮随机决定行动顺序，敏捷越高越容易先动。轮到你时，用行动点（AP）移动、普通攻击、打出卡牌、施放技能、与地形互动或建造；用完或主动结束，就换下一位。",
          "所有人都行动完之后进入事件阶段：野怪与召唤物行动，地形与持续效果结算，角色也会自然获得经验与星币。",
        ],
      },
      {
        id: "hand",
        heading: "手牌",
        body: [
          "开局先抽牌，之后每回合自动补牌；手牌有上限，行动阶段弃牌不花行动点。",
          "对手看得到你手上有几张牌，看不到是哪几张。",
        ],
        terms: [
          { term: "技能牌", text: "施放角色的卡牌技能。" },
          { term: "素材牌", text: "收进素材库，用来合成装备与建造。" },
          { term: "效果牌", text: "回复、护盾、增益或干扰。" },
          { term: "特殊牌", text: "传送、摸牌、降低消耗、清除冷却或净化。" },
        ],
      },
      {
        id: "skills",
        heading: "技能与局内等级",
        body: [
          "每位角色都有出生即生效的被动、随局内等级解锁的核心技能，以及抽到对应技能牌才能使用的卡牌技能。施放技能需要足够的 AP 与 EP，并等待冷却。",
          "等级每局从头累积：事件阶段、击败野怪与敌方角色都会带来经验。",
        ],
        terms: [
          { term: "Lv.1", text: "被动与第一个核心技能。" },
          { term: "Lv.3", text: "第二个核心技能。" },
          { term: "Lv.5", text: "终极技能。" },
        ],
      },
      {
        id: "terrain",
        heading: "地形、高低差与视野",
        body: [
          "战场由六角格组成，地形改变移动与战斗：森林与碎石提供掩体，河流与藤蔓拖慢脚步，山岳挡住去路与视线，冰面让人滑行，蒸汽遮蔽视线。",
          "地形会被技能改写：火焰烧出焦地、把河流蒸成蒸汽，冰霜让河面结冰。战场也有高低之分——高处的射程与视野更好，也能利用掩体遮挡视线；要跨越高低差，得靠攀爬、楼梯或攀岩钩。",
          "战场笼罩在迷雾里，只看得到视野内的敌人。",
        ],
      },
      {
        id: "building",
        heading: "建造与传送门",
        body: [
          "素材可以就地建造：桥、楼梯、墙、防御工事、瞭望塔、路障、拒马与篝火，各自改变通行、视野或攻防。篝火与拒马不分敌我，放的位置要想清楚。",
          "碎片之间隔着虚空。站在虚空边缘，就能建起跨越虚空的传送门，开出通往对岸的路。",
        ],
      },
      {
        id: "economy",
        heading: "野怪、星使与装备",
        body: [
          "野怪是中立单位，分普通、精英与首领，在事件阶段行动，不计入胜负；击败它们能拿到素材、经验与星币，首领的奖励由队伍分享。",
          "星使是在战场上旅行的商人，位置全图可见；走到相邻的格子，就能用星币购买素材、装备与效果牌，也能易物或出售装备。星币只在当局有效。",
        ],
      },
      {
        id: "victory",
        heading: "胜利条件",
        body: [
          "多数对战以消灭取胜；首领战采用三人合作击败首领，自定义房间则可以自由选择地图与胜利条件。故事中的战斗一律采用消灭。",
          "3v3 中，生命归零的角色会倒地待救治，相邻的队友可以把他救回来；全队都倒下就落败。",
        ],
        terms: [
          { term: "消灭", text: "击败对方所有角色。" },
          { term: "生存", text: "在指定的回合数内存活。" },
          { term: "占领", text: "抢下并持续控制场上的要冲点，先满足条件的一方获胜。" },
          { term: "击败首领", text: "三人同队合作，攻下中央主城的首领。" },
        ],
      },
      {
        id: "modes",
        heading: "游戏模式",
        body: ["从碎界树选好篇章后，大厅分成故事与对战。对战有三个入口："],
        terms: [
          { term: "故事", text: "沿着篇章的剧情前进，在剧情战斗中对上 AI。" },
          { term: "匹配", text: "按星烬排位的玩家对战。" },
          { term: "试炼", text: "挑战 AI，难度分为简单、困难与炼狱；可以一个人，也能和队友组成 3v3。" },
          { term: "娱乐", text: "休闲对战、占领战、三人合作的首领战与自定义房间，都不计入星烬。" },
        ],
      },
      {
        id: "formats",
        heading: "对战形式",
        body: ["匹配与试炼都可以选择以下形式："],
        terms: [
          { term: "1v1（经典单挑）", text: "经典一对一，各控一名角色。" },
          { term: "1v1+（三角接力）", text: "每人操控三名角色，共用队伍回合，可随时切换。" },
          { term: "3v3（三人协同）", text: "三人一队，每人操控一名角色。" },
        ],
      },
    ],
  },
  faq: {
    title: "常见问题",
    description:
      "《碎界》常见问题：在哪里玩、需不需要账号、一开始有哪些角色、有哪些模式、能不能一个人或和朋友一起玩，以及目前开放的篇章。",
    lead: "关于《碎界》最常被问到的几件事。",
    entries: [
      {
        id: "what",
        q: "《碎界》是什么样的游戏？",
        a: [
          "《碎界》（Shattered Realms）是由 Hoshivel 开发的回合制策略游戏。每回合用行动点移动、出牌与施放角色技能，以烈焰、冰霜、毒藤与现场建造即时改写地形，直到一方取胜；游戏内没有体力限制与每日打卡任务，想玩多久完全由你决定。",
        ],
        link: "gameplay",
      },
      {
        id: "where",
        q: "在哪里玩？需要下载吗？",
        a: ["直接在浏览器里玩，不需要下载安装。在本站的「开始游戏」选择连线地区即可进入，也可以改在新标签页打开。"],
        link: "play",
      },
      {
        id: "account",
        q: "需要账号吗？为什么要登录？",
        a: [
          "《碎界》不是玩完即弃的单机网页小游戏，也不是随便凑几个匿名路人的免洗对战，而是一部包含长线故事篇章、角色养成与公平竞技的完整策略作品。通过免密码的 Hoshi ID（支持 Passkey、邮箱或第三方账号登录），你的角色进度、战绩，以及打到一半暂停的单人对局都会安全保存在云端——在电脑关掉网页，换到手机或另一台设备登录，就能直接从刚才停下的那一手无缝接力，并共用同一个账号畅玩 Hoshivel 旗下所有作品。",
        ],
      },
      {
        id: "characters",
        q: "目前有哪些角色可以用？",
        a: [
          "目前共有白棠、暗影、赤焰、青萝与灰烬五名角色。新账号会先进入基本教学，完成后就能获得白棠，其余角色也能在游戏过程中逐步解锁。",
          "3v3 不限制你持有几名角色：服务器会替那一局补足可选的角色，只限该局使用。",
        ],
        link: "characters",
      },
      {
        id: "modes",
        q: "有哪些游戏模式？",
        a: [
          "大厅分成故事与对战。对战有三个入口：匹配是按星烬排位的玩家对战（官方不会主动在 PVP 匹配中偷塞假人机陪打或暗箱控胜率）；试炼是标示清楚的 AI 挑战，分简单、困难与炼狱；娱乐包含休闲对战、占领战、三人同队攻打中央主城的首领战与自定义房间，都不计入星烬。",
          "对战形式有 1v1（经典单挑）、每人操控三名角色的 1v1+（三角接力），以及三人一队的 3v3（三人协同）。",
        ],
        link: "gameplay",
      },
      {
        id: "solo",
        q: "可以一个人玩吗？",
        a: [
          "可以。故事与试炼都能一个人对上 AI。单人故事战斗、单人试炼与教学可随时暂停；关闭或断线只会暂停并为你长期保留进度，不会催你回来，随时重进都能从停下的那一手继续。",
        ],
      },
      {
        id: "friends",
        q: "可以和朋友一起玩吗？",
        a: [
          "可以。组队与自定义房间都共用同一种房间码：分享房间码就能找朋友组成最多三人的队伍，一起参加匹配、试炼或首领战；开启自定义房间时，同一个房间码也能邀请双方玩家与观战者入席。",
        ],
      },
      {
        id: "victory",
        q: "怎么取胜？",
        a: [
          "多数对战以消灭取胜：击败对方所有角色。另有在指定回合数内存活的生存、抢下并守住要冲点的占领，以及三人合作攻下中央主城首领的击败首领；故事中的战斗一律采用消灭。",
        ],
        link: "gameplay",
      },
      {
        id: "languages",
        q: "支持哪些语言？",
        a: ["游戏与本站都提供正體中文、简体中文、English 与日本語。"],
      },
      {
        id: "chapters",
        q: "目前开放到哪一章？",
        a: ["第一章〈风雪过境〉已经上线，第二章〈星痕纪元〉即将开放。"],
        link: "world",
      },
    ],
  },
};

const en: PagesCopy = {
  labels: {
    titleSuffix: " | Shattered Realms",
    breadcrumb: "Breadcrumb",
    home: "Home",
    explore: "Explore",
    profile: "Full profile",
    story: "Story",
    style: "Combat style",
    skills: "Skills",
    passives: "Passives",
    passivesNote: "Active from the start, all match long.",
    core: "Core skills",
    coreNote: "Unlock with in-match levels and stay on the skill bar.",
    ultimate: "Ultimate",
    cards: "Card skills",
    cardsNote: "Cast by drawing and playing the matching skill card.",
    chapter: "Appears in",
    others: "Other characters",
    more: "Read more: ",
  },
  nav: {
    characters: "Characters",
    world: "World",
    gameplay: "How to Play",
    faq: "FAQ",
  },
  characters: {
    title: "Characters",
    description:
      "Meet the five characters of Shattered Realms — Hakuto, Dark Shadow, Sekien, Aoiro and Kaijin: their stories, where their roads cross, and how they fight.",
  },
  character: {
    hakuto: {
      title: "Hakuto, Bloom of the Snowbound Realm",
      description:
        "Hakuto is a companion in Snowstorm's Passage: a woman in white guarding a mountain bloom and locking down foes with frost. Story, combat style and skills.",
      titles: "Bloom of the Snowbound Realm · Saint of Frostlight · Warden of the Silver Garden",
      quote: "Snow-boned, ice-graced — pure beyond blemish.",
      role: "Control · Frost backline caster",
      style: [
        "A backline caster built on EP. Her basic attacks and skills stack frost on enemies, and a full stack turns into freeze — so from the back row she can shut down the routes the other side wants to take.",
        "She also carries healing, cleansing and crystal shields. The more EP she spends, the stronger they get, keeping the front line standing longer.",
      ],
      passives: [
        { name: "Frostbarb", text: "Every basic attack that lands stacks frost, and regularly adds true damage based on her current EP." },
        { name: "Pure as Frost", text: "The first time her HP falls into danger, she gains an ice shield; when it breaks, frost bursts over the enemies around her." },
      ],
      core: [
        { level: 1, name: "Blizzard Approaches", text: "Deals magic damage over an area, applies frost and lays down snow for a short while." },
        { level: 3, name: "Crabapple Bloom", text: "Cleanses debuffs from allies in an area (herself included) and heals them; the more EP spent, the bigger the heal." },
        {
          level: 5,
          name: "Eternal Frost",
          text: "Turns a wide field into a frozen garden that keeps dealing damage and stacking frost for several turns; enemies who reach a full stack freeze and take a heavy hit.",
        },
      ],
      cards: [
        { name: "Crystal Guard", text: "Shields herself or an ally; choosing an ally shields both of them at once." },
        { name: "Frostfang Lance", text: "Fires a piercing ice lance in one direction, dealing frost magic damage and frost to every enemy in its path." },
        { name: "White Lotus Hymn", text: "Instantly heals an ally or herself; both her remaining EP and the EP spent make the heal bigger." },
      ],
    },
    shadow: {
      title: "Dark Shadow, Lord of Shadows",
      description:
        "Dark Shadow is a lone assassin roaming blizzards and star-ruins in Shattered Realms, severing realm crossings and harvesting foes with erosion and shadows.",
      titles: "Lord of Shadows · Walker of the Eternal Night · The Ever-Following Shade",
      quote: "All that lies behind the light is my dominion.",
      role: "Shadow sovereign · Dark-control assassin",
      style: [
        "An assassin built around erosion and shadows. His dark attacks build up an enemy's erosion, and once it runs deep enough a shadow clings to that enemy's back. Striking inside his own shadow domain deepens the erosion faster.",
        "His finisher is All Shadows as One: he harvests every shadow on the field for a single executing blow. High mobility and crit, low defence and HP — he dives in, harvests and gets out.",
      ],
      passives: [
        { name: "Like a Shadow", text: "Moving toward a nearby target costs far less AP." },
        { name: "Fall into Darkness", text: "When a dark attack fills a target's erosion, it takes heavy erosion damage at once; a survivor left on low HP is executed." },
      ],
      core: [
        { level: 1, name: "Shadow Blade", text: "Throws two short blades in one direction; they hit harder against a target carrying a shadow." },
        {
          level: 3,
          name: "Eternal Erosion",
          text: "Unfurls a shadow domain around him that grows every turn. Enemies it touches are eroded and slowed, deep erosion grows a shadow on their backs, and attacks on targets inside the domain erode them further.",
        },
        { level: 5, name: "All Shadows as One", text: "Cast inside his domain: harvests every shadow in it, drags the target to the centre and lands an erosion strike that grows with each shadow taken." },
      ],
      cards: [
        { name: "Return to Shadow", text: "Leaves a shadow where he stands and greatly raises his speed; casting again while it lasts brings him straight back." },
        { name: "Shadow Resonance", text: "For this turn, sharply raises his attack and skill damage and doubles the erosion he applies." },
        { name: "Shadow Strike", text: "Slips behind a target in range for a guaranteed critical backstab that leaves it afraid." },
      ],
    },
    sekien: {
      title: "Sekien, Son of the Blazing Sun",
      description:
        "Sekien is the Shattered Realms vanguard who fights with a living flame core: bow and sword, banked Ember, a phoenix rebirth. His story, style and skills.",
      titles: "Son of the Blazing Sun · Fierce Sun of the Crimson Sky · The Everburning Flame",
      quote: "This fire is no spell — it is my flesh and blood.",
      role: "Damage · Embodied-flame vanguard",
      style: [
        "He wields no mana but a literal flame core, and the resource he burns in a fight is Flame. In bow form he sets fires from afar and every arrow banks Ember, which he rekindles into Flame on turns he holds his fire; with Flame to spare he switches to sword form for close-range burst.",
        "Fire and scorched ground are his home turf: he recovers faster standing on them, and enemies caught in them suffer more. On the brink of death he becomes a phoenix, burning all his Flame to reforge his flesh.",
      ],
      passives: [
        { name: "Flame Core Resonance", text: "His flame takes a sword or bow form: in sword form his melee damage grows with Flame; in bow form every shot banks Ember." },
        { name: "Rekindle", text: "On turns he doesn't attack, part of his Ember turns back into Flame, doubled on fire or scorched ground; a fire kill restores Flame at once." },
        {
          name: "Phoenix Rebirth",
          text: "A fatal blow with enough Flame leaves him clinging to life as a phoenix, scorching the ground around him; his Flame becomes a barrier, and once it fills again he is reborn.",
        },
      ],
      core: [
        { level: 1, name: "Flame Core Morph", text: "Switches between bow and sword form." },
        { level: 1, name: "Blazing Starlance", text: "Fires a giant arrow in one direction that pierces every enemy in line without losing damage, leaving scorched ground behind." },
        {
          level: 3,
          name: "Flame Blade Descent",
          text: "Forges a flame sword and locks him into sword form for a few turns, greatly boosting melee damage and crits; sword-qi reaches a second tile and sets enemies and ground alight.",
        },
        {
          level: 5,
          name: "Phoenix Ascension",
          text: "Looses a phoenix that pierces the whole field, burning more Flame and hitting harder the farther it flies; it scorches the impact and stuns the first enemy hit — at the price of revealing where he stands.",
        },
      ],
      cards: [
        { name: "Heaven's Meteors", text: "Calls meteors onto an area, adding burn and banking Ember." },
        { name: "Flame Rain", text: "Looses a volley of fire arrows spread across the enemies in range; enemies standing on fire or scorched ground burn longer." },
        { name: "Ember Reclaim", text: "After briefly charging, turns all his Ember into Flame — instantly if he stands on fire or scorched ground." },
      ],
    },
    aoiro: {
      title: "Aoiro, Star-Devouring Bramble",
      description:
        "Aoiro is the archer of Shattered Realms who walks one stretch of the Age of Starmarks: neurotoxin to the brink, vines to cut off escape, then rapid fire.",
      titles: "Star-Devouring Bramble · Castaway of the Seedbed · The Verdant Calamity",
      quote: "I was the offering they cast away.",
      role: "Sustained DPS · Venom neuro-control archer",
      style: [
        "An archer built around neurotoxin. Her venom arrows stack it on enemies; each stage it climbs adds a heavier debuff, and at the brink it detonates as Neural Collapse.",
        "She grows vine fields to cut off escape routes, and can enter rapid-fire mode to pour out her whole hand as free basic attacks.",
      ],
      passives: [
        {
          name: "Rapid-fire",
          text: "In rapid-fire, every card in her hand briefly becomes a free Green-Thorn Shot: each card she spends is one basic attack, and unused cards come back when the turn ends.",
        },
        { name: "Toxic Perception", text: "She recovers EP each time an enemy's neurotoxin climbs a stage; the first Neural Collapse each turn makes her next skill cost less AP." },
      ],
      core: [
        { level: 1, name: "Neural Overload", text: "Charges her next basic attack: it cannot miss, fires several arrows at once and applies double neurotoxin." },
        { level: 3, name: "Neural Blockade", text: "Deals poison damage to one target and applies a heavy dose of neurotoxin; if the venom runs deep enough, its damage over time ticks at once." },
        { level: 5, name: "Star-Devouring Overload", text: "Trades a permanent cost for a burst: she enters rapid-fire at once with greatly extended range until the turn ends." },
      ],
      cards: [
        { name: "Parasitic Spread", text: "Grows a vine field over an area; enemies inside take poison damage and are rooted in place." },
        { name: "Venom Pierce", text: "Fires a piercing thorn bolt in one direction; every vine tile it crosses adds more neurotoxin." },
        {
          name: "Thorn Resonance",
          text: "Enters resonance: hitting a target near vines makes the vines spread, and striking a vine-bound enemy resonates to the vine-bound enemies around it.",
        },
      ],
    },
    kaijin: {
      title: "Kaijin, Recorder of the Final Page",
      description:
        "Kaijin is a traveling chronicler in Age of Starmarks: he summons faceless Remnants, spreads sight-blocking grey mist, and swaps places with phantoms.",
      titles: "Recorder of the Final Page · The Untouching Hand · Proofreader of Ashen History",
      quote: "The scratch of a pen is my only proof that I still exist.",
      role: "Utility control · Visual denial and summon repositioning",
      style: [
        "A control-oriented chronicler built around Remnants and Stability. His basic attack, Ashen Stroke, restores Stability to a damaged allied Remnant in range whenever he strikes; rather than forcing head-on brawls, he summons faceless phantoms to claim key tiles and act as remote anchors for his skills.",
        "He can unfurl Fading Domains that strip buffs and hinder enemy movement, or lay wide banks of grey fog that sever line of sight — and when pressured up close, instantly trade places with an active Remnant and slip unseen into the mist.",
      ],
      passives: [
        {
          name: "Resonant Echoes",
          text: "Maintains several Remnants on the field. Remnants have no HP; instead they rely on Stability scaled from Kaijin's max EP and inherit his combat stats, losing Stability whenever hit or after acting and vanishing once it runs out.",
        },
      ],
      core: [
        { level: 1, name: "Remnant Inscription", text: "Summons a Remnant onto an empty tile in range; cannot be cast while at the field limit." },
        {
          level: 3,
          name: "Fading Edge",
          text: "Anchors on Kaijin or an allied Remnant to lay a Fading Domain: enemies inside face hindered movement and lose random buffs at turn start, while allied Remnants inside deal increased damage, stacking where domains overlap.",
        },
        {
          level: 5,
          name: "Convergence of Echoes",
          text: "Anchors on Kaijin or an allied Remnant to pull nearby enemies inward and silence them, restore Stability to all allied Remnants, and gather them onto open tiles around the anchor.",
        },
      ],
      cards: [
        {
          name: "Shifted Smoke",
          text: "Instantly swaps places with a chosen allied Remnant; Kaijin becomes Hidden until his next turn begins so enemy targeted skills cannot select him, while the swapped Remnant restores Stability.",
        },
        {
          name: "Ashen Footnote",
          text: "Anchors on Kaijin or an allied Remnant to lay wide grey fog that blocks single-target line of sight across its interior and makes targets along its edge harder to hit.",
        },
        { name: "Unfinished Continuance", text: "Heals Kaijin based on the combined Stability of all allied Remnants on the field, then restores a chosen Remnant to full Stability." },
      ],
    },
  },
  world: {
    title: "The World: the Shattering and the Shattered Realms Tree",
    description:
      "The world of Shattered Realms: fading warmth, severed ley lines, and fragments cast into the void. Explore the Shattering and the Shattered Realms Tree.",
    sections: [
      {
        id: "shattering",
        heading: "Severed ley lines and sealed realms",
        body: [
          "Over twenty years ago, the underlying order sustaining warmth, form and memory began to ebb away for good. Rot spread along the ley lines: harvests failed year after year, and in hunger, cold and sleep the living slowly leaked away pain, memory and features until they became hollow shells repeating old motions in place — the Remnants.",
          "To keep that rot from infecting the entire continent, ancient ley-wardens drove colossal realm cores into the earth to blow the ley lines apart, casting blighted regions into the void and sealing them beneath endless blizzards, unsetting suns and bitter seas. The Shattering was never divine punishment; it was humanity's last desperate amputation before total collapse.",
        ],
      },
      {
        id: "ensemble",
        heading: "Footsteps crossing at the brink",
        body: [
          "No chosen savior stands at the center of this world, and nobody gets to decide for everyone else. Twenty years on, the sealed island fragments and the severed mainland have both spent the last of their strength; simply to get the people beside them through another winter, mortal expeditions step out onto the edge of the void in search of realm cores and lost roads.",
          "A woman in white hauling the living back to a windswept mountain hollow, a cold assassin cutting down floating bridges from the dark, a venom-bow archer severed away with her blighted land, a southern vanguard carrying fire in his own flesh, and a handless scholar fighting oblivion through the scratch of an ink brush — when their roads collide across the fragments, nobody stands aside.",
        ],
      },
      {
        id: "battlefield",
        heading: "The battlefield is a fragment",
        body: [
          "In a match, the shattered earth is the battlefield itself. Impassable void chasms divide floating islands; to cross for a raid or retreat, you build portals at the cliff's edge with your own hands or raise walls on the spot to cut off pursuit.",
          "Snow, woods, rivers and scorched earth are rewritten in real time by skills: flame burns grassland into scorched ground and melts snow into water, while frost freezes rivers into roads and forms piercing frostbarbs underfoot.",
        ],
      },
    ],
    chaptersHeading: "The Shattered Realms Tree and its chapters",
    chaptersLead:
      "The Shattered Realms Tree is the tree of chapters: every realm-fragment holds a journey, and new chapters grow where journeys cross. In the game you pick a chapter from the tree to enter its lobby, where its story and battles begin.",
  },
  gameplay: {
    title: "How to Play",
    description:
      "How Shattered Realms plays: spend AP to move, play cards and cast skills on shifting terrain, level up mid-match, and eliminate, survive or capture.",
    lead: "Shattered Realms is a turn-based strategy game. Each match, you lead your characters onto a battlefield pieced together from drifting fragments and use action points, cards and skills to claim ground and reshape the terrain until one side wins.",
    sections: [
      {
        id: "turns",
        heading: "Turns and action points",
        body: [
          "Turn order is random each round, and higher Agility makes going first more likely. On your turn you spend action points (AP) to move, make basic attacks, play cards, cast skills, interact with terrain or build; when they run out or you end your turn, the next character goes.",
          "Once everyone has acted comes the event phase: wild monsters and summons act, terrain and ongoing effects resolve, and characters earn experience and Star Coins.",
        ],
      },
      {
        id: "hand",
        heading: "Your hand",
        body: [
          "You draw at the start of a match and again every turn. Your hand has a limit, and discarding during the action phase costs no AP.",
          "Opponents can see how many cards you hold, but not which ones.",
        ],
        terms: [
          { term: "Skill cards", text: "Cast your character's card skills." },
          { term: "Material cards", text: "Go into your stockpile, for crafting equipment and building." },
          { term: "Effect cards", text: "Heal, shield, buff or disrupt." },
          { term: "Special cards", text: "Teleport, draw, cut costs, reset cooldowns or cleanse." },
        ],
      },
      {
        id: "skills",
        heading: "Skills and in-match levels",
        body: [
          "Every character has passives that work from the start, core skills that unlock as they level up during the match, and card skills cast by playing the matching skill card. Skills need enough AP and EP, and have cooldowns.",
          "Levels start over every match: the event phase and defeating monsters and enemy characters all give experience.",
        ],
        terms: [
          { term: "Lv.1", text: "Passives and the first core skill." },
          { term: "Lv.3", text: "The second core skill." },
          { term: "Lv.5", text: "The ultimate." },
        ],
      },
      {
        id: "terrain",
        heading: "Terrain, elevation and vision",
        body: [
          "The battlefield is a hex grid, and terrain shapes movement and combat: forests and rubble give cover, rivers and vines slow you down, mountains block the way and the view, ice makes you slide, and steam blocks line of sight.",
          "Skills rewrite terrain: fire scorches the ground and boils rivers into steam, and frost freezes the water. The field has elevation too — higher ground extends range and vision and lets cover block line of sight, and you cross height gaps by climbing, with stairs or with a grappling hook.",
          "Fog covers the field: you only see enemies within your vision.",
        ],
      },
      {
        id: "building",
        heading: "Building and portals",
        body: [
          "Materials let you build on the spot: bridges, stairs, walls, fortifications, watchtowers, barricades, spike barriers and campfires, each changing movement, vision or the fight. Campfires and spike barriers treat friend and foe alike, so place them with care.",
          "The void separates the fragments. Stand at its edge and you can build a portal across it, opening a way to the far side.",
        ],
      },
      {
        id: "economy",
        heading: "Monsters, Star Envoys and equipment",
        body: [
          "Wild monsters are neutral common, elite or boss units. They act in the event phase and never count toward victory; defeating them grants materials, experience and Star Coins, and boss rewards are shared by the team.",
          "Star Envoys are merchants who travel the battlefield, and everyone can see where they are. Stand next to one to buy materials, equipment and effect cards with Star Coins, barter, or sell equipment. Star Coins last only for the current match.",
        ],
      },
      {
        id: "victory",
        heading: "Victory conditions",
        body: [
          "Most matches are won by elimination; Boss Raid teams three allies against a central boss, while custom rooms can pick any map and victory condition. Story battles always use elimination.",
          "In 3v3, a character whose HP hits zero is downed, and an adjacent teammate can bring them back; when the whole team is down, the team loses.",
        ],
        terms: [
          { term: "Eliminate", text: "Defeat all of the enemy's characters." },
          { term: "Survive", text: "Stay alive for a set number of turns." },
          { term: "Capture", text: "Seize and hold the strongpoints on the field; the first side to meet the condition wins." },
          { term: "Defeat Boss", text: "Three allies team up to bring down the Boss in the central citadel." },
        ],
      },
      {
        id: "modes",
        heading: "Game modes",
        body: ["Once you pick a chapter from the Shattered Realms Tree, its lobby offers Story and Battle. Battle has three entries:"],
        terms: [
          { term: "Story", text: "Follow the chapter's story and face the AI in story battles." },
          { term: "Matchmaking", text: "Ranked battles against other players, matched by embers." },
          { term: "Trial", text: "Challenge the AI on Easy, Hard or Inferno, on your own or as a 3v3 team with friends." },
          { term: "Unranked", text: "Casual battles, Capture, co-op Boss Raid and custom rooms, none of which affect embers." },
        ],
      },
      {
        id: "formats",
        heading: "Battle formats",
        body: ["Matchmaking and Trial both offer these formats:"],
        terms: [
          { term: "1v1 (classic duel)", text: "The classic duel, one character each." },
          { term: "1v1+ (3-hero relay)", text: "Command three characters on a shared team turn and switch between them freely." },
          { term: "3v3 (3-player team)", text: "Two teams of three, one character per player." },
        ],
      },
    ],
  },
  faq: {
    title: "FAQ",
    description:
      "Shattered Realms FAQ: where to play, accounts, starting characters, game modes, playing solo or with friends, and which chapters are out.",
    lead: "The questions we hear most about Shattered Realms.",
    entries: [
      {
        id: "what",
        q: "What kind of game is Shattered Realms?",
        a: [
          "Shattered Realms (碎界) is a turn-based strategy game developed by Hoshivel. Each turn you spend action points to move, play cards and cast skills—rewriting terrain on the fly with fire, frost, vines and field fortifications until one side wins, with no stamina caps or daily chores gating your play.",
        ],
        link: "gameplay",
      },
      {
        id: "where",
        q: "Where do I play? Do I need to download anything?",
        a: ["It runs in your browser, with nothing to download or install. Choose a connection region under Play on this site to jump in, or open the game in a new tab."],
        link: "play",
      },
      {
        id: "account",
        q: "Do I need an account? Why sign in?",
        a: [
          "Shattered Realms isn't a disposable single-session web toy or an anonymous throwaway brawler — it is a full strategy game with long-form story chapters, character progression and fair competition. With passwordless Hoshi ID (via Passkey, email or third-party sign-in), your roster progress, match record and paused solo matches stay safely in the cloud: close the tab on your desktop, sign in on your phone or another device, pick up from the exact move where you stopped, and use one account across every Hoshivel title.",
        ],
      },
      {
        id: "characters",
        q: "Which characters are available?",
        a: [
          "Five characters are currently playable: Hakuto, Dark Shadow, Sekien, Aoiro and Kaijin. New accounts begin with the Basic tutorial to earn Hakuto, and unlock the rest through play.",
          "3v3 has no minimum on how many characters you own: the server fills in characters you can pick for that match, for that match only.",
        ],
        link: "characters",
      },
      {
        id: "modes",
        q: "What game modes are there?",
        a: [
          "The lobby has Story and Battle. Battle has three entries: Matchmaking is ranked play against other players matched by embers (we never slip fake official AI bots into PVP queues or rig win rates); Trial pits you against clearly labeled AI on Easy, Hard or Inferno; Unranked covers casual battles, Capture, three-player co-op Boss Raid and custom rooms, none of which affect embers.",
          "Formats are 1v1 (classic duel), 1v1+ (3-hero relay, three characters per player) and 3v3 (3-player team).",
        ],
        link: "gameplay",
      },
      {
        id: "solo",
        q: "Can I play on my own?",
        a: [
          "Yes. Story and Trial both let you face the AI alone. Solo story battles, solo Trials and tutorials can be paused at any time; closing the tab or disconnecting simply pauses and preserves your progress long-term without nagging you back, ready to resume from the exact move whenever you return.",
        ],
      },
      {
        id: "friends",
        q: "Can I play with friends?",
        a: [
          "Yes. Parties and custom rooms share one kind of room code: share a room code to form a team of up to three for Matchmaking, Trial or Boss Raid, or open a custom room where the same room code invites both teams and spectators.",
        ],
      },
      {
        id: "victory",
        q: "How do I win?",
        a: [
          "Most matches are won by elimination: defeat all of the enemy's characters. Other modes use Survive (last a set number of turns), Capture (seize and hold strongpoints) or Defeat Boss (three allies team up against the central citadel's Boss). Story battles always use elimination.",
        ],
        link: "gameplay",
      },
      {
        id: "languages",
        q: "Which languages are supported?",
        a: ["The game and this site are available in 正體中文, 简体中文, English and 日本語."],
      },
      {
        id: "chapters",
        q: "Which chapters are out?",
        a: ["Chapter 1, Snowstorm's Passage, is live. Chapter 2, Age of Starmarks, is coming soon."],
        link: "world",
      },
    ],
  },
};

const ja: PagesCopy = {
  labels: {
    titleSuffix: "｜砕界 Shattered Realms",
    breadcrumb: "パンくずリスト",
    home: "ホーム",
    explore: "もっと知る",
    profile: "詳しく見る",
    story: "物語",
    style: "戦い方",
    skills: "スキル",
    passives: "パッシブ",
    passivesNote: "最初から常に効果を発揮します。",
    core: "コアスキル",
    coreNote: "対戦中のレベルで解放され、スキルバーに常駐します。",
    ultimate: "アルティメット",
    cards: "カードスキル",
    cardsNote: "対応するスキルカードを引いて使うと発動します。",
    chapter: "登場する章",
    others: "ほかのキャラクター",
    more: "関連ページ：",
  },
  nav: {
    characters: "キャラクター",
    world: "世界観",
    gameplay: "遊び方",
    faq: "よくある質問",
  },
  characters: {
    title: "キャラクター紹介",
    description:
      "『砕界』の 5 人のキャラクター——白棠・暗影・赤焰・青蘿・灰燼。それぞれの境遇と執念、どの旅路で出会い、戦いで何を得意とするのかを紹介します。",
  },
  character: {
    hakuto: {
      title: "白棠（雪境の棠）",
      description:
        "白棠は『砕界』〈風雪の通り道〉の同行者。北山の風口で白い花を守り、雪に倒れた生者を拾い帰る白衣の女性で、氷霜と凍結で敵の進路を封じる後衛の術者。物語・戦い方・全スキルを紹介します。",
      titles: "雪境の棠、霜華の聖女、白銀の庭園の守り手",
      quote: "雪の骨、氷の姿。白きこと、汚れひとつなく。",
      role: "コントロール · 氷霜系の後衛",
      style: [
        "EP を土台に戦う後衛の術者。通常攻撃とスキルで敵に氷霜を重ね、重なりきると凍結に変わる。後方から相手の進路を封じられる。",
        "治療・浄化・氷晶シールドも備える。EP を多く使うほど回復とシールドは厚くなり、前線の味方を長く支えられる。",
      ],
      passives: [
        { name: "霜刺", text: "通常攻撃が当たるたびに氷霜を重ね、ときおり現在の EP に応じた確定ダメージを上乗せする。" },
        { name: "氷清玉潔", text: "HP が初めて危険域に落ちたとき、氷晶シールドを得る。シールドが砕かれると、周囲の敵に氷霜が炸裂する。" },
      ],
      core: [
        { level: 1, name: "風雪来たる", text: "範囲に魔法ダメージを与えて氷霜を付与し、しばらくのあいだ地面を雪氷に変える。" },
        { level: 3, name: "白棠花開", text: "範囲内の味方（自分を含む）の弱体を浄化して HP を回復する。消費した EP が多いほど回復量も増える。" },
        {
          level: 5,
          name: "霜華永眠",
          text: "広い大地を氷雪の庭園に変え、数ターンにわたってダメージと氷霜を重ねる。氷霜が重なりきった敵は凍結し、大きなダメージを受ける。",
        },
      ],
      cards: [
        { name: "氷晶守護", text: "自分か味方ひとりに氷晶シールドを付与する。味方を選ぶと、自分とその味方の両方にかかる。" },
        { name: "寒鋒氷錐", text: "指定した方向へ貫通する氷錐を放ち、線上の敵すべてに氷霜魔法ダメージと氷霜を与える。" },
        { name: "白蓮聖詠", text: "味方か自分を即座に治療する。残りの EP と消費した EP が多いほど回復量も増える。" },
      ],
    },
    shadow: {
      title: "暗影（影の君主）",
      description:
        "暗影は『砕界』で風雪と星墟をひとり渡り歩くアサシン。裂け目の向こう側から生還し、闇から刃を振るって通り道を断つ。戦場では侵蝕と影で敵を刈り取る。物語・戦い方・全スキルを紹介します。",
      titles: "影の君主、永夜の歩む者、影の如く付き従う者",
      quote: "光の裏側は、すべて我が国。",
      role: "影の支配者 · 暗黒操作型アサシン",
      style: [
        "「侵蝕」と「影」を核とするアサシン。暗黒属性の攻撃で敵の侵蝕度を積み上げ、侵蝕が深まった敵の背後には影が貼りつく。自分の暗影領域の中で攻撃すると、侵蝕はさらに速く深まる。",
        "とどめは〈万影帰一〉。戦場の影をすべて刈り取り、一撃で仕留める。機動力と会心は高いが、防御と HP は低い——飛び込み、刈り取り、退く戦い方だ。",
      ],
      passives: [
        { name: "影の如く", text: "近くの対象へ向かって移動するとき、移動の AP 消費が大きく下がる。" },
        { name: "闇への墜落", text: "暗黒属性の攻撃で対象の侵蝕度が満ちると、即座に大きな侵蝕ダメージを与える。生き残っても HP が少なければ、そのまま処刑する。" },
      ],
      core: [
        { level: 1, name: "影刃", text: "指定した方向へ短刃を二本放つ。影を背負った対象にはより大きなダメージを与える。" },
        {
          level: 3,
          name: "永夜侵蝕",
          text: "自分を中心に、ターンごとに広がる暗影領域を展開する。触れた敵は侵蝕されて減速し、侵蝕が深まった敵の背後には影が生まれる。領域内の対象への攻撃は、さらに侵蝕を深める。",
        },
        { level: 5, name: "万影帰一", text: "自分の領域の中で使う。領域内の影をすべて刈り取って対象を中心へ引きずり込み、刈り取った影の数だけ強まる侵蝕の一撃を与える。" },
      ],
      cards: [
        { name: "帰影", text: "その場に影を残し、速度を大きく上げる。持続中にもう一度使うと、その位置へ即座に戻る。" },
        { name: "影蝕共鳴", text: "このターン、攻撃力とスキルダメージが大きく上がり、付与する侵蝕度が倍になる。" },
        { name: "影襲", text: "射程内の対象の背後へ影で回り込み、確定会心の背刺しを与えて恐怖させる。" },
      ],
    },
    sekien: {
      title: "赤焰（炎陽の子）",
      description:
        "赤焰は『砕界』で本物の炎核を操る先鋒。弓と剣の二形態で余燼をため、倒れても鳳凰となって燃え直る。物語・戦い方・全スキルを紹介します。",
      titles: "炎陽の子、赤天の烈日、永く燃ゆる焰",
      quote: "この火は術にあらず、我が血肉なり。",
      role: "アタッカー · 実体を持つ炎の先鋒",
      style: [
        "彼が操るのは魔力ではなく、正真正銘の炎核。戦いで燃やす資源は烈焰だ。弓形態では遠くから火を放ち、射るたびに余燼をため、撃たなかったターンにそれを烈焰へ戻す。烈焰が十分にあれば剣形態に切り替え、近距離で一気に攻める。",
        "火炎と焦土は彼の領分。その上に立てば回復が速まり、そこに囚われた敵はより大きな痛手を負う。死の淵では鳳凰と化し、烈焰を燃やし尽くして血肉を作り直す。",
      ],
      passives: [
        { name: "炎核共鳴", text: "炎は剣と弓、ふたつの形態をとる。剣形態では烈焰に応じて近接ダメージが上がり、弓形態では射るたびに余燼がたまる。" },
        { name: "浴火再燃", text: "攻撃しなかったターンは余燼の一部が烈焰に戻る（火炎や焦土の上では倍）。火で敵を倒すと、即座に烈焰が回復する。" },
        {
          name: "浴火重生",
          text: "烈焰が十分にあれば、致命傷を受けても踏みとどまり、鳳凰となって周囲を焦土に変える。燃え尽きた烈焰は障壁となり、烈焰が再び満ちると復活する。",
        },
      ],
      core: [
        { level: 1, name: "炎核変形", text: "弓形態と剣形態を切り替える。" },
        { level: 1, name: "烈焰貫星", text: "指定した方向へ巨大な火矢を放ち、線上の敵を減衰なしで貫いて焦土を残す。" },
        {
          level: 3,
          name: "炎剣降臨",
          text: "炎を長剣に凝らし、数ターンのあいだ剣形態に固定する。近接ダメージと会心が大きく上がり、剣気は二マス目まで届いて敵と地面を燃やす。",
        },
        {
          level: 5,
          name: "鳳焰天翔",
          text: "戦場を端まで貫く火の鳳凰を放つ。遠くへ飛ぶほど烈焰を多く使い、威力も増す。着弾点は焦土となり、最初に当たった敵をスタンさせるが、引き換えに自分の位置も露見する。",
        },
      ],
      cards: [
        { name: "天焚流星", text: "範囲に火の流星を呼び、火傷を与えて余燼をためる。" },
        { name: "炎雨", text: "火矢を一度に何本も放ち、射程内の敵に振り分ける。火炎や焦土の上にいる敵は、火傷が長引く。" },
        { name: "余燼回収", text: "短く力をためてから、すべての余燼を烈焰に変える。火炎や焦土の上ならその場で発動する。" },
      ],
    },
    aoiro: {
      title: "青蘿（星を喰らう荊）",
      description:
        "青蘿は『砕界』〈星痕の紀元〉を一区間ともに往く射手。神経毒を臨界まで押し上げ、蔓で退路を塞ぎ、連射で爆ぜさせる。物語・戦い方・全スキルを紹介します。",
      titles: "星を喰らう荊棘、苗床の捨て子、翠緑の災厄",
      quote: "わたしは、捧げられて捨てられた子。",
      role: "継続アタッカー · 猛毒と神経操作の射手",
      style: [
        "「神経毒」を核とする射手。毒矢で敵に神経毒を積み上げ、段階が上がるごとに重い弱体を重ね、臨界に達すると〈神経崩壊〉が炸裂する。",
        "蔓の地形を育てて退路を塞ぎ、連射モードに入れば手札まるごとを無償の通常攻撃として撃ち込める。",
      ],
      passives: [
        {
          name: "連射",
          text: "連射状態に入ると、手札が一時的に無償の青棘射撃になる。手札を一枚使うごとに通常攻撃一回となり、使わなかった手札はターン終了時に戻る。",
        },
        { name: "毒性感知", text: "敵の神経毒が段階を上げるたびに EP が回復する。毎ターン最初に敵が神経崩壊を起こすと、次のスキルの AP 消費が下がる。" },
      ],
      core: [
        { level: 1, name: "神経過負荷", text: "次の通常攻撃を強化する。必ず命中し、一度に何本も矢を放ち、付与する神経毒も倍になる。" },
        { level: 3, name: "神経遮断", text: "単体に毒ダメージを与え、神経毒を大量に付与する。毒が十分に深ければ、その場で継続ダメージが一回発生する。" },
        { level: 5, name: "噬星過負荷", text: "永続の代償と引き換えに爆発力を得る。ターン終了まで、即座に連射モードに入り、射程も大きく伸びる。" },
      ],
      cards: [
        { name: "寄生蔓延", text: "範囲に蔓の地形を育てる。範囲内の敵は毒ダメージを受け、その場に束縛される。" },
        { name: "毒棘穿刺", text: "指定した方向へ貫通する荊棘の弾を放つ。蔓のマスを通り抜けるごとに、付与する神経毒が増える。" },
        {
          name: "荊棘共鳴",
          text: "共鳴状態に入る。蔓の近くの対象を攻撃すると蔓が広がり、蔓に囚われた敵を攻撃すると、周囲で同じく蔓に囚われた敵にも共鳴する。",
        },
      ],
    },
    kaijin: {
      title: "灰燼（末頁の記録者）",
      description:
        "灰燼は『砕界』〈星痕の紀元〉に同行する記録者。顔のない失形者を召喚して要所を押さえ、視界を遮る灰霧と褪色領域を敷き、幻影と入れ替わって離脱する。物語・戦い方・全スキルを紹介します。",
      titles: "末頁の記録者、触れざる手、灰の史書の校訂者",
      quote: "ペン先のかさかさという音だけが、私がまだ在ることの証だ。",
      role: "機能型コントロール · 視界妨害と召喚による位置取り",
      style: [
        "「失形者」と「存在値」を軸に戦場を制する記録者。通常攻撃〈灰筆〉は敵を打ちながら射程内の自陣の失形者の存在値を補う。正面からの力押しではなく、顔のない幻影を要所に立たせ、そこを遠隔スキルの起点として立ち回る。",
        "強化を剥がし足取りを鈍らせる褪色領域や、視線を遮る広い灰霧を戦場に敷き詰めることができ、接近されても場の失形者と瞬時に位置を入れ替えて霧の中へ身を隠せる。",
      ],
      passives: [
        {
          name: "存在残響",
          text: "場に複数の失形者を維持できる。失形者に HP はなく、灰燼の最大 EP に応じて決まる「存在値」で保たれ、灰燼の戦闘ステータスを受け継ぐ。被弾や行動のたびに存在値が減り、尽きると消散する。",
        },
      ],
      core: [
        { level: 1, name: "失形模写", text: "射程内の空きマスに失形者を召喚して共に戦わせる。場の失形者が上限に達しているときは使えない。" },
        {
          level: 3,
          name: "褪色の縁",
          text: "自分か自陣の失形者を起点に褪色領域を敷く。踏み入った敵は移動が重くなり、ターン開始時に有利な効果をランダムに失う。領域内の自陣の失形者は与えるダメージが増え、領域が重なると効果も重なる。",
        },
        {
          level: 5,
          name: "衆相帰巻",
          text: "自分か自陣の失形者を起点に周囲の敵を引き寄せて沈黙させ、場にいる自陣の失形者すべての存在値を回復したうえで起点の近くへ集結させる。",
        },
      ],
      cards: [
        {
          name: "移形散霧",
          text: "指定した自陣の失形者と瞬時に位置を入れ替える。灰燼は自分の次のターンが始まるまで隠密状態となって敵の対象指定スキルに選ばれなくなり、入れ替わった失形者は存在値を回復する。",
        },
        {
          name: "灰幕脚注",
          text: "自分か自陣の失形者を起点に広い灰霧を敷き、霧の内部を通る単体攻撃やスキルの視線を遮り、霧の端にいる対象への命中率を下げる。",
        },
        { name: "残頁続書", text: "場にいる自陣の失形者すべての存在値の合計に応じて灰燼の HP を回復し、指定した失形者の存在値を上限まで満たす。" },
      ],
    },
  },
  world: {
    title: "世界観：砕裂と砕界樹",
    description:
      "『砕界』の世界。万物の地温と理が引き、先人は界芯を打ち込んで病んだ大地を虚空へ切り離した。中心に立つ者のいない世界——断脈と封界の由来、砕界樹、そして各章を紹介します。",
    sections: [
      {
        id: "shattering",
        heading: "断脈と封界",
        body: [
          "二十余年前、天地の熱と形と記憶をつなぎ留めていた底層の理が、後戻りできないほど引き始めた。腐敗は地脈を伝って広がり、土地は立て続けに実りを失い、生きる者は飢えと寒さと眠りのなかで痛みも記憶も顔の輪郭も少しずつこぼれ落ち、やがて生前の動作をその場で繰り返すだけの抜け殻——「失形者」へと変わっていった。",
          "腐敗が大陸全土へ燃え移るのを食い止めるため、旧世界の定脈師は巨大な界芯を打ち込んで強引に地脈を爆破し、病みきった大地を主大陸から切り離して虚空へ放り出し、止むことのない猛吹雪や沈まぬ烈日、苦海を呼び寄せて固く封じ込めた。砕裂は神が下した天罰などではない——全面崩壊の前に先人が腕を断って血を止めた、最後の自救だった。",
        ],
      },
      {
        id: "ensemble",
        heading: "極限で交差する足音",
        body: [
          "選ばれた救世主が世界の中心に立つこともなければ、誰かひとりが全員の代わりに決断を下すこともない。二十年後、封じられた砕界の孤島も断ち切られた主大陸もともに生気を使い果たした。傍らにいる人を目の前の冬から生き延びさせるため、名もなき探索隊は虚空の縁へ踏み出し、界芯を探して途絶えた道を繋ぎ直そうとする。",
          "北山の風口にとどまり生者を拾い帰る白衣の女性、闇から浮橋を斬り落として抜芯を阻む冷徹なアサシン、集落に土地ごと切り離された毒弓の射手、自らの血肉で火種を引き受けた南の先鋒、そして筆先のかさかさという音で忘却に抗う手なき学者——それぞれの道が砕界でぶつかるとき、誰も傍観者ではいられない。",
        ],
      },
      {
        id: "battlefield",
        heading: "戦場は欠片そのもの",
        body: [
          "対局では、砕けた大地そのものが戦場となる。浮島どうしのあいだには足を踏み入れられない虚空の深淵が広がり、奇襲や撤退で向こう岸へ渡るには、断崖の縁で自らの手で転送門を架けるか、その場に高い壁を築いて退路を断つしかない。",
          "氷雪・草木・河・焦土は、どれもスキルによってその場で書き換わる。烈焰は草木を焼き払って焦土に変え、氷雪を水に溶かす。寒霜は河面を凍らせて通り道に変え、敵の足もとに霜の刺を凝結させる。",
        ],
      },
    ],
    chaptersHeading: "砕界樹と章",
    chaptersLead:
      "砕界樹は『砕界』の章の樹。砕界の欠片はそれぞれがひとつの旅路を宿し、旅路の交わるところに新しい章が芽吹く。ゲームでは砕界樹から章を選ぶと、その章のロビーに入り、物語と対戦が始まる。",
  },
  gameplay: {
    title: "遊び方",
    description:
      "『砕界』の遊び方。行動力で移動・カード・スキルを使い分け、スキルで書き換わる戦場で位置を奪い合う。対戦中にレベルを上げ、殲滅・生存・占領で勝利を目指す。",
    lead: "『砕界』はターン制ストラテジー。対戦ごとにキャラクターを連れて欠片でできた戦場に降り立ち、行動力・手札・スキルで位置を奪い、地形を書き換えながら、どちらかが勝つまで戦う。",
    sections: [
      {
        id: "turns",
        heading: "ターンと行動力",
        body: [
          "行動順はラウンドごとにランダムで決まり、敏捷が高いほど先に動きやすい。自分の番では行動力（AP）を使って移動・通常攻撃・カードの使用・スキル・地形への働きかけ・建築を行い、使い切るか自分で終了すると次のキャラクターへ移る。",
          "全員が行動を終えるとイベントフェーズに入る。野良モンスターと召喚物が動き、地形と継続効果が処理され、キャラクターは経験値と星幣を得る。",
        ],
      },
      {
        id: "hand",
        heading: "手札",
        body: [
          "対戦開始時に手札を引き、以降は毎ターン自動で補充される。手札には上限があり、行動フェーズ中の破棄は AP を消費しない。",
          "相手から見えるのは手札の枚数だけで、中身は見えない。",
        ],
        terms: [
          { term: "スキルカード", text: "キャラクターのカードスキルを放つ。" },
          { term: "素材カード", text: "素材庫に入り、装備の合成や建築に使う。" },
          { term: "効果カード", text: "回復・シールド・強化・妨害。" },
          { term: "特殊カード", text: "転移・ドロー・コスト減・クールダウン解除・浄化。" },
        ],
      },
      {
        id: "skills",
        heading: "スキルと対戦中のレベル",
        body: [
          "どのキャラクターも、最初から効果を発揮するパッシブ、対戦中のレベルで解放されるコアスキル、対応するスキルカードを使って放つカードスキルを持つ。スキルには十分な AP と EP が必要で、クールダウンもある。",
          "レベルは対戦ごとに一から積み上げる。イベントフェーズや、野良モンスター・敵キャラクターの撃破で経験値が入る。",
        ],
        terms: [
          { term: "Lv.1", text: "パッシブと 1 つ目のコアスキル。" },
          { term: "Lv.3", text: "2 つ目のコアスキル。" },
          { term: "Lv.5", text: "アルティメット。" },
        ],
      },
      {
        id: "terrain",
        heading: "地形・高低差・視界",
        body: [
          "戦場はヘックスで構成され、地形が移動と戦闘を左右する。森と瓦礫は遮蔽になり、河と蔓は足を鈍らせ、山は道と視線をふさぎ、氷面では滑り、蒸気は視線を遮る。",
          "地形はスキルで書き換わる。火炎は大地を焦土にして河を蒸気に変え、氷霜は水面を凍らせる。戦場には高低差もあり、高所は射程と視界を伸ばし、遮蔽物で視線を遮れる。高低差を越えるには、よじ登るか、階段や鉤縄を使う。",
          "戦場は霧に包まれ、視界内の敵しか見えない。",
        ],
      },
      {
        id: "building",
        heading: "建築と転送門",
        body: [
          "素材があれば、その場で建築できる。橋・階段・壁・防御陣地・物見櫓・バリケード・拒馬・焚き火は、それぞれ通行や視界、攻防を変える。焚き火と拒馬は敵味方を区別しないので、置く場所はよく考えよう。",
          "欠片と欠片のあいだには虚空がある。その縁に立てば、虚空を越える転送門を築き、対岸への道を開ける。",
        ],
      },
      {
        id: "economy",
        heading: "野良モンスター・星使・装備",
        body: [
          "野良モンスターは中立ユニットで、通常・エリート・ボスの 3 段階がある。イベントフェーズに行動し、勝敗には数えない。倒すと素材・経験値・星幣が手に入り、ボスの報酬はチームで分け合う。",
          "星使は戦場を旅する商人で、居場所は全員に見えている。隣接すれば、星幣で素材・装備・効果カードを買えるほか、物々交換や装備の売却もできる。星幣はその対戦中しか使えない。",
        ],
      },
      {
        id: "victory",
        heading: "勝利条件",
        body: [
          "多くの対戦は殲滅で決着する。ボス戦は 3 人協力でのボス撃破となり、カスタムルームではマップと勝利条件を自由に選べる。物語の戦闘はすべて殲滅で行われる。",
          "3v3 では、HP が尽きたキャラクターは要救護となって倒れ、隣接する味方が助け起こせる。チーム全員が倒れると敗北となる。",
        ],
        terms: [
          { term: "殲滅", text: "相手のキャラクターをすべて倒す。" },
          { term: "生存", text: "指定ターン数を生き延びる。" },
          { term: "占領", text: "戦場の要衝を奪って保持し、条件を先に満たしたほうが勝つ。" },
          { term: "ボス撃破", text: "3 人で同じチームを組み、中央の主城にいるボスを打ち倒す。" },
        ],
      },
      {
        id: "modes",
        heading: "ゲームモード",
        body: ["砕界樹から章を選ぶと、ロビーには物語と対戦がある。対戦の入り口は 3 つ："],
        terms: [
          { term: "物語", text: "章の物語を進め、物語の戦闘で AI と戦う。" },
          { term: "マッチング", text: "星燼で対戦相手が選ばれる、プレイヤー同士のランクマッチ。" },
          { term: "試練", text: "かんたん・むずかしい・煉獄の 3 段階で AI に挑む。ひとりでも、仲間と 3v3 チームを組んでも遊べる。" },
          { term: "エンタメ", text: "カジュアル・占領戦・3 人協力のボス戦・カスタムルーム。どれも星燼の対象外。" },
        ],
      },
      {
        id: "formats",
        heading: "対戦形式",
        body: ["マッチングと試練では、次の形式を選べる："],
        terms: [
          { term: "1v1（定番1対1）", text: "クラシックな一騎討ち。各自 1 キャラクターを操作する。" },
          { term: "1v1+（3人リレー）", text: "1 人が 3 キャラクターを操作。チームターンを共有し、いつでも切り替えられる。" },
          { term: "3v3（3人協力）", text: "3 人 1 チーム。1 人が 1 キャラクターを操作する。" },
        ],
      },
    ],
  },
  faq: {
    title: "よくある質問",
    description:
      "『砕界』のよくある質問。どこで遊べるか、アカウントは必要か、最初に使えるキャラクター、ゲームモード、ひとりや友達と遊べるか、公開中の章について。",
    lead: "『砕界』について、よく寄せられる質問をまとめました。",
    entries: [
      {
        id: "what",
        q: "『砕界』はどんなゲーム？",
        a: [
          "『砕界』（Shattered Realms）は Hoshivel が開発するターン制ストラテジーです。毎ターン行動力を使って移動・カード・スキルを組み合わせ、炎や氷霜、蔓や現地建築で地形を書き換えながら決着をつけられます。スタミナ制限や毎日の消化任務はなく、自分のペースで好きなだけ遊べます。",
        ],
        link: "gameplay",
      },
      {
        id: "where",
        q: "どこで遊べますか？ダウンロードは必要？",
        a: ["ブラウザでそのまま遊べ、ダウンロードやインストールは不要です。このサイトの「ゲームを始める」で接続地域を選べば入れます。新しいタブで開くこともできます。"],
        link: "play",
      },
      {
        id: "account",
        q: "アカウントは必要ですか？なぜログインするのですか？",
        a: [
          "『砕界』はその場かぎりで使い捨てる単発のミニゲームでも、匿名の相手を適当に集めるだけの簡易対戦でもなく、長編の物語・キャラクター育成・公平な競技を備えた本格的なストラテジー作品です。パスワード不要の Hoshi ID（パスキー・メールアドレス・外部アカウントに対応）でログインすることで、キャラクターの進行状況や戦績、途中で一時停止したソロ対局がクラウドに安全に保存されます。PC でブラウザを閉じても、スマートフォンや別の端末からログインすれば止めたその一手からそのまま再開でき、ひとつのアカウントで Hoshivel のすべての作品を遊べます。",
        ],
      },
      {
        id: "characters",
        q: "現在使えるキャラクターは？",
        a: [
          "現在は白棠・暗影・赤焰・青蘿・灰燼の 5 人が登場しています。新しいアカウントはまず基本チュートリアルから始まり、クリアすると白棠を獲得でき、ほかのキャラクターもプレイを通じて順次解放できます。",
          "3v3 では所持キャラクター数の条件はありません。その対戦で選べるキャラクターをサーバーが補い、その対戦に限って使えます。",
        ],
        link: "characters",
      },
      {
        id: "modes",
        q: "どんなゲームモードがありますか？",
        a: [
          "ロビーには物語と対戦があります。対戦の入り口は 3 つ。マッチングは星燼で競うプレイヤー同士のランクマッチ（PVP に公式の偽 BOT を紛れ込ませたり勝率を裏で操作したりすることはありません）、試練は明示された AI にかんたん・むずかしい・煉獄で挑むモード、エンタメは星燼対象外のカジュアル・占領戦・3 人協力で中央の主城に挑むボス戦・カスタムルームです。",
          "対戦形式は 1v1（定番1対1）、1 人が 3 キャラクターを操作する 1v1+（3人リレー）、3 人 1 チームの 3v3（3人協力）です。",
        ],
        link: "gameplay",
      },
      {
        id: "solo",
        q: "ひとりでも遊べますか？",
        a: [
          "遊べます。物語と試練は、ひとりで AI と戦えます。ソロの物語戦闘・ソロ試練・チュートリアルはいつでも一時停止でき、画面を閉じたり切断されたりしても一時停止のまま進行状況が長期保存されます。急かされることもなく、いつでも戻ったときに止めたその一手から再開できます。",
        ],
      },
      {
        id: "friends",
        q: "友達と一緒に遊べますか？",
        a: [
          "遊べます。パーティーもカスタムルームも同じルームコードを使います。ルームコードを共有すれば最大 3 人のチームを組んでマッチング・試練・ボス戦に挑めるほか、カスタムルームのルームコードでは両チームのプレイヤーと観戦席のどちらも招待できます。",
        ],
      },
      {
        id: "victory",
        q: "どうすれば勝てますか？",
        a: [
          "多くの対戦は殲滅、つまり相手のキャラクターをすべて倒すと勝ちです。ほかに指定ターン数を生き延びる生存、要衝を奪って保持する占領、3 人で協力して中央の主城のボスを討つボス撃破があります。物語の戦闘はすべて殲滅です。",
        ],
        link: "gameplay",
      },
      {
        id: "languages",
        q: "対応している言語は？",
        a: ["ゲームとこのサイトは、正體中文・简体中文・English・日本語に対応しています。"],
      },
      {
        id: "chapters",
        q: "いまどの章まで遊べますか？",
        a: ["第一章〈風雪の通り道〉が公開中で、第二章〈星痕の紀元〉は近日公開予定です。"],
        link: "world",
      },
    ],
  },
};

export const pages: Record<Locale, PagesCopy> = {
  "zh-Hant": zhHant,
  "zh-CN": zhCN,
  en,
  ja,
};
