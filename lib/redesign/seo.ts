import type { Metadata } from "next";
import { getSiteLocale } from "@/lib/locale";
import { LOCALE_TAG, OG_LOCALE, SITE_LOCALES, localeHref, type SiteLocale } from "@/lib/site-locale";

export const SITE_URL = "https://a-oneroad.com";
export const SITE_NAME = "A-one Road";
export type PagePath = "/" | "/case-study" | "/about-us" | "/tamra-craft" | "/contact";

type Copy = { title: string; description: string };
// Titles and descriptions follow the visible copy of each page, so search and AI answers quote what the page says.
export const PAGE_COPY: Record<PagePath, Record<SiteLocale, Copy>> = {
  "/": {
    ja: { title: "エーワンロード株式会社｜日本の職人の技を、世界へ", description: "エーワンロードは、日本の職人の技を世界に届ける会社です。作り手の技と物語を伝えるコンテンツ、日本と海外の両方向の売り先づくり（グローバルマーケティング）、作り手と買い手が出会うイベントを一気通貫で支援。工芸ブランド「Tamra Craft」も展開しています。" },
    en: { title: "A-one Road｜Taking Japanese craftsmanship to the world", description: "A-one Road takes the craftsmanship of Japan’s artisans to the world: content that tells makers’ stories, global marketing that opens markets between Japan and the world, and events where makers and buyers meet. Home of the craft brand Tamra Craft." },
    zh: { title: "A-one Road｜把日本職人的技藝帶向世界", description: "A-one Road 是把日本職人技藝帶向世界的公司。從傳達職人技藝與故事的內容、日本與海外雙向的銷售通路（全球行銷），到讓職人與買家直接相遇的活動，提供一條龍支援。並經營工藝品牌「Tamra Craft」。" },
  },
  "/case-study": {
    ja: { title: "ケーススタディ｜コンテンツ・グローバルマーケティング・イベント｜エーワンロード", description: "エーワンロードができること。専門メディアで1年1,000人の購読者、国内展示会で出展ブース中1位のリード獲得、香港のカンファレンスでリード100件、4か月で300人を集客したイベントなど、3つの事業の実績と支援内容。" },
    en: { title: "Case Studies｜Content, Global Marketing and Events｜A-one Road", description: "What A-one Road does, with results: 1,000 subscribers in a year on a specialist outlet, No. 1 in leads among exhibitors at a Japanese trade show, 100 leads at a Hong Kong conference, and 300 attendees gathered in four months for one event." },
    zh: { title: "案例｜內容・全球行銷・活動｜A-one Road", description: "A-one Road 能做的事與實績：專業媒體一年1,000名訂閱者、日本展會參展攤位中名單數第一、香港研討會100筆名單、4個月為一場活動召集300人。" },
  },
  "/about-us": {
    ja: { title: "会社概要｜設立の理由・理念・あゆみ・代表｜エーワンロード", description: "エーワンロード株式会社（横浜）の会社概要。設立の理由、理念「すべての人の正当な価値を取り戻す」、5つのクレド、2021年の創業からのあゆみ、代表取締役 田村一馬の経歴、所在地・法人番号。" },
    en: { title: "Company｜Why we were founded, mission, history and CEO｜A-one Road", description: "About A-one Road Co., Ltd., Yokohama: why we were founded, our mission to restore the rightful value of every person, five credos, our history since 2021, CEO Kazuma Tamura, address and corporate number." },
    zh: { title: "公司概要｜創立緣由・理念・沿革・代表｜A-one Road", description: "A-one Road 株式會社（橫濱）的公司概要：創立緣由、理念「找回每個人應有的價值」、五項信條、2021年創立以來的沿革、代表董事田村一馬的經歷、地址與法人番號。" },
  },
  "/tamra-craft": {
    ja: { title: "Tamra Craft｜自動車の世界観と日本の工房の技を重ねた工芸ブランド", description: "Tamra Craftは、自動車の世界観と日本の工房の技を重ねた工芸のブランド。チタンマフラーやブレーキディスクの焼け色から生まれた三つの色で、鉄瓶・銀瓶、茶器、鍋・土鍋、チタンの器を完全受注生産で届けます。" },
    en: { title: "Tamra Craft｜A craft brand where car culture meets Japanese workshops", description: "Tamra Craft layers the world of the automobile onto the skill of Japanese workshops. Three colours drawn from heat-tinted titanium mufflers and glowing brake discs, on iron and silver kettles, tea ware, pots and titanium vessels, made to order." },
    zh: { title: "Tamra Craft｜融合汽車世界觀與日本工坊技藝的工藝品牌", description: "Tamra Craft 將汽車的世界觀與日本工坊的技藝相互疊合。以鈦合金排氣管與煞車碟盤的燒色為靈感的三種顏色，打造鐵瓶・銀瓶、茶器、鍋・土鍋與鈦器，完全接單生產。" },
  },
  "/contact": {
    ja: { title: "お問い合わせ｜エーワンロード", description: "エーワンロードへのお問い合わせ。作り手・工房の方の海外販売、海外の買い手・ブランドの方の調達、メディア・協業のご相談を受け付けています。2営業日以内に返信。面談のご予約も可能です。" },
    en: { title: "Contact｜A-one Road", description: "Contact A-one Road about selling Japanese craft overseas, sourcing from Japanese makers, or media and partnerships. We reply within two business days, and you can book an online meeting." },
    zh: { title: "聯絡我們｜A-one Road", description: "聯絡 A-one Road：職人與工坊的海外銷售、海外買家與品牌的採購、媒體與合作諮詢。我們會在2個工作天內回覆，也可預約線上面談。" },
  },
};

