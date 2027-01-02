/*
  Shattered Realms sr-web -- copy for the subpages (characters, world, gameplay,
  FAQ), in four languages.

  The home page stays a focused introduction; these pages carry the detail a
  search engine (and a curious reader) looks for. They were added on 2026-11-01
  at the user's request, after the SEO baseline found the site had a single
  indexable page per language.

  Sources, so the next edit knows where to check:
  - Character titles and quotes follow the game's own strings
    (`frontend/src/i18n/translations.ts`, `char.<id>.title` and `char.<id>.epithet`).
  - Character pages (`/characters/<id>/`) are pure narrative dossiers — life &
    journey, everyday traits & habits, and grounded small moments. Individual
    skills, unlock levels and balance numbers are maintained solely in the
    in-game Character Codex so they never drift out of sync here.
  - Mode, difficulty and victory names follow the game's lobby and rules text
    (`lobbyTranslations.ts`, `rules.*`), and general gameplay rules are written
    **without numbers**.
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

export interface CharacterNote {
  label: string;
  text: string;
}

export interface CharacterEpisode {
  title: string;
  text: string;
}

export interface CharacterCopy {
  /** The page name; the components append `labels.titleSuffix` for <title>. */
  title: string;
  description: string;
  /** The game's `char.<id>.title`: the names others call them by. */
  titles: string;
  /** The game's `char.<id>.epithet`: their own line. */
  quote: string;
  /** Concise non-mechanical persona or origin tag. */
  role: string;
  /** Two narrative paragraphs continuing from `char.<id>.seeking`. */
  biography: string[];
  /** Four structured notes on abode, manner, belongings or taboos. */
  notes: CharacterNote[];
  /** Two grounded, spoiler-free anecdotes from the road. */
  episodes: CharacterEpisode[];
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
    biography: string;
    notes: string;
    episodes: string;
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
    biography: "生平與經歷",
    notes: "性情與日常",
    episodes: "旅途小插曲",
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
      "認識《碎界》的五位角色——白棠、暗影、赤焰、青蘿與灰燼：他們的生平經歷、性情與日常習慣，以及旅途中的小插曲。",
  },
  character: {
    hakuto: {
      title: "白棠（雪境之棠）",
      description:
        "白棠（雪境之棠）的人物誌：獨守北山風口白花二十餘年的白衣女子，她的生平經歷、說話習慣與風雪中的日常小插曲。",
      titles: "雪境之棠、霜華聖女、白銀庭園的守望者",
      quote: "雪骨冰姿，潔白無瑕。",
      role: "北山風口守花人",
      biography: [
        "二十餘年的封山大雪把北境壓得死寂，唯獨她守著的那處北山風口圈出一小片無雪的晴空。霜檻村裡的大人常把她說成雪裡住著的「白花婆婆」，既敬畏又防備；可她從不在意旁人怎麼稱呼，也不與誰談大道理，只是每逢風雪裡有人倒在山梁上，她便赤足踩過凍冰走出去，把胸口還溫熱的活人一一抱回山坳。",
        "冰雪本就是她最自在的地界，走過泥炭濃煙與齊膝積雪，雪白長裙依舊不沾半點塵泥。只是長年在無人的北山獨居，讓她對人情客套與拐彎抹角一竅不通——她只算得清眼前的死活帳，也記不住自己究竟從何而來；唯獨望向冰原深處時，偶爾會掠過幾幅連自己都拼不齊的舊城殘影。",
      ],
      notes: [
        { label: "居處", text: "北山坳一處三丈寬的無雪晴空圈，黑冰中央長著一株終年不謝的白棠花。" },
        { label: "口吻與性情", text: "說話乾淨直白，從不順著旁人喊綽號，也聽不懂客套話裡的彎繞；遇事總頭也不抬便先動手。" },
        { label: "隨身印象", text: "赤足佩銀白冰晶腳飾，不持實體兵器；周身常伴細碎霜霧，所過之處寒意自然落下。" },
        { label: "習慣與執拗", text: "不在乎誰拿她當神怪或異類，卻改不掉看見沒斷氣的人倒在雪地裡就往回撿的脾氣。" },
      ],
      episodes: [
        {
          title: "不抬頭就知道有人上山",
          text: "外鄉探索隊踩著碎冰摸上北山梁時，她正蹲在黑冰邊替凍僵的老人清理嘴角碎雪。腳步聲響了許久，她連頭也沒抬、手下動作半分沒頓，直到把人安頓妥當才拂淨冰沫轉身，冷靜地問來人是不是派來盯他斷氣的——在風雪籠罩的北山裡，沒有哪道腳步能瞞過她的耳目。",
        },
        {
          title: "白衣上的鼻涕與眼淚",
          text: "她平素行走雪地一塵不染，連炭灰與雪泥都近不了衣擺。可霜檻村有個八歲孤兒在暴雪夜光腳撞門往柵欄外追人，摔破下巴仍死命要往風雪裡鑽，被她從後頭一把攔進懷裡後一邊哭喊著要她放開、一邊把整臉清鼻涕和眼淚全蹭在雪白衣襟上時，她半點沒嫌棄，只半跪在雪窩裡把孩子死死裹進寬袖，低聲念了一句連自己都不明所以的「這一次，抱住了」。",
        },
      ],
    },
    shadow: {
      title: "暗影（影之君主）",
      description:
        "暗影（影之君主）的人物誌：借影穿過封界、曾自裂縫彼端生還的獨行刺客，他的行蹤、行事作風與風雪中留下的詭異插曲。",
      titles: "影之君主、永夜行者、如影隨行",
      quote: "光明的背面，皆是我的國度。",
      role: "裂縫彼端生還者",
      biography: [
        "沒有人見過兜帽底下真正的神情，也沒有聚落摸得清他的來路。傳聞裡，他曾孤身走進常人有去無回的碎界裂縫，卻偏偏活著退了出來；從那以後，他便成了各片碎界最不願撞見的陰影——哪裡有人架起浮橋、打起界芯的主意，哪裡的暗處就可能多出一道不屬於任何人的影子。",
        "他從不加入任何勢力，也極少與活人多費唇舌。在他眼裡，解釋與爭辯毫無用處——面對把命賭在眼前的探索隊與村鎮，說得再多也改變不了對方的選擇，不如在動手時乾脆俐落。旁人罵他冷血、視他為斷人活路的死敵，他既不辯解，也不回頭。",
      ],
      notes: [
        { label: "行蹤", text: "不駐留任何城鎮，常借著旅人或獵戶的影子越過封界，悄無聲息地穿行於北境雪原與荒蕪星墟。" },
        { label: "行事作風", text: "極度務實冷靜，從不說多餘的場面話，也絕不在該斬斷退路時心軟猶豫。" },
        { label: "隨身器物", text: "深黑兜帽長披風與一對反握彎刃短刀；身後常若隱若現浮著一道與本人慢半拍的影廓。" },
        { label: "忌諱與距離", text: "避開刺目烈火與人群篝火，慣於貼著牆根與無光死角冷眼旁觀，不讓任何活人靠近三步之內。" },
      ],
      episodes: [
        {
          title: "火塘邊的第九道影",
          text: "北境獵戶迷山兩日後獨自拖著凍鹿回村，夜裡八個人圍著泥炭火塘喝肉湯。有人往火裡扔了一把碎鹿油，火苗驟然竄高，滿屋牆上卻赫然拉出九道修長的黑影——旁人推著獵戶俯身放碗，唯獨那多出來的一道影直挺挺頓了半息，才慢半拍跟著矮下去。待天明紅炭熄透，那道借路過風口的黑影已不知去向。",
        },
        {
          title: "從不留第二句話",
          text: "在斷崖邊攔住探索隊時，對方往往會質問他究竟在裂縫對面見過什麼、為何偏要斬斷活人的去路。他從不正面回答，也不跟將死之人爭論對錯；問到第二句之前，長披風已融入腳下陰影，只剩下橫在咽喉與橋索之間的兩道寒光。",
        },
      ],
    },
    sekien: {
      title: "赤焰（炎陽之子）",
      description:
        "赤焰（炎陽之子）的人物誌：駐守南方暖光之地的熱血先鋒，以血肉接下不熄火種的他，其性格、生活習慣與日常小插曲。",
      titles: "炎陽之子、赤天烈陽、永燃之焰",
      quote: "此火非術，乃我血肉。",
      role: "南方暖光先鋒",
      biography: [
        "南方的天腳壓著一片永不熄滅的紅黃暖光，旁人敬畏地喊他「炎陽之子」，他自己卻從不當回事——什麼神裔名頭都太虛，他只知道體內這團火不是外借的戲法，而是實打實拿自己血肉接下來的分量。只要火還在胸口燒著，前方再凍再黑的路，總得有人先掄起劍開出一道口子。",
        "他性子直得像一陣烈風，嗓門敞亮、好惡全寫在臉上，討厭拐彎抹角的試探與算計，更受不了身邊的人縮在陰影裡一聲不吭。平常看起來總是精力過剩、先動手再講道理，唯有燃盡力氣獨自坐著喘氣時，頭頂那截跳動的赤紅髮火會明顯矮下一截，才露出一絲不肯對外人說的疲態。",
      ],
      notes: [
        { label: "去處", text: "常年駐守在南境暖光未熄之處，哪裡風寒最重、前線最缺亮光，便往哪裡搶著站頭陣。" },
        { label: "性情與口癖", text: "嗓門大、脾氣來得快去得也快，說話向來大白話直衝到底，最怕屋裡或營地徹底安靜下來。" },
        { label: "外貌特徵", text: "一頭怒張赤紅短髮的髮尾直接燃著真火，用過力時火苗會矮下一截；不愛穿厚重鐵甲，只披耐燒的皮背心。" },
        { label: "喜好與忌諱", text: "喜歡熱湯、炙肉與大家圍著火堆吵吵嚷嚷的熱鬧；討厭陰濕死寂，更厭煩把同伴推去算計的冷冰冰盤算。" },
      ],
      episodes: [
        {
          title: "最怕營火邊安靜下來",
          text: "白天打架衝在最前頭的他，到了歇腳時反倒閒不住，總要拉著旁人扯些有的沒的——從乾糧太硬嫌到火候不夠旺，誰若悶著頭不搭腔，他能端著碗一直湊過去搭話。熟悉他的人這才明白，他不是愛顯擺，只是實在受不了周圍冷清得像沒了活人一樣。",
        },
        {
          title: "矮了一截的髮火",
          text: "旁人總以為他渾身是使不完的勁，卻很少留意每次苦戰收場後，他總會找個背風的角落獨自坐上一會兒。那時他不再大嗓門嚷嚷，只是伸出滿是舊燙痕的手掌烤著微弱餘溫，頭頂原本張揚跳動的髮梢火苗也悄悄矮了一截——等火氣緩回來，他又會拍拍褲腿笑著走回人群。",
        },
      ],
    },
    aoiro: {
      title: "青蘿（噬星荊棘）",
      description:
        "青蘿（噬星荊棘）的人物誌：被聚落連地切離後與劇毒荊棘共生的毒弓射手，她的經歷、帶刺性格與同行途中的小插曲。",
      titles: "噬星荊棘、苗床棄子、翠綠災厄",
      quote: "我曾是被獻祭的棄子。",
      role: "受僱帶路射手",
      biography: [
        "當年受蝕蔓延時，她原本棲身的聚落為了自保，乾脆俐落地把她連同那片劇毒廢土一併切斷拋入虛空。靠著與體內寄生的噬星荊棘硬撐下來之後，她徹底明白在這片碎界裡，空口白話的承諾連半塊發霉乾糧都換不到——唯有握在手裡的長弓、算清的價碼，以及退路是否暢通，才算數。",
        "她嘴毒多疑，看人先看對方會不會在緊要關頭把身邊人推出去墊背。別人嘴裡越是掛著「為了大局」「大家是一家人」這類體面話，她就越覺得反胃。受僱同行時，她總先把酬金、停工價碼與界線一條條講死，絕不肯多欠半分人情，也不許僱主擅自替她做主。",
      ],
      notes: [
        { label: "出身與烙印", text: "從被聚落切棄的劇毒苗床裡爬出，四肢纏繞著與自身共生的帶刺青藤，尋常草藥與劇毒都傷她不得。" },
        { label: "說話方式", text: "帶刺、愛揭短，算帳極精；聽見冠冕堂皇的大道理便會冷笑打斷，從不替誰留面子。" },
        { label: "隨身之物", text: "一張由活體荊棘與藤蔓絞成的長弓，以及淬過神經毒素的箭矢；從不讓任何人替她保管箭囊。" },
        { label: "原則與忌諱", text: "談妥的酬金一文不能少，該撤的活人一個不許隨便劃掉；最痛恨有人拿「顧全大局」當藉口丟下棄子。" },
      ],
      episodes: [
        {
          title: "先談停工價，再談上路",
          text: "外鄉隊伍請她領路穿越焦林與星墟邊界時，領隊原以為會聽到幾句慷慨客套，她卻直接掰著指頭把路費、探路費、若臨時改道該怎麼折算逐條報清，末了還補上一句「真到了要扔人的時候，別指望我替你們殿後」。話說得最難聽，可真遇見險路，她的毒箭永遠比誰都先盯死退路上的伏兵。",
        },
        {
          title: "嘲笑那本破日誌",
          text: "見灰燼無論歇腳還是趕路都捧著鎖鏈日誌沙沙寫個不停，她總忍不住翻個白眼冷笑，問他等這破世道爛空了，這本破書究竟要留給鬼翻。嘴上嘲得再狠，每回夜裡輪值遇見冷風吹散紙角，她卻從沒真的順手把那疊舊紙掃進火堆裡。",
        },
      ],
    },
    kaijin: {
      title: "灰燼（末頁記錄者）",
      description:
        "灰燼（末頁記錄者）的人物誌：失去雙手與前半生記憶、以灰霧執毛筆寫下瑣碎日常的無手學者，他的生平、癖好與小插曲。",
      titles: "末頁記錄者、無觸之手、灰史校勘人",
      quote: "筆尖的沙沙聲，是我仍存在的唯一證明。",
      role: "鎖鏈日誌記錄者",
      biography: [
        "他已經記不起自己的本名、父母的模樣，以及走進裂縫之前究竟立過什麼誓言。雙肘以下的肉身徹底化作虛無，觸碰不到杯盞的溫度，也感受不到風雪的冷熱，只能憑著耳邊毛筆劃過粗糙紙頁的沙沙聲，反覆確認自己還留在這個世上。",
        "他舉止始終保持著舊日學者般的溫和克制，語速平緩而有禮，卻藏著一種近乎偏執的遺忘焦慮。只要聽見旁人隨口拌嘴、抱怨乾糧發苦，或是記錯了哪條岔路，他就會立刻垂下灰霧凝成的指尖蘸墨落筆——他甚至清楚區分親眼所見、旁人轉述與自己的猜測，也接受別人拒絕被寫進書裡，只求別讓還活著的證據白白溜走。",
      ],
      notes: [
        { label: "外貌與觸感", text: "兜帽壓低僅露蒼白下顎，水墨長袍邊緣不斷化作輕煙；肘下無肉身，全由翻滾灰霧凝指握筆翻頁。" },
        { label: "口癖與習慣", text: "語氣禮貌克制，常說到一半停下來翻頁核對自己有沒有記岔；遇見微不足道的小事反而記得最仔細。" },
        { label: "隨身之物", text: "腰間以粗黑鐵鏈捆縛的厚重皮質日誌與一支毛筆——頭兩頁被鎖死，他連確認自己的名字都得從第三頁翻起。" },
        { label: "喜好與執念", text: "偏愛紙頁翻動的細響與舊墨氣味；不寫帝王興衰或宏大史詩，只執著於留下凡人活過的一句話與一道小習慣。" },
      ],
      episodes: [
        {
          title: "請容我先翻開第三頁",
          text: "初次同行的人問他該怎麼稱呼時，他總是先禮貌地點點頭，隨後不慌不忙地解開腰間鐵鏈，用灰霧凝成的修長手指將厚日誌翻到第三頁，低頭看上一眼才溫聲答道：「好了，走吧，在霧氣散去之前。」沒人問過那被鎖死的前兩頁裡，原本寫著誰的名字。",
        },
        {
          title: "記下誰嫌松煙墨太苦",
          text: "旁人以為學者記史總該寫些改天換地的大事，可翻開他的紙頁，上頭寫滿的卻是誰的靴帶總愛繫反死結、誰偷吃乾餅沾了一嘴松煙墨喊苦、誰在風口罵過一句髒話。他平靜地解釋，大人物自有石碑替他們留名，反倒是這些一轉頭就會被風吹散的瑣碎毛邊，不趁現在寫下來，就真的沒人記得了。",
        },
      ],
    },
  },
  world: {
    title: "世界觀：碎裂與碎界樹",
    description:
      "《碎界》的世界：常理與地溫退潮，先民打下界芯切離病重的大地拋入虛空。沒人是這片大地上的主角——認識斷脈封界的由來、碎界樹，以及〈風雪過境〉〈星痕紀元〉等篇章。",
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
          "沒人是這片大地上的主角，也沒有誰能替所有人做決定。二十年後，被封蓋的碎界孤島與斷裂的主大陸雙雙耗盡生機；為了讓身邊的人活過眼前的冬天，凡人探索隊不得不踏上虛空邊緣，試圖尋找界芯、重新接通失聯的道路。",
          "留守北山風口撿回活人的白衣女子、在暗處斬斷浮橋阻止拔芯的冷酷刺客、被聚落連地切走的毒弓射手、以血肉接下火種的南方先鋒，以及靠筆尖沙沙聲對抗遺忘的無手學者——當各自的路在碎界撞上，沒有人能置身事外。",
        ],
      },
      {
        id: "battlefield",
        heading: "戰場就是碎片",
        body: [
          "在對局裡，碎裂的大地就是戰場本身。浮島之間隔著無法涉足的虛空深淵，想跨過去奇襲或撤離，可以借用場上既有的傳送門，或在斷崖邊親手架起新的傳送門；落腳到陸地後，也能就地築起高牆封路、截斷退路。",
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
      "《碎界》怎麼玩：用行動點移動、出牌與施放技能，在可即時改寫的立體地形上搶佔先機；局內升級解鎖技能，以消滅、佔領或擊敗首領取勝。另有故事、匹配、試煉與娛樂模式。",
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
          "碎片之間隔著虛空。除了場上原有的傳送門，站在虛空邊緣也能親手建起跨越虛空的傳送門，開出通往對岸的路。",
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
          "匹配、試煉、休閒對戰與故事中的戰鬥一律以消滅取勝；佔領戰以搶下並持續控制要衝點分勝負（全滅對方角色同樣獲勝），首領戰採用三人合作擊敗首領，自訂房間則可自選地圖並在消滅與佔領之間挑選勝利條件。",
          "3v3 中，生命歸零的角色會倒地待救治，相鄰的隊友可以把他救回來；全隊都倒下就落敗。",
        ],
        terms: [
          { term: "消滅", text: "擊敗對方所有角色。" },
          { term: "佔領", text: "搶下並持續控制場上的要衝點，先滿足條件的一方獲勝；全滅對方所有角色同樣取勝。" },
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
          "《碎界》不是一開一關的單機小遊戲，也不是隨手匿名的短局網頁對戰，而是一部包含長線故事篇章、角色養成與公平競技的完整策略作品。透過免密碼的 Hoshi ID（支援 Passkey、信箱或第三方帳號登入），你的角色進度、戰績，以及打到一半暫停的單人對局都會保存在雲端——在電腦關掉網頁，換到手機或另一臺裝置登入，就能直接從停下的那一手接著玩，並用同一個帳號暢玩 Hoshivel 旗下所有作品。",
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
          "大廳分成故事與對戰。對戰有三個入口：匹配是依星燼排位的玩家對戰（官方不會在 PVP 配對中偷塞假 AI 陪打或暗箱控勝率）；試煉是標示清楚的 AI 挑戰，分簡單、困難與煉獄；娛樂包含休閒對戰、佔領戰、三人同隊攻打中央主城的首領戰與自訂房間，都不計入星燼。",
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
          "匹配、試煉、休閒對戰與故事中的戰鬥以消滅取勝：擊敗對方所有角色。佔領戰以搶下並守住要衝點的佔領取勝（全滅對方同樣獲勝）；自訂房間則可在消滅與佔領之間選擇。首領戰由三人合作攻下中央主城的首領，達成擊敗首領。",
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
        a: ["第一章〈風雪過境〉與第二章〈星痕紀元〉均已上線。新帳戶會先從第一章開始，完成第一章全部故事章節後即會解鎖第二章。"],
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
    biography: "生平与经历",
    notes: "性情与日常",
    episodes: "旅途小插曲",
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
      "认识《碎界》的五位角色——白棠、暗影、赤焰、青萝与灰烬：他们的生平经历、性情与日常习惯，以及旅途中的小插曲。",
  },
  character: {
    hakuto: {
      title: "白棠（雪境之棠）",
      description:
        "白棠（雪境之棠）的人物志：独守北山风口白花二十余年的白衣女子，她的生平经历、说话习惯与风雪中的日常小插曲。",
      titles: "雪境之棠、霜华圣女、白银庭园的守望者",
      quote: "雪骨冰姿，洁白无瑕。",
      role: "北山风口守花人",
      biography: [
        "二十余年的封山大雪把北境压得死寂，唯独她守着的那处北山风口圈出一小片无雪的晴空。霜槛村里的大人常把她说成雪里住着的「白花婆婆」，既敬畏又防备；可她从不在意旁人怎么称呼，也不与谁谈大道理，只是每逢风雪里有人倒在山梁上，她便赤足踩过冻冰走出去，把胸口还温热的活人一一抱回山坳。",
        "冰雪本就是她最自在的地界，走过泥炭浓烟与齐膝积雪，雪白长裙依旧不沾半点尘泥。只是长年在无人的北山独居，让她对人情客套与拐弯抹角一窍不通——她只算得清眼前的死活账，也记不住自己究竟从何而来；唯独望向冰原深处时，偶尔会掠过几幅连自己都拼不齐的旧城残影。",
      ],
      notes: [
        { label: "居处", text: "北山坳一处三丈宽的无雪晴空圈，黑冰中央长着一株终年不谢的白棠花。" },
        { label: "口吻与性情", text: "说话干净直白，从不顺着旁人喊绰号，也听不懂客套话里的弯绕；遇事总头也不抬便先动手。" },
        { label: "随身印象", text: "赤足佩银白冰晶脚饰，不持实体兵器；周身常伴细碎霜雾，所过之处寒意自然落下。" },
        { label: "习惯与执拗", text: "不在乎谁拿她当神怪或异类，却改不掉看见没断气的人倒在雪地里就往回捡的脾气。" },
      ],
      episodes: [
        {
          title: "不抬头就知道有人上山",
          text: "外乡探索队踩着碎冰摸上北山梁时，她正蹲在黑冰边替冻僵的老人清理嘴角碎雪。脚步声响了许久，她连头也没抬、手下动作半分没顿，直到把人安顿妥当才拂净冰沫转身，冷静地问来人是不是派来盯他断气的——在风雪笼罩的北山里，没有哪道脚步能瞒过她的耳目。",
        },
        {
          title: "白衣上的鼻涕与眼泪",
          text: "她平素行走雪地一尘不染，连炭灰与雪泥都近不了衣摆。可霜槛村有个八岁孤儿在暴雪夜光脚撞门往栅栏外追人，摔破下巴仍死命要往风雪里钻，被她从后头一把拦进怀里后一边哭喊着要她放开、一边把整脸清鼻涕和眼泪全蹭在雪白衣襟上时，她半点没嫌弃，只半跪在雪窝里把孩子死死裹进宽袖，低声念了一句连自己都不明所以的「这一次，抱住了」。",
        },
      ],
    },
    shadow: {
      title: "暗影（影之君主）",
      description:
        "暗影（影之君主）的人物志：借影穿过封界、曾自裂缝彼端生还的独行刺客，他的行踪、行事作风与风雪中留下的诡异插曲。",
      titles: "影之君主、永夜行者、如影随行",
      quote: "光明的背面，皆是我的国度。",
      role: "裂缝彼端生还者",
      biography: [
        "没有人见过兜帽底下真正的神情，也没有聚落摸得清他的来路。传闻里，他曾孤身走进常人有去无回的碎界裂缝，却偏偏活着退了出来；从那以后，他便成了各片碎界最不愿撞见的阴影——哪里有人架起浮桥、打起界芯的主意，哪里的暗处就可能多出一道不属于任何人的影子。",
        "他从不加入任何势力，也极少与活人多费唇舌。在他眼里，解释与争辩毫无用处——面对把命赌在眼前的探索队与村镇，说得再多也改变不了对方的选择，不如在动手时干脆利落。旁人骂他冷血、视他为断人活路的死敌，他既不辩解，也不回头。",
      ],
      notes: [
        { label: "行踪", text: "不驻留任何城镇，常借着旅人或猎户的影子越过封界，悄无声息地穿行于北境雪原与荒芜星墟。" },
        { label: "行事作风", text: "极度务实冷静，从不说多余的场面话，也绝不在该斩断退路时心软犹豫。" },
        { label: "随身器物", text: "深黑兜帽长披风与一对反握弯刃短刀；身后常若隐若现浮着一道与本人慢半拍的影廓。" },
        { label: "忌讳与距离", text: "避开刺目烈火与人群篝火，惯于贴着墙根与无光死角冷眼旁观，不让任何活人靠近三步之内。" },
      ],
      episodes: [
        {
          title: "火塘边的第九道影",
          text: "北境猎户迷山两日后独自拖着冻鹿回村，夜里八个人围着泥炭火塘喝肉汤。有人往火里扔了一把碎鹿油，火苗骤然蹿高，满屋墙上却赫然拉出九道修长的黑影——旁人推着猎户俯身放碗，唯独那多出来的一道影直挺挺顿了半息，才慢半拍跟着矮下去。待天明红炭熄透，那道借路过风口的黑影已不知去向。",
        },
        {
          title: "从不留第二句话",
          text: "在断崖边拦住探索队时，对方往往会质问他究竟在裂缝对面见过什么、为何偏要斩断活人的去路。他从不正面回答，也不跟将死之人争论对错；问到第二句之前，长披风已融入脚下阴影，只剩下横在咽喉与桥索之间的两道寒光。",
        },
      ],
    },
    sekien: {
      title: "赤焰（炎阳之子）",
      description:
        "赤焰（炎阳之子）的人物志：驻守南方暖光之地的热血先锋，以血肉接下不熄火种的他，其性格、生活习惯与日常小插曲。",
      titles: "炎阳之子、赤天烈阳、永燃之焰",
      quote: "此火非术，乃我血肉。",
      role: "南方暖光先锋",
      biography: [
        "南方的天脚压着一片永不熄灭的红黄暖光，旁人敬畏地喊他「炎阳之子」，他自己却从不当回事——什么神裔名头都太虚，他只知道体内这团火不是外借的戏法，而是实打实拿自己血肉接下来的分量。只要火还在胸口烧着，前方再冻再黑的路，总得有人先抡起剑开出一道口子。",
        "他性子直得像一阵烈风，嗓门敞亮、好恶全写在脸上，讨厌拐弯抹角的试探与算计，更受不了身边的人缩在阴影里一声不吭。平常看起来总是精力过剩、先动手再讲道理，唯有燃尽力气独自坐着喘气时，头顶那截跳动的赤红发火会明显矮下一截，才露出一丝不肯对外人说的疲态。",
      ],
      notes: [
        { label: "去处", text: "常年驻守在南境暖光未熄之处，哪里风寒最重、前线最缺亮光，便往哪里抢着站头阵。" },
        { label: "性情与口癖", text: "嗓门大、脾气来得快去得也快，说话向来大白话直冲到底，最怕屋里或营地彻底安静下来。" },
        { label: "外貌特征", text: "一头怒张赤红短发的发尾直接燃着真火，用过力时火苗会矮下一截；不爱穿厚重铁甲，只披耐烧的皮背心。" },
        { label: "喜好与忌讳", text: "喜欢热汤、炙肉与大家围着火堆吵吵嚷嚷的热闹；讨厌阴湿死寂，更厌烦把同伴推去算计的冷冰冰盘算。" },
      ],
      episodes: [
        {
          title: "最怕营火边安静下来",
          text: "白天打架冲在最前头的他，到了歇脚时反倒闲不住，总要拉着旁人扯些有的没的——从干粮太硬嫌到火候不够旺，谁若闷着头不搭腔，他能端着碗一直凑过去搭话。熟悉他的人这才明白，他不是爱显摆，只是实在受不了周围冷清得像没了活人一样。",
        },
        {
          title: "矮了一截的发火",
          text: "旁人总以为他浑身是使不完的劲，却很少留意每次苦战收场后，他总会找个背风的角落独自坐上一会儿。那时他不再大嗓门嚷嚷，只是伸出满是旧烫痕的手掌烤着微弱余温，头顶原本张扬跳动的发梢火苗也悄悄矮了一截——等火气缓回来，他又会拍拍裤腿笑着走回人群。",
        },
      ],
    },
    aoiro: {
      title: "青萝（噬星荆棘）",
      description:
        "青萝（噬星荆棘）的人物志：被聚落连地切离后与剧毒荆棘共生的毒弓射手，她的经历、带刺性格与同行途中的小插曲。",
      titles: "噬星荆棘、苗床弃子、翠绿灾厄",
      quote: "我曾是被献祭的弃子。",
      role: "受雇带路射手",
      biography: [
        "当年受蚀蔓延时，她原本栖身的聚落为了自保，干脆利落地把她连同那片剧毒废土一并切断抛入虚空。靠着与体内寄生的噬星荆棘硬撑下来之后，她彻底明白在这片碎界里，空口白话的承诺连半块发霉干粮都换不到——唯有握在手里的长弓、算清的价码，以及退路是否畅通，才算数。",
        "她嘴毒多疑，看人先看对方会不会在紧要关头把身边人推出去垫背。别人嘴里越是挂着「为了大局」「大家是一家人」这类体面话，她就越觉得反胃。受雇同行时，她总先把酬金、停工价码与界线一条条讲死，绝不肯多欠半分人情，也不许雇主擅自替她做主。",
      ],
      notes: [
        { label: "出身与烙印", text: "从被聚落切弃的剧毒苗床里爬出，四肢缠绕着与自身共生的带刺青藤，寻常草药与剧毒都伤她不得。" },
        { label: "说话方式", text: "带刺、爱揭短，算账极精；听见冠冕堂皇的大道理便会冷笑打断，从不替谁留面子。" },
        { label: "随身之物", text: "一张由活体荆棘与藤蔓绞成的长弓，以及淬过神经毒素的箭矢；从不让任何人替她保管箭囊。" },
        { label: "原则与忌讳", text: "谈妥的酬金一文不能少，该撤的活人一个不许随便划掉；最痛恨有人拿「顾全大局」当借口丢下弃子。" },
      ],
      episodes: [
        {
          title: "先谈停工价，再谈上路",
          text: "外乡队伍请她领路穿越焦林与星墟边界时，领队原以为会听到几句慷慨客套，她却直接掰着指头把路费、探路费、若临时改道该怎么折算逐条报清，末了还补上一句「真到了要扔人的时候，别指望我替你们殿后」。话说得最难听，可真遇见险路，她的毒箭永远比谁都先盯死退路上的伏兵。",
        },
        {
          title: "嘲笑那本破日志",
          text: "见灰烬无论歇脚还是赶路都捧着锁链日志沙沙写个不停，她总忍不住翻个白眼冷笑，问他等这破世道烂空了，这本破书究竟要留给鬼翻。嘴上嘲得再狠，每回夜里轮值遇见冷风吹散纸角，她却从没真的顺手把那叠旧纸扫进火堆里。",
        },
      ],
    },
    kaijin: {
      title: "灰烬（末页记录者）",
      description:
        "灰烬（末页记录者）的人物志：失去双手与前半生记忆、以灰雾执毛笔写下琐碎日常的无手学者，他的生平、癖好与小插曲。",
      titles: "末页记录者、无触之手、灰史校勘人",
      quote: "笔尖的沙沙声，是我仍存在的唯一证明。",
      role: "锁链日志记录者",
      biography: [
        "他已经记不起自己的本名、父母的模样，以及走进裂缝之前究竟立过什么誓言。双肘以下的肉身彻底化作虚无，触碰不到杯盏的温度，也感受不到风雪的冷热，只能凭着耳边毛笔划过粗糙纸页的沙沙声，反复确认自己还留在这个世上。",
        "他举止始终保持着旧日学者般的温和克制，语速平缓而有礼，却藏着一种近乎偏执的遗忘焦虑。只要听见旁人随口拌嘴、抱怨干粮发苦，或是记错了哪条岔路，他就会立刻垂下灰雾凝成的指尖蘸墨落笔——他甚至清楚区分亲眼所见、旁人转述与自己的猜测，也接受别人拒绝被写进书里，只求别让还活着的证据白白溜走。",
      ],
      notes: [
        { label: "外貌与触感", text: "兜帽压低仅露苍白下颚，水墨长袍边缘不断化作轻烟；肘下无肉身，全由翻滚灰雾凝指握笔翻页。" },
        { label: "口癖与习惯", text: "语气礼貌克制，常说到一半停下来翻页核对自己有没有记岔；遇见微不足道的小事反而记得最仔细。" },
        { label: "随身之物", text: "腰间以粗黑铁链捆缚的厚重皮质日志与一支毛笔——头两页被锁死，他连确认自己的名字都得从第三页翻起。" },
        { label: "喜好与执念", text: "偏爱纸页翻动的细响与旧墨气味；不写帝王兴衰或宏大史诗，只执着于留下凡人活过的一句话与一道小习惯。" },
      ],
      episodes: [
        {
          title: "请容我先翻开第三页",
          text: "初次同行的人问他该怎么称呼时，他总是先礼貌地点点头，随后不慌不忙地解开腰间铁链，用灰雾凝成的修长手指将厚日志翻到第三页，低头看上一眼才温声答道：「好了，走吧，在雾气散去之前。」没人问过那被锁死的前两页里，原本写着谁的名字。",
        },
        {
          title: "记下谁嫌松烟墨太苦",
          text: "旁人以为学者记史总该写些改天换地的大事，可翻开他的纸页，上头写满的却是谁的靴带总爱系反死结、谁偷吃干饼沾了一嘴松烟墨喊苦、谁在风口骂过一句脏话。他平静地解释，大人物自有石碑替他们留名，反倒是这些一转头就会被风吹散的琐碎毛边，不趁现在写下来，就真的没人记得了。",
        },
      ],
    },
  },
  world: {
    title: "世界观：碎裂与碎界树",
    description:
      "《碎界》的世界：常理与地温退潮，先民打下界芯切离病重的大地抛入虚空。没人是这片大地上的主角——认识断脉封界的由来、碎界树，以及〈风雪过境〉〈星痕纪元〉等篇章。",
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
          "没人是这片大地上的主角，也没有谁能替所有人做决定。二十年后，被封盖的碎界孤岛与断裂的主大陆双双耗尽生机；为了让身边的人活过眼前的冬天，凡人探索队不得不踏上虚空边缘，试图寻找界芯、重新接通失联的道路。",
          "留守北山风口捡回活人的白衣女子、在暗处斩断浮桥阻止拔芯的冷酷刺客、被聚落连地切走的毒弓射手、以血肉接下火种的南方先锋，以及靠笔尖沙沙声对抗遗忘的无手学者——当各自的路在碎界撞上，没有人能置身事外。",
        ],
      },
      {
        id: "battlefield",
        heading: "战场就是碎片",
        body: [
          "在对局里，碎裂的大地就是战场本身。浮岛之间隔着无法涉足的虚空深渊，想跨过去奇袭或撤离，可以借用场上既有的传送门，或在断崖边亲手架起新的传送门；落脚到陆地后，也能就地筑起高墙封路、截断退路。",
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
      "《碎界》怎么玩：用行动点移动、出牌与施放技能，在可即时改写的立体地形上抢占先机；局内升级解锁技能，以消灭、占领或击败首领取胜。另有故事、匹配、试炼与娱乐模式。",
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
          "碎片之间隔着虚空。除了场上原有的传送门，站在虚空边缘也能亲手建起跨越虚空的传送门，开出通往对岸的路。",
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
          "匹配、试炼、休闲对战与故事中的战斗一律以消灭取胜；占领战以抢下并持续控制要冲点分胜负（全灭对方角色同样获胜），首领战采用三人合作击败首领，自定义房间则可自选地图并在消灭与占领之间挑选胜利条件。",
          "3v3 中，生命归零的角色会倒地待救治，相邻的队友可以把他救回来；全队都倒下就落败。",
        ],
        terms: [
          { term: "消灭", text: "击败对方所有角色。" },
          { term: "占领", text: "抢下并持续控制场上的要冲点，先满足条件的一方获胜；全灭对方所有角色同样取胜。" },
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
          "《碎界》不是一开一关的单机小游戏，也不是随手匿名的短局网页对战，而是一部包含长线故事篇章、角色养成与公平竞技的完整策略作品。通过免密码的 Hoshi ID（支持 Passkey、邮箱或第三方账号登录），你的角色进度、战绩，以及打到一半暂停的单人对局都会保存在云端——在电脑关掉网页，换到手机或另一台设备登录，就能直接从停下的那一手接着玩，并用同一个账号畅玩 Hoshivel 旗下所有作品。",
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
          "大厅分成故事与对战。对战有三个入口：匹配是按星烬排位的玩家对战（官方不会在 PVP 匹配中偷塞假人机陪打或暗箱控胜率）；试炼是标示清楚的 AI 挑战，分简单、困难与炼狱；娱乐包含休闲对战、占领战、三人同队攻打中央主城的首领战与自定义房间，都不计入星烬。",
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
          "匹配、试炼、休闲对战与故事中的战斗以消灭取胜：击败对方所有角色。占领战以抢下并守住要冲点的占领取胜（全灭对方同样获胜）；自定义房间则可在消灭与占领之间选择。首领战由三人合作攻下中央主城的首领，达成击败首领。",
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
        a: ["第一章〈风雪过境〉与第二章〈星痕纪元〉均已上线。新账户会先从第一章开始，通过第一章全部故事章节后即会解锁第二章。"],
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
    biography: "Life & Journey",
    notes: "Traits & Habits",
    episodes: "Small Moments",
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
      "Meet the five characters of Shattered Realms — Hakuto, Dark Shadow, Sekien, Aoiro and Kaijin: their lives, everyday habits, and small moments along the road.",
  },
  character: {
    hakuto: {
      title: "Hakuto, Bloom of the Snowbound Realm",
      description:
        "Hakuto, Bloom of the Snowbound Realm: the white-clad woman keeping vigil by a lone white flower on the northern pass — her story, habits, and quiet moments.",
      titles: "Bloom of the Snowbound Realm · Saint of Frostlight · Warden of the Silver Garden",
      quote: "Snow-boned, ice-graced — pure beyond blemish.",
      role: "Keeper of the Northern Pass",
      biography: [
        "More than twenty years of mountain-sealing blizzards have pressed the north into dead silence, yet the windswept hollow she tends keeps a small ring of snowless sky. Adults in Frostsill Village speak of her in hushed awe and wariness as the old woman of the white flower; she pays no mind to whatever name people give her, offers no grand speeches, and simply walks out barefoot across the black ice whenever someone collapses on the ridge — carrying anyone with warmth still in their chest back to her hollow.",
        "Snow and ice have always been her element: even after crossing thick peat smoke and knee-deep drifts, her white hem never takes a speck of mud. Years of living alone in the uninhabited northern peaks, however, left her completely blind to social pleasantries and polite indirection — she reckons only the plain tally of life and death in front of her, cannot remember where she came from, and catches only scattered glimpses of an unfamiliar stone city whenever she looks toward the deep ice.",
      ],
      notes: [
        { label: "Abode", text: "A narrow ring of clear sky in a northern mountain hollow, where an unfading white crabapple bloom grows out of black ice." },
        { label: "Manner & Voice", text: "Clean and blunt in speech; she never plays along with nicknames, misses polite subtext entirely, and acts before bothering to look up." },
        { label: "Presence", text: "Barefoot with silver-white frost ornaments and no physical weapon; fine frost-mist trails around her wherever she steps." },
        { label: "Stubborn Habit", text: "Indifferent to being treated as a spirit or an outsider, yet unable to leave anyone still breathing out in the snow." },
      ],
      episodes: [
        {
          title: "Knowing footsteps on the ridge without looking up",
          text: "When an expedition from afar crunched up the northern ridge, she was crouching by the black ice wiping crusted snow from a half-frozen elder's mouth. Footsteps approached for a long stretch, yet she neither looked up nor paused her hands until the man was settled — only then brushing off ice dust to ask calmly whether they had come to watch him stop breathing. Nothing crosses the snowbound pass without her hearing it.",
        },
        {
          title: "Tears and snot on an unstained hem",
          text: "She walks through blizzards without soot or slush ever touching her robe. Yet on a storm night when an eight-year-old orphan from Frostsill Village bolted barefoot out the door, scraped his chin, and scrambled to chase someone past the palisade, she caught him from behind and pulled him into her arms; even as he thrashed, begged her to let go, and smeared scalding tears and snot all across her white lapels, she did not flinch once, kneeling in the drift to wrap him tight inside her wide robe while murmuring, half to herself, \"This time, I held on.\"",
        },
      ],
    },
    shadow: {
      title: "Dark Shadow, Lord of Shadows",
      description:
        "Dark Shadow, Lord of Shadows: a solitary assassin who returned from beyond the rift and severs bridges from the dark — his habits, reputation, and sightings.",
      titles: "Lord of Shadows · Walker of the Eternal Night · The Ever-Following Shade",
      quote: "All that lies behind the light is my dominion.",
      role: "Survivor of the Rift",
      biography: [
        "No one has seen the expression beneath his hood, and no settlement has ever traced where he came from. Rumor holds only that he walked alone into a rift from which no ordinary person returns — and walked back out alive. Since then he has become the last silhouette anyone across the fragments wants to meet: wherever a floating bridge goes up or hands reach toward a realm core, an extra shadow belonging to nobody may already be waiting.",
        "He joins no faction and wastes almost no breath on the living. To him, explanation and argument change nothing: expeditions and villages gambling their lives on the winter ahead will not turn back for words, so a clean stroke is all that remains. Whether people curse him as cold-blooded or hunt him as a mortal enemy, he neither defends himself nor looks back.",
      ],
      notes: [
        { label: "Whereabouts", text: "Stays in no town; slips past realm seals inside travelers' or hunters' shadows, moving silently between northern snowfields and star-ruins." },
        { label: "Conduct", text: "Ruthlessly practical and unsentimental; never spares empty words or hesitates when a crossing has to be cut." },
        { label: "Gear & Silhouette", text: "A pitch-dark hooded cloak and a pair of reverse-gripped curved daggers, trailed faintly by a second shadow half a beat behind his own." },
        { label: "Distance Kept", text: "Shuns glaring bonfires and crowded hearths, watching from unlit corners and never letting the living within three paces." },
      ],
      episodes: [
        {
          title: "The ninth shadow beside the peat hearth",
          text: "After two days lost on the mountain, a northern hunter dragged a frozen deer home alone, and eight villagers gathered round the peat hearth that night for broth. When someone tossed deer tallow onto the coals and the flame leapt high, nine tall shadows stretched across the wall — and as the hunter leaned down to set his bowl aside, that extra shadow stood rigid for half a breath before sinking half a beat late. By dawn, when the embers went cold, the passenger who had borrowed his shadow past the wind-gap was gone.",
        },
        {
          title: "Never staying for a second question",
          text: "Cornered expeditions at a cliff's edge often demand to know what he saw beyond the rift or why he insists on cutting off the living. He never answers straight and never debates right or wrong with people about to fall; before a second question leaves their throat, his cloak has already sunk into the dark underfoot, leaving only twin gleams of steel across bridge-ropes.",
        },
      ],
    },
    sekien: {
      title: "Sekien, Son of the Blazing Sun",
      description:
        "Sekien, Son of the Blazing Sun: the loud, fiery vanguard guarding the warm southern glow — his temperament, habits, and everyday moments beside the flames.",
      titles: "Son of the Blazing Sun · Fierce Sun of the Crimson Sky · The Everburning Flame",
      quote: "This fire is no spell — it is my flesh and blood.",
      role: "Vanguard of the Southern Glow",
      biography: [
        "Across the southern horizon hangs an unsetting red-gold glow, and though people call him the Son of the Blazing Sun in awe, he shrugs the title off — talk of divine lineage rings hollow when the fire inside him is no borrowed conjuring, only real weight taken into his own flesh and blood. For as long as that heat burns in his chest, someone has to swing a blade first and cut an opening through whatever dark or frost lies ahead.",
        "Direct as a hot gale, loud-voiced, and wearing every like and dislike on his face, he has no patience for veiled probing or cold scheming, and even less for watching people huddle in silence. He looks endlessly brash — striking first and talking second — yet when a hard fight drains him and he sits alone catching his breath, the living flame flickering at the tips of his red hair drops noticeably low, betraying a fatigue he refuses to name aloud.",
      ],
      notes: [
        { label: "Post", text: "Stationed along the south's undying warm glow, always pushing to take the vanguard wherever the cold bites hardest and light runs thin." },
        { label: "Temper & Voice", text: "Booming voice, quick temper that clears just as fast, and plain-spoken to the end; nothing rattles him more than a room or camp falling dead silent." },
        { label: "Appearance", text: "Spiky crimson hair whose tips burn with real flame that sinks lower when he is spent; shuns heavy plate in favor of a scorch-proof leather vest." },
        { label: "Likes & Dislikes", text: "Loves hot broth, roasted meat, and noisy campfires; hates damp gloom and cold-blooded arithmetic that treats companions as expendable." },
      ],
      episodes: [
        {
          title: "Dreading a campfire that goes quiet",
          text: "First to charge into battle by day, he turns restless whenever camp is pitched, dragging anyone nearby into idle chatter — complaining that the hardtack could crack a tooth or the fire needs more wood, and carrying his bowl right over to sit beside whoever stays quiet. Those who travel with him long enough realize he isn't showing off; he simply cannot bear a camp so still it feels devoid of the living.",
        },
        {
          title: "When the hair-flame burns low",
          text: "People assume his energy has no bottom, seldom noticing how after every grueling skirmish he slips behind a windbreak to sit by himself for a while. There the loud voice stops: he holds palms scarred with old burns over faint embers while the unruly fire at his hair-tips quietly sinks an inch — until his breath steadies, he slaps the dust off his trousers, and walks back into the crowd grinning.",
        },
      ],
    },
    aoiro: {
      title: "Aoiro, Star-Devouring Bramble",
      description:
        "Aoiro, Star-Devouring Bramble: a sharp-tongued archer bound to toxic vines after her settlement cut her adrift — her background, habits, and hard edges.",
      titles: "Star-Devouring Bramble · Castaway of the Seedbed · The Verdant Calamity",
      quote: "I was the offering they cast away.",
      role: "Hired Guide & Archer",
      biography: [
        "When the blight crept inward years ago, the settlement she called home saved itself without ceremony by severing her and the poisoned waste beneath her straight into the void. Surviving through symbiosis with the Star-Devouring Bramble rooted in her veins taught her everything she needed to know about the fragments: bare promises won't buy half a moldy ration, and only the longbow in her grip, a settled fee, and an open line of retreat count.",
        "Sharp-tongued and quick to suspect, she sizes people up by whether they would sacrifice the person beside them to save themselves when trouble hits. The more someone preaches \"for the greater good\" or \"we're all family,\" the more her stomach turns. When hired to guide, she nails down pay, hazard stoppage rates, and boundaries word by word up front — owing nobody a favor and letting no employer decide on her behalf.",
      ],
      notes: [
        { label: "Origin & Mark", text: "Crawled out of a blighted seedbed cast off by her own settlement; thorny green vines twine symbiotically round her limbs, leaving ordinary herbs and venoms powerless against her." },
        { label: "Way of Speaking", text: "Barbed, unsparing, and razor-sharp with accounts; cuts through lofty speeches with a cold laugh and never saves anyone's face." },
        { label: "Belongings", text: "A longbow braided from living brambles and vines, paired with arrows steeped in neurotoxin; nobody else is ever allowed to touch her quiver." },
        { label: "Code & Taboo", text: "Not a copper short on the agreed fee, and not one living person casually written off on withdrawal; she despises anyone who dresses up abandonment as the greater good." },
      ],
      episodes: [
        {
          title: "Settling the walk-away price before the first step",
          text: "Hired to lead an outside party across the border of charred woods and star-ruins, she skipped every pleasantry and ticked off on her fingers the base fee, scouting surcharge, and exact rate for mid-route detours — adding flatly, \"If it comes to throwing people behind to buy time, don't expect me to cover your rear.\" Her words were the ugliest in camp, yet on every treacherous stretch her poisoned arrow was always the first pinned on ambushers along the retreat.",
        },
        {
          title: "Mocking that battered journal",
          text: "Watching Kaijin scratch away in his chain-bound journal at every halt and march, she never misses a chance to roll her eyes and ask which ghost he expects to read that wreck of a book once this rotten world empties out. For all her jeering, on night watches when cold gusts scatter his loose corners, she has never once swept those worn pages into the fire.",
        },
      ],
    },
    kaijin: {
      title: "Kaijin, Recorder of the Final Page",
      description:
        "Kaijin, Recorder of the Final Page: a handless scholar who lost his past to the rift and chronicles every small trace in grey mist — his life and quirks.",
      titles: "Recorder of the Final Page · The Untouching Hand · Proofreader of Ashen History",
      quote: "The scratch of a pen is my only proof that I still exist.",
      role: "Chained-Journal Chronicler",
      biography: [
        "He can no longer recall his birth name, his parents' faces, or what vow he made before stepping into the rift. Everything below both elbows vanished into nothingness, leaving him unable to feel the warmth of a cup or the bite of blowing snow — relying solely on the dry scratch of an ink brush across coarse paper to verify, again and again, that he still remains in the world.",
        "In bearing he keeps the gentle restraint of an old-world scholar, unhurried and courteous in speech, yet beneath it lies a near-obsessive dread of erasure. Whenever companions trade petty bickering, grumble over bitter rations, or misremember a fork in the trail, his mist-formed fingers dip into ink at once — carefully distinguishing eyewitness fact, secondhand hearsay, and his own conjecture, and respecting anyone's refusal to be written down, asking only that proof of living people not slip away unmarked.",
      ],
      notes: [
        { label: "Form & Sensation", text: "A low hood shading all but a pale jaw, an ink-wash robe fraying continually into smoke, and rolling grey mist shaping fingers below his elbows where flesh is gone to hold brush and page." },
        { label: "Mannerisms", text: "Polite and measured; often pauses mid-sentence to flip back and check whether he misrecorded a detail, remembering trivial things best of all." },
        { label: "Belongings", text: "A heavy leather journal bound at his waist in thick black iron chains and an ink brush — its first two pages locked shut, forcing him to check the third even for his own name." },
        { label: "Fixation", text: "Fond of the rustle of turning leaves and the scent of old pine-soot ink; ignores rise-and-fall epics in favor of preserving a single ordinary remark or habit." },
      ],
      episodes: [
        {
          title: "Allow me to check the third page first",
          text: "Asked his name by someone traveling with him for the first time, he always gives a courteous nod, unfastens the iron chain at his waist without hurry, turns the heavy journal to its third page with long mist-formed fingers, and glances down before answering gently: \"There. Let us go, before the mist thins.\" Nobody asks whose name was originally written on the two locked pages in front.",
        },
        {
          title: "Recording who complained the pine-soot ink tasted bitter",
          text: "People assume a chronicler ought to record world-shaking events, yet anyone peeking at his leaves finds them filled with whose bootlace always knots backward, who got pine-soot ink on their mouth sneaking hardtack and cursed the bitterness, or who swore into a mountain gust. Great figures have stone steles to remember them, he explains calmly; it is these small frayed edges, blown away the moment you turn your head, that vanish for good unless someone writes them down now.",
        },
      ],
    },
  },
  world: {
    title: "The World: the Shattering and the Shattered Realms Tree",
    description:
      "The world of Shattered Realms: fading warmth, severed ley lines, and drifting void fragments where no one is the chosen hero — plus the Shattered Realms Tree.",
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
          "No one is the chosen hero of this land, and nobody gets to decide for everyone else. Twenty years on, the sealed island fragments and the severed mainland have both spent the last of their strength; simply to get the people beside them through another winter, mortal expeditions step out onto the edge of the void in search of realm cores and lost roads.",
          "A woman in white hauling the living back to a windswept mountain hollow, a cold assassin cutting down floating bridges from the dark, a venom-bow archer severed away with her blighted land, a southern vanguard carrying fire in his own flesh, and a handless scholar fighting oblivion through the scratch of an ink brush — when their roads collide across the fragments, nobody stands aside.",
        ],
      },
      {
        id: "battlefield",
        heading: "The battlefield is a fragment",
        body: [
          "In a match, the shattered earth is the battlefield itself. Impassable void chasms divide floating islands: to cross for a raid or retreat, you can take existing portals on the field or build new ones at the cliff's edge, while on solid ground you can raise walls to block lanes and cut off pursuit.",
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
      "How Shattered Realms plays: spend AP to move, play cards and cast skills across shifting 3D terrain, level up, and win by Eliminate, Capture or Defeat Boss.",
    lead: "Shattered Realms is a turn-based strategy game. Each match, you lead your characters onto a 3D battlefield pieced together from drifting fragments, using action points, cards and skills to claim high ground or key positions and reshape the terrain until one side wins.",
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
          "The void separates the fragments. Alongside existing portals on the field, standing at the void's edge lets you build a portal across it, opening a way to the far side.",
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
          "Matchmaking, Trial, casual battles and Story battles are won by Eliminate. Capture matches are decided by seizing and holding strongpoints (eliminating all enemy characters also wins), Boss Raid teams three allies for Defeat Boss, and custom rooms let you pick a map and choose between Eliminate or Capture.",
          "In 3v3, a character whose HP hits zero is downed, and an adjacent teammate can bring them back; when the whole team is down, the team loses.",
        ],
        terms: [
          { term: "Eliminate", text: "Defeat all of the enemy's characters." },
          { term: "Capture", text: "Seize and hold the strongpoints on the field; the first side to meet the condition wins, and eliminating every enemy character also wins the match." },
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
          "Shattered Realms is not a one-off single-player minigame or a simple anonymous browser match — it is a full strategy game with ongoing story chapters, character progression, and fair competition. With passwordless Hoshi ID (Passkey, email, or third-party sign-in), your characters, match history, and paused solo matches are stored in the cloud, so you can close a session on desktop, sign in on mobile or another device, and pick up right where you left off across all Hoshivel titles.",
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
          "Matchmaking, Trial, casual battles and Story battles are won by Eliminate: defeat all of the enemy's characters. Capture matches are won by seizing and holding strongpoints (eliminating every enemy character also wins), while custom rooms let you choose between Eliminate and Capture. Boss Raid teams three allies against the central citadel's Boss for Defeat Boss.",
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
        a: ["Chapter 1, Snowstorm's Passage, and Chapter 2, Age of Starmarks, are both live. New accounts begin in Chapter 1 and unlock Chapter 2 after completing every story chapter of Chapter 1."],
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
    biography: "生い立ちと歩み",
    notes: "人となりと日常",
    episodes: "ささやかな挿話",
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
      "『砕界』の 5 人のキャラクター——白棠・暗影・赤焰・青蘿・灰燼。それぞれの生い立ちと歩み、人となりや日常の癖、旅路のささやかな挿話を紹介します。",
  },
  character: {
    hakuto: {
      title: "白棠（雪境の棠）",
      description:
        "白棠（雪境の棠）の人物誌。北山の風口で白い花を二十余年守り続ける白衣の女性——その歩み、飾り気のない話しぶり、風雪のなかのささやかな日常。",
      titles: "雪境の棠、霜華の聖女、白銀の庭園の守り手",
      quote: "雪の骨、氷の姿。白きこと、汚れひとつなく。",
      role: "北山の花守り",
      biography: [
        "二十余年にわたる封山の吹雪が北境を死のような静寂で覆い尽くすなか、彼女が守る北山の風口だけには、雪の落ちない小さな晴空がぽっかりと開いている。霜檻の村の大人たちは彼女を雪の奥に住む「白花婆さま」と呼んで畏れ、警戒もしているが、本人はどう呼ばれようと気にも留めず、大仰な道理を語ることもない。ただ吹雪の尾根で行き倒れた者がいれば、凍てついた黒氷を素足で踏みしめて出ていき、胸にまだ温もりの残る生者をひとりずつ山あいへ抱え帰るだけだ。",
        "氷雪はもともと彼女にとって最も心地よい領分であり、泥炭の黒煙や膝まで埋まる雪原を歩いても、純白の裾には泥ひとつ付かない。ただ、人のいない北山で長く独り暮らしを続けてきたせいで、世間の社交辞令や遠回しな駆け引きにはまるで疎い——目の前の生き死にの勘定だけははっきりつけても、自分がどこから来たのかは思い出せず、氷原の奥を見つめたときにだけ、自分でも繋ぎ合わせられない古い石の街の残像がふとよぎる。",
      ],
      notes: [
        { label: "住まい", text: "北山の窪地に開けた三丈ほどの雪の降らない晴空の輪。黒氷の真ん中に、年中散らない一輪の白棠花が咲いている。" },
        { label: "話しぶりと気質", text: "言葉は飾らず率直そのもの。あだ名で呼ばれても乗らず、世辞の裏も読めないまま、何かあれば顔も上げずにまず手を動かす。" },
        { label: "佇まい", text: "素足に銀白の氷晶の足飾りをつけ、実体のある武器は持たない。身の回りにはいつも細かな霜霧が漂い、通り過ぎたあとに静かな冷気が降りる。" },
        { label: "抜けない癖", text: "物の怪や異端扱いされても意に介さないくせに、息のある人間が雪に倒れていると放っておけず拾い帰ってしまう。" },
      ],
      episodes: [
        {
          title: "顔を上げずとも足音はわかる",
          text: "よその探索隊が砕けた氷を踏んで北山の尾根へ登ってきたとき、彼女は黒氷のそばにしゃがみ、凍えかけた老人の口もとの雪を拭っていた。足音がずいぶん近づいても顔ひとつ上げず手も止めないまま、老人を寝かせてからようやく氷の粉を払って振り返り、「息が絶えるのを見届けに来たのか」と静かに尋ねた——吹雪に閉ざされた北山で、彼女の耳目を逃れられる足音はない。",
        },
        {
          title: "白い裾についた涙と鼻水",
          text: "普段は雪原を歩いても煤ひとつ泥ひとつ裾に寄せつけない。けれど猛吹雪の夜、霜檻の村の八つになる孤児が裸足で戸を突き破って誰かを追い、顎をすりむいてもなお柵の外へ這い出ようとしたとき、彼女はその子を後ろから抱きとめた。腕の中で暴れて離してくれと泣き叫び、熱い涙と鼻水を真っ白な長衣の襟元にこすりつけても少しも嫌がらず、雪窪に片膝をついて広い衣で子どもを固く包み込み、自分でも意味のわからないまま「今度こそ、抱きとめた」と小さく呟いた。",
        },
      ],
    },
    shadow: {
      title: "暗影（影の君主）",
      description:
        "暗影（影の君主）の人物誌。影を借りて封界を抜け、裂け目の彼方から生還した独行のアサシン——その足取り、流儀、風雪に残る不気味な挿話。",
      titles: "影の君主、永夜の歩む者、影の如く付き従う者",
      quote: "光の裏側は、すべて我が国。",
      role: "裂け目の彼方からの生還者",
      biography: [
        "深くかぶったフードの下の素顔を見た者はなく、素性を掴めた集落もひとつとしてない。噂では、常人なら二度と戻れない砕界の裂け目へ単身で踏み込みながら、生きて引き返してきたのだという。それ以来、彼はどの砕界でも最も出くわしたくない影となった——浮橋が架けられ、界芯に手が伸びる場所には、いつの間にか誰のものでもない影がひとつ増えている。",
        "どの勢力にも属さず、生きる者と言葉を交わすこともほとんどない。彼の目には、説明も言い争いも無意味に映っている——目の前の冬に命を賭けている探索隊や村人を言葉で引き留められるはずもなく、ならば刃を振るうときに迷わず断ち切るしかない。冷血と罵られ、生きる道を断つ宿敵と憎まれても、弁解ひとつせず振り返りもしない。",
      ],
      notes: [
        { label: "足取り", text: "どの街にも留まらず、旅人や猟師の影を借りて封界を越え、北境の雪原と荒れ果てた星墟を音もなく渡り歩く。" },
        { label: "流儀", text: "徹底して現実的かつ冷徹。余計な建前は口にせず、退路を断つべき局面で情に流されることもない。" },
        { label: "携える物", text: "漆黒のフード付き長外套と、逆手に握る一対の湾刀。背後には本人より半拍遅れて動く影の輪郭がうっすらと浮かぶ。" },
        { label: "距離と忌避", text: "眩しい烈火や人だかりの焚き火を避け、壁際や光の届かない死角から冷ややかに見据え、生者を三歩以内へ近づけない。" },
      ],
      episodes: [
        {
          title: "炉端の九つ目の影",
          text: "北境の猟師が山で二日迷った末に凍った鹿をひとりで引きずって村へ戻り、その夜、八人が泥炭の炉を囲んで汁をすすっていた。誰かが鹿の脂を火へ投げ入れて炎が跳ね上がった瞬間、壁には細長い黒い影が九つ伸びていた——猟師が椀を置こうと身をかがめたとき、余分なひとつだけが一瞬まっすぐ立ち尽くし、半拍遅れて低く沈んだ。夜明けに熾火が冷えきったころ、風口を抜けるために影を借りていた客はもうどこにもいなかった。",
        },
        {
          title: "二言目を待たない刃",
          text: "断崖の縁で探索隊の行く手を塞ぐと、決まって「裂け目の向こうで何を見たのか」「なぜ生きている者の道を断つのか」と問い詰められる。彼はまともに答えず、死にゆく相手と正否を論じることもしない。二言目が口をつくより先に長外套は足もとの闇へ溶け、喉元と橋綱のあいだには二筋の冷たい刃光だけが残る。",
        },
      ],
    },
    sekien: {
      title: "赤焰（炎陽の子）",
      description:
        "赤焰（炎陽の子）の人物誌。南方の暖光を守り、自らの血肉で消えぬ火種を引き受けた熱血の先鋒——その気質、暮らしの癖、野営でのささやかな挿話。",
      titles: "炎陽の子、赤天の烈日、永く燃ゆる焰",
      quote: "この火は術にあらず、我が血肉なり。",
      role: "南方の暖光の先鋒",
      biography: [
        "南方の地平には、決して消えない紅と黄の暖光が低く垂れている。周囲は畏れを込めて彼を「炎陽の子」と呼ぶが、当人はそんな仰々しい肩書きを歯牙にもかけない——神の末裔などという呼び名は薄っぺらいし、胸に宿るこの火は外から借りた見世物ではなく、自らの血肉で引き受けた確かな重みだからだ。胸の火が燃えているかぎり、どれほど凍てつき暗くとも、まず剣を振るって道を開く役は誰かが買わねばならない。",
        "気性は烈風のようにまっすぐで、声も大きく好き嫌いがそのまま顔に出る。遠回しな探り合いや駆け引きを嫌い、仲間が暗がりで黙り込んでいるのを見るのが何より耐えられない。普段はいつも力が有り余っているようにまず体から動くが、力を使い果たしてひとり座り込むときだけ、頭頂で跳ねる赤紅の髪の炎がふっと低く縮み、誰にもこぼさない疲労の色がほんの少しだけ覗く。",
      ],
      notes: [
        { label: "持ち場", text: "南境の暖光が途切れない地に常駐し、寒風が最も厳しく明かりが足りない前線ほど真っ先に先陣へ立つ。" },
        { label: "気質と口癖", text: "声は大きく、腹を立ててもすぐ晴れる。飾り気のない直球の物言いで、宿や野営がしんと静まり返るのを何より嫌がる。" },
        { label: "佇まい", text: "逆立つ赤紅の短髪の毛先で本物の炎が揺らぎ、力を使い込むと火勢がひと回り小さくなる。重い鉄甲は着ず、火に強い革の胴衣を羽織るだけ。" },
        { label: "好みと苦手", text: "熱い汁物と炙り肉、焚き火を囲む賑やかなざわめきが好き。湿った静けさや、仲間を勘定で駒にする冷たい計算が大嫌い。" },
      ],
      episodes: [
        {
          title: "焚き火が静まるのが一番つらい",
          text: "昼の戦いで真っ先に飛び出す彼も、ひと息つく時間になるとかえってじっとしていられない。干し飯が硬いだの火力が足りないだのと他愛もない話を次々に振り、誰かが黙って俯いていれば椀を手にしたまま隣へ詰め寄る。付き合いの長い者は知っている——目立ちたいのではなく、周囲に人の気配がないほど冷えきる静けさに耐えられないだけなのだと。",
        },
        {
          title: "ひと回り小さくなった髪の炎",
          text: "誰もが彼を底なしの体力だと信じているが、苦しい戦いを終えるたびに風裏の隅でひとり腰を下ろす姿を気にかける者は少ない。そのあいだだけは大きな声も潜め、古い火傷跡だらけの手のひらをわずかな余熱にかざす。頭頂で勢いよく跳ねていた毛先の炎も低く縮み——やがて火が戻ってくると、膝の灰を払って何事もなかったように笑いながら輪へ戻っていく。",
        },
      ],
    },
    aoiro: {
      title: "青蘿（星を喰らう荊）",
      description:
        "青蘿（星を喰らう荊）の人物誌。集落に土地ごと切り離され、猛毒の荊棘と共生する毒弓の射手——その来歴、棘のある気質、道中のささやかな挿話。",
      titles: "星を喰らう荊棘、苗床の捨て子、翠緑の災厄",
      quote: "わたしは、捧げられて捨てられた子。",
      role: "雇われの道案内・射手",
      biography: [
        "かつて腐敗が広がったとき、彼女が暮らしていた集落は自分たちを守るため、迷いもなく彼女を毒に満ちた廃土ごと切り離し、虚空へ投げ捨てた。体に宿った星喰いの荊棘とともにどうにか生き延びて以来、彼女はこの砕界で口先だけの約束など黴びた干し飯ひとつにもならないことを骨身に刻んでいる——信じられるのは、手に握った長弓と、きちんと決めた報酬と、塞がれていない退路だけだ。",
        "口は悪く猜疑心も強い。人を見るときは、相手がいざという場面で傍らの人間を盾にして突き落とすかどうかを最初に値踏みする。「大局のため」「みんな家族だ」といった体裁のいい言葉ほど吐き気がするという。雇われて同行するときは、報酬から途中で引き返すときの違約金、踏み込ませてはいけない線まで最初にすべて突きつけ、恩を借りることも誰かに勝手に決められることも決して許さない。",
      ],
      notes: [
        { label: "出自と印", text: "集落に切り捨てられた猛毒の苗床から這い上がり、手足に共生する棘付きの青蔓を纏う。並の薬草や毒はまるで効かない。" },
        { label: "話しぶり", text: "棘があり、人の痛いところを突く。勘定にはきわめて細かく、耳ざわりのいい正論を聞けば冷笑で遮り、誰にも花を持たせない。" },
        { label: "携える物", text: "生きた荊棘と蔓を縒り合わせた長弓と、神経毒を染み込ませた矢。矢筒に触れさせる相手は誰ひとりいない。" },
        { label: "流儀と禁忌", text: "約束した報酬は一銭たりとも欠かさせず、引き揚げる生者を勝手に勘定から消すことも許さない。「大局」を口実に捨て駒を作る者を最も憎む。" },
      ],
      episodes: [
        {
          title: "出発の前にまず撤退料を決める",
          text: "よその隊が焦林と星墟の境目を越える道案内を頼んだとき、隊長は気前のいい挨拶でも返ってくるつもりでいた。ところが彼女は指を折りながら案内料・偵察の手当て・予定外に迂回した場合の換算まで淀みなく並べ立て、最後に「本当に人を置いて逃げる段になったら、しんがりなんて当てにしないでよ」と言い放った。口は誰より悪かったが、危険な隘路に入るたび、退路の伏兵を最初に射抜いたのはいつも彼女の毒矢だった。",
        },
        {
          title: "ボロボロの日誌への冷やかし",
          text: "灰燼が休む間も歩く間も鎖の日誌を広げてかさかさと書き続けているのを見て、彼女は決まって呆れたように笑い、「この腐った世の中が空っぽになったら、そのボロ帳面は幽霊にでも読ませるの」と憎まれ口を叩く。それでも夜番のときに冷たい風が紙の端をめくり散らすと、焚き火へ掃き入れてしまうような真似は一度もしたことがない。",
        },
      ],
    },
    kaijin: {
      title: "灰燼（末頁の記録者）",
      description:
        "灰燼（末頁の記録者）の人物誌。両手と前半生の記憶を失い、灰霧で毛筆を執ってささやかな日常を書き留める学者——その歩み、癖、道中の挿話。",
      titles: "末頁の記録者、触れざる手、灰の史書の校訂者",
      quote: "ペン先のかさかさという音だけが、私がまだ在ることの証だ。",
      role: "鎖の日誌の記録者",
      biography: [
        "かつての本名も、両親の顔も、裂け目に足を踏み入れる前に立てた誓いも、もう思い出せない。両肘から先の肉体は跡形もなく失われ、杯の温もりも吹雪の冷たさも感じられない。粗い紙の上を毛筆が走るかさかさという音だけを耳に、自分がまだこの世にとどまっていることを幾度となく確かめている。",
        "立ち居振る舞いは昔日の学者そのもので、語り口は穏やかで礼儀正しい。けれどその奥には、忘却への強迫観念にも似た焦りが潜んでいる。誰かが何気なく口喧嘩をしたり、干し飯の苦さに文句を言ったり、分かれ道を勘違いしたりするたび、灰霧で形づくった指先にすぐ墨を含ませて書き留める——自分の目で見たこと、人から聞いたこと、自らの推測をはっきりと書き分け、書かれたくないという相手の意向も受け入れたうえで、それでも生きた証がただこぼれ落ちてしまうのだけは食い止めようとしている。",
      ],
      notes: [
        { label: "佇まいと感触", text: "深くかぶったフードからのぞくのは蒼白い顎だけ。水墨の長衣の裾はたえず薄い煙になってほどけ、肘から先の欠けた肉体の代わりに、渦巻く灰霧が指を成して筆と紙を操る。" },
        { label: "口癖と習慣", text: "物腰は丁寧で控えめ。話の途中でふと止まり、書き間違えていないか頁を戻って確かめることが多い。どうでもよい瑣末な出来事ほど細かく覚えている。" },
        { label: "携える物", text: "腰に太い黒鉄の鎖で縛りつけた分厚い革表紙の日誌と、一本の毛筆——最初の二頁は固く鎖で封じられており、自分の名前を確かめるのにも三頁目から開かねばならない。" },
        { label: "好みと執着", text: "頁をめくる微かな音と古い墨の匂いが好き。王朝の興亡や大仰な叙事詩には目をくれず、名もなき人が生きたひとことと小さな癖を残すことだけに執着している。" },
      ],
      episodes: [
        {
          title: "まず三頁目を開かせてほしい",
          text: "初めて旅をともにする者から呼び名を尋ねられると、彼はいつも礼儀正しく頷き、慌てる素振りもなく腰の鉄鎖をほどく。灰霧で形づくった細い指で分厚い日誌を三頁目まで開き、そっと目を落としてから穏やかに答えるのだ。「よし、行こう。霧が薄れる前に」——固く封じられた最初の二頁に、もともと誰の名前が記されていたのかを尋ねた者はいない。",
        },
        {
          title: "松煙墨が苦いと言った記録",
          text: "学者の記録なら天地を覆すような大事件ばかりだと思われがちだが、彼の紙面を開いてみると、並んでいるのは誰の靴紐がいつも裏返しの固結びになっているかとか、干し餅をこっそりつまみ食いして口元についた松煙墨を苦いとぼやいたのは誰かとか、風口で誰が悪態をついたかといったことばかりだ。偉い人には名を残す石碑がある、と彼は静かに言う。振り返った端から風にさらわれてしまうこうしたささやかな端切れこそ、今書き留めておかなければ、本当に誰も覚えていないままになるのだと。",
        },
      ],
    },
  },
  world: {
    title: "世界観：砕裂と砕界樹",
    description:
      "『砕界』の世界。万物の地温と理が引き、先人は界芯を打ち込んで病んだ大地を虚空へ切り離した。この大地に選ばれた主人公などいない——断脈と封界の由来、砕界樹、そして各章を紹介します。",
    sections: [
      {
        id: "shattering",
        heading: "断脈と封界",
        body: [
          "二十余年前、天地の熱と形と記憶をつなぎ留めていた底層の理が、後戻りできないほど引き始めた。腐敗は地脈を伝って広がり、土地は立て続けに実りを失い、生きる者は飢えと寒さ、眠りのなかで痛みや記憶、顔の輪郭を少しずつ失い、生前の所作だけをその場で繰り返す空の殻——「失形者」へと成り果てた。",
          "腐敗が大陸全土へ燃え移るのを食い止めるため、旧世界の定脈師は巨大な界芯を打ち込んで強引に地脈を爆破し、病みきった大地を主大陸から切り離して虚空へ放り出し、止むことのない猛吹雪や沈まぬ烈日、苦海を呼び寄せて固く封じ込めた。砕裂は神が下した天罰などではない——全面崩壊の前に先人が腕を断って血を止め、自らを救うために打った最後の手だった。",
        ],
      },
      {
        id: "ensemble",
        heading: "極限で交差する足音",
        body: [
          "この大地に選ばれた主人公などいない。誰かひとりが全員の代わりに決断を下すこともない。二十年後、封じられた砕界の孤島も断ち切られた主大陸もともに生気を使い果たした。傍らの人が目の前の冬を生き延びられるよう、名もなき探索隊は虚空の縁へ踏み出し、界芯を探して途絶えた道を繋ぎ直そうとする。",
          "北山の風口にとどまり生者を拾い帰る白衣の女性、闇から浮橋を斬り落として抜芯を阻む冷徹なアサシン、集落に土地ごと切り離された毒弓の射手、自らの血肉で火種を引き受けた南方の先鋒、そして筆先のかさかさという音で忘却に抗う両手を失った学者——それぞれの道が砕界でぶつかるとき、誰も傍観者ではいられない。",
        ],
      },
      {
        id: "battlefield",
        heading: "戦場は欠片そのもの",
        body: [
          "対局では、砕けた大地そのものが戦場となる。浮島どうしのあいだには足を踏み入れられない虚空の深淵が広がり、奇襲や撤退で向こう岸へ渡るには、戦場に元からある転送門を使うか、断崖の縁に自らの手で新たな転送門を架けることになる。足場のある陸地では、その場に高い壁を築いて進路や退路を断つこともできる。",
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
      "『砕界』の遊び方。行動力で移動・カード・スキルを使い分け、スキルで書き換わる高低差のある立体戦場で位置を奪い合う。対戦中にレベルを上げ、殲滅・占領・ボス撃破で勝利を目指す。",
    lead: "『砕界』はターン制ストラテジー。対戦ごとにキャラクターを連れて欠片でできた立体戦場に降り立ち、行動力・手札・スキルで高所や有利な位置を奪い、地形を書き換えながら、どちらかが勝つまで戦う。",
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
          "欠片と欠片のあいだには虚空がある。戦場に元からある転送門のほか、その縁に立てば虚空を越える転送門を築き、対岸への道を開ける。",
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
          "マッチング・試練・カジュアル・物語の戦闘はいずれも殲滅で決着する。占領戦は要衝の保持で勝敗を決め（相手のキャラクターをすべて倒しても勝利となる）、ボス戦は 3 人協力でのボス撃破、カスタムルームではマップを選び、勝利条件を殲滅か占領から選択できる。",
          "3v3 では、HP が尽きたキャラクターは要救護となって倒れ、隣接する味方が助け起こせる。チーム全員が倒れると敗北となる。",
        ],
        terms: [
          { term: "殲滅", text: "相手のキャラクターをすべて倒す。" },
          { term: "占領", text: "戦場の要衝を奪って保持し、条件を先に満たしたほうが勝つ。相手のキャラクターをすべて倒しても勝利となる。" },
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
          "『砕界』は一度きりの単発ミニゲームや、匿名のまま遊ぶだけの簡易なブラウザ対戦ではなく、長編のストーリー、キャラクター育成、公平な対戦を備えた本格的なストラテジー作品です。パスワード不要の Hoshi ID（パスキー・メール・外部アカウント対応）でログインすると、育成データや戦績、途中で一時停止したソロ対局がクラウドに保存されます。PC で閉じてからスマートフォンなど別の端末でログインしても、止めた一手からそのまま続きを遊べるほか、Hoshivel の他作品も同じアカウントで利用できます。",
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
          "マッチング・試練・カジュアル・物語の戦闘は殲滅、つまり相手のキャラクターをすべて倒すと勝ちです。占領戦では要衝を奪って保持する占領（相手の全滅でも勝利）で決着し、カスタムルームでは殲滅と占領のどちらかを選べます。ボス戦では 3 人で協力して中央の主城のボスを討つボス撃破を目指します。",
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
        a: ["第一章〈風雪の通り道〉と第二章〈星痕の紀元〉はいずれも公開中です。新しいアカウントは第一章から始まり、第一章の物語をすべて読み終えると第二章が解放されます。"],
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
