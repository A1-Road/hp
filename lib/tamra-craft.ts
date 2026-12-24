// Tamra Craft: provisional lineup (3 colours x tetsubin / silver kettle) and the sample maker story.
// Everything here is a placeholder until workshops, prices and photographs are settled. The detail pages are noindex.
import { localeHref, type SiteLocale } from "@/lib/site-locale";

type T = Record<SiteLocale, string>;
export const COLOURS: { id: string; name: string; from: T }[] = [
  { id: "titanium-blue", name: "Titanium Blue", from: { ja: "チタンマフラーの焼け色", en: "the heat tint of a titanium exhaust", zh: "鈦合金排氣管的燒色" } },
  { id: "ventilated-orange", name: "Ventilated Orange", from: { ja: "ブレーキディスクの赤熱", en: "a brake disc glowing red", zh: "煞車碟盤的赤熱" } },
  { id: "manigold", name: "Manigold", from: { ja: "エキマニの焼け色", en: "the heat tint of an exhaust manifold", zh: "排氣歧管的燒色" } },
];
export const KINDS: { id: string; name: T; material: T }[] = [
  { id: "tetsubin", name: { ja: "鉄瓶", en: "Tetsubin", zh: "鐵瓶" }, material: { ja: "鉄", en: "Iron", zh: "鐵" } },
  { id: "silver", name: { ja: "銀瓶", en: "Silver kettle", zh: "銀瓶" }, material: { ja: "銀", en: "Silver", zh: "銀" } },
];
export const ITEMS = KINDS.flatMap((kind) => COLOURS.map((colour) => ({ slug: `${kind.id}-${colour.id}`, kind, colour, image: `/tamra-craft/${kind.id}-${colour.id}.webp` })));
export const STORY_PATH = "/tamra-craft/stories/tanaka-seisakusho";

export const UI: Record<SiteLocale, Record<string, string>> = {
  ja: {
    own: "自社の品：鉄瓶と銀器", ownLead: "三つの色を、鉄瓶と銀瓶に重ねます。注文を受けてから、一つずつ作ります。", concept: "企画中・仮のラインナップ",
    priceSoon: "価格は準備中", imageNote: "画像は色のイメージです。実物の写真ではありません。",
    select: "町工場の品：台所用品", selectLead: "作り手を訪ねて話を聞き、その人の品と一緒に紹介します。", sample: "見本・架空の会社です", read: "記事を読む →",
    back: "← 品の一覧", notify: "発売を知らせてもらう", about: "この品について", colour: "色", material: "素材", make: "作り方", made: "注文を受けてから、一つずつ作ります", maker: "作り手", makerSoon: "工房が決まり次第、ここで紹介します", price: "価格", ask: "買う前に聞く", others: "ほかの品",
  },
  en: {
    own: "Our own pieces: tetsubin and silver", ownLead: "Three colours, on iron and silver kettles. Each one is made after you order.", concept: "In planning. Provisional lineup",
    priceSoon: "Price to come", imageNote: "Images show the colour idea. They are not photographs of finished pieces.",
    select: "From small factories: kitchenware", selectLead: "We visit the maker, listen, and introduce the story together with the product.", sample: "Sample. This company is fictional", read: "Read the story →",
    back: "← All pieces", notify: "Tell me when it is released", about: "About this piece", colour: "Colour", material: "Material", make: "Making", made: "Made one at a time, after you order", maker: "Maker", makerSoon: "We will introduce the workshop here once it is decided", price: "Price", ask: "Ask before you buy", others: "Other pieces",
  },
  zh: {
    own: "自家品項：鐵瓶與銀器", ownLead: "將三種顏色融入鐵瓶與銀瓶。接到訂單後，一件一件製作。", concept: "企劃中・暫定品項",
    priceSoon: "價格準備中", imageNote: "圖片為顏色示意，並非實品照片。",
    select: "町工場的品項：廚房用品", selectLead: "我們走訪製作者、聆聽他們的故事，並與產品一起介紹。", sample: "範例・虛構的公司", read: "閱讀文章 →",
    back: "← 所有品項", notify: "發售時通知我", about: "關於這件作品", colour: "顏色", material: "材質", make: "製作方式", made: "接到訂單後，一件一件製作", maker: "製作者", makerSoon: "工坊確定後，將在此介紹", price: "價格", ask: "購買前諮詢", others: "其他品項",
  },
};
export const itemName = (i: (typeof ITEMS)[number], l: SiteLocale) => `${i.kind.name[l]} ${i.colour.name}`;
export const itemLine = (i: (typeof ITEMS)[number], l: SiteLocale) => ({
  ja: `${i.colour.from.ja}を、${i.kind.name.ja}に重ねた一品。`,
  en: `${i.kind.id === "tetsubin" ? "An iron kettle" : "A silver kettle"} in the colour of ${i.colour.from.en}.`,
  zh: `將${i.colour.from.zh}融入${i.kind.name.zh}的一件作品。`,
})[l];