export function alternates(path: PagePath) {
  const languages: Record<string, string> = {};
  for (const l of SITE_LOCALES) languages[LOCALE_TAG[l]] = localeHref(l, path);
  languages["x-default"] = path;
  return languages;
}

export async function redesignMetadata(path: PagePath): Promise<Metadata> {
  const locale = await getSiteLocale();
  const { title, description } = PAGE_COPY[path][locale];
  const canonical = localeHref(locale, path);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical, languages: alternates(path) },
    openGraph: {
      title, description, url: `${SITE_URL}${canonical}`, siteName: SITE_NAME, type: "website",
      locale: OG_LOCALE[locale], alternateLocale: SITE_LOCALES.filter((l) => l !== locale).map((l) => OG_LOCALE[l]),
      images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "A-ONE ROAD" }],
    },
    twitter: { card: "summary_large_image", title, description, images: ["/og-image.png"] },
  };
}

const ADDRESS = {
  "@type": "PostalAddress", postalCode: "220-0072", addressRegion: "神奈川県", addressLocality: "横浜市西区",
  streetAddress: "浅間町1丁目4-3 ウィザードビル402", addressCountry: "JP",
};
export const ORG_ID = `${SITE_URL}/#organization`;
export const FOUNDER_ID = `${SITE_URL}/about-us#kazuma-tamura`;

export function siteJsonLd(locale: SiteLocale) {
  return [
    {
      "@context": "https://schema.org", "@type": "Organization", "@id": ORG_ID,
      name: "A-one Road", legalName: "エーワンロード株式会社", alternateName: ["A-one Road Co., Ltd.", "エーワンロード", "株式会社Cuniform"],
      url: SITE_URL, logo: `${SITE_URL}/a-one-road-logo.png`, slogan: "Make Matter Matter",
      award: ["Tokyo Re:STARTER 2026 (Tokyo Metropolitan Government)", "MAKERS UNIVERSITY Cohort 11"],
      description: PAGE_COPY["/"][locale].description,
      foundingDate: "2021-03-26", founder: { "@id": FOUNDER_ID },
      taxID: "9020001140520", identifier: { "@type": "PropertyValue", propertyID: "法人番号 (Corporate Number, Japan)", value: "9020001140520" },
      address: ADDRESS, email: "admin@a1-road.com", telephone: "+81-80-4870-5690",
      contactPoint: { "@type": "ContactPoint", contactType: "customer service", email: "admin@a1-road.com", telephone: "+81-80-4870-5690", url: `${SITE_URL}/contact`, availableLanguage: ["Japanese", "English", "Chinese"] },
      knowsAbout: ["Japanese craftsmanship", "Content marketing", "Global marketing", "Cross-border e-commerce", "Crowdfunding", "Trade shows", "Event planning", "Tamra Craft", "Automobili Tamra"],
      brand: [{ "@type": "Brand", name: "Tamra Craft", url: `${SITE_URL}/tamra-craft` }, { "@type": "Brand", name: "Automobili Tamra" }],
      sameAs: ["https://linkedin.com/company/a1road", "https://github.com/A1-Road"],
    },
    {
      "@context": "https://schema.org", "@type": "WebSite", "@id": `${SITE_URL}/#website`, url: SITE_URL, name: SITE_NAME,
      alternateName: "エーワンロード", publisher: { "@id": ORG_ID }, inLanguage: SITE_LOCALES.map((l) => LOCALE_TAG[l]),
    },
  ];
}

const PAGE_TYPE: Record<PagePath, string> = { "/": "WebPage", "/case-study": "CollectionPage", "/about-us": "AboutPage", "/tamra-craft": "WebPage", "/contact": "ContactPage" };
const CRUMB: Record<PagePath, Record<SiteLocale, string>> = {
  "/": { ja: "ホーム", en: "Home", zh: "首頁" },
  "/case-study": { ja: "ケーススタディ", en: "Case Studies", zh: "案例" },
  "/about-us": { ja: "会社概要", en: "Company", zh: "公司概要" },
  "/tamra-craft": { ja: "Tamra Craft", en: "Tamra Craft", zh: "Tamra Craft" },
  "/contact": { ja: "お問い合わせ", en: "Contact", zh: "聯絡我們" },
};

export function pageJsonLd(path: PagePath, locale: SiteLocale) {
  const url = `${SITE_URL}${localeHref(locale, path)}`;
  const { title, description } = PAGE_COPY[path][locale];
  const out: object[] = [{
    "@context": "https://schema.org", "@type": PAGE_TYPE[path], "@id": `${url}#webpage`, url, name: title, description,
    inLanguage: LOCALE_TAG[locale], isPartOf: { "@id": `${SITE_URL}/#website` }, about: { "@id": ORG_ID },
    ...(path === "/about-us" ? { mainEntity: { "@id": ORG_ID } } : {}),
    ...(path === "/tamra-craft" ? { mainEntity: { "@type": "Brand", name: "Tamra Craft", url, description } } : {}),
  }];
  if (path !== "/") out.push({
    "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
      { "@type": "ListItem", position: 1, name: CRUMB["/"][locale], item: `${SITE_URL}${localeHref(locale, "/")}` },
      { "@type": "ListItem", position: 2, name: CRUMB[path][locale], item: url },
    ],
  });
  if (path === "/about-us") out.push({
    "@context": "https://schema.org", "@type": "Person", "@id": FOUNDER_ID,
    name: locale === "en" ? "Kazuma Tamura" : "田村 一馬", alternateName: locale === "en" ? "田村一馬" : "Kazuma Tamura",
    jobTitle: { ja: "代表取締役", en: "CEO", zh: "代表董事" }[locale], worksFor: { "@id": ORG_ID },
    image: `${SITE_URL}/founder-tamura.png`, url,
  });
  return out;
}