export const STORY_TITLE: T = {
  ja: "他人の部品を50年作ってきた工場が、初めて自分の名前を入れたフライパン",
  en: "After 50 years of making other people’s parts, a factory put its own name on a frying pan",
  zh: "替別人做了50年零件的工廠，第一次在平底鍋刻上自己的名字",
};

/** Lineup and story teaser, inserted into the generated /tamra-craft page at <!--tc-lineup-->. */
export function lineupHtml(l: SiteLocale) {
  const t = UI[l];
  const cards = ITEMS.map((i) => `<a class="tc-card" href="${localeHref(l, `/tamra-craft/${i.slug}`)}"><img src="${i.image}" alt="${itemName(i, l)}" width="1000" height="1000" loading="lazy"><span class="tc-name">${i.kind.name[l]}</span><span class="tc-colour">${i.colour.name}</span><span class="tc-small">${t.priceSoon}</span></a>`).join("");
  return `<section id="lineup" class="tc-sec"><h2 class="tc-h2">${t.own}</h2><p class="tc-lead">${t.ownLead}</p><span class="tc-tag">${t.concept}</span><div class="tc-grid">${cards}</div><p class="tc-small">${t.imageNote}</p></section>`
    + `<section class="tc-sec"><h2 class="tc-h2">${t.select}</h2><p class="tc-lead">${t.selectLead}</p></section>`;
}

/** Sample story for workshops, inserted into the Japanese /tamra-craft page at <!--tc-story-->. */
export function storyHtml() {
  const l = "ja" as const;
  const t = UI[l];
  return `<div id="stories" class="tc-sample"><p>取材すると、こういう記事になります。これは見本で、会社も人も架空です。写真はAIで作りました。御社の記事では、実際に伺って撮影します。</p><a class="tc-story" href="${localeHref(l, STORY_PATH)}"><img src="/tamra-craft/story-pan.webp" alt="${STORY_IMAGES.pan.alt[l]}" width="1248" height="832" loading="lazy"><span class="tc-story-body"><span class="tc-tag">${t.sample}</span><span class="tc-story-title">${STORY_TITLE[l]}</span><span>${t.read}</span></span></a></div>`;
}

/** Pictures of the fictional sample story, made with AI. */
export const STORY_IMAGES: Record<string, { src: string; width: number; height: number; alt: T; caption?: T }> = {
  machine: { src: "/tamra-craft/story-machine.webp", width: 1344, height: 756, alt: { ja: "回る金属の円板と、古いへら絞りの機械", en: "A metal disc spinning on an old spinning lathe", zh: "舊旋壓機上旋轉的金屬圓板" } },
  craftsman: { src: "/tamra-craft/story-craftsman.webp", width: 1248, height: 832, alt: { ja: "回る金属の板に棒を当てる職人の横顔", en: "A craftsman in profile pressing a rod against a spinning metal disc", zh: "職人側臉，正把棒子抵在旋轉的金屬板上" } },
  family: { src: "/tamra-craft/story-family.webp", width: 1152, height: 864, alt: { ja: "工場の前に立つ父と子の、古い写真", en: "An old print of a father and son standing in front of their factory", zh: "父子站在工廠前的老照片" }, caption: { ja: "父と、子どもの頃の誠さん", en: "Makoto as a boy, with his father", zh: "童年的誠先生與父親" } },
  pan: { src: "/tamra-craft/story-pan.webp", width: 1248, height: 832, alt: { ja: "裏側に田中と刻まれた鉄のフライパンを持つ手", en: "Hands holding an iron pan with Tanaka stamped on the underside", zh: "雙手拿著底部刻有「田中」的鐵製平底鍋" } },
  factory: { src: "/tamra-craft/story-factory.webp", width: 1248, height: 832, alt: { ja: "夕方、シャッターが少し開いた町工場", en: "A small factory in the evening with its shutter partly open", zh: "傍晚，鐵捲門半開的小工廠" } },
};
export const AI_NOTE: T = { ja: "AIで作ったイメージ", en: "Image made with AI", zh: "AI 製作的示意圖" };
