import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TamraCraftShell from "@/components/tamra-craft-shell";
import { getSiteLocale } from "@/lib/locale";
import { localeHref } from "@/lib/site-locale";
import { ITEMS, UI, itemLine, itemName } from "@/lib/tamra-craft";

type Props = { params: Promise<{ item: string }> };
const find = async (params: Props["params"]) => { const { item } = await params; return ITEMS.find((i) => i.slug === item); };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const item = await find(params);
  if (!item) return {};
  const locale = await getSiteLocale();
  if (locale !== "ja") return {};
  return { title: { absolute: `${itemName(item, locale)}｜Tamra Craft` }, description: itemLine(item, locale), robots: { index: false, follow: true }, openGraph: { title: itemName(item, locale), images: [item.image] } };
}

export default async function Page({ params }: Props) {
  const item = await find(params);
  const locale = await getSiteLocale();
  if (!item || locale !== "ja") notFound();
  const t = UI[locale];
  const colourName = item.colour.name;
  const rows = [
    [t.colour, `${colourName}（${item.colour.from[locale]}）`],
    [t.material, item.kind.material[locale]], [t.make, t.made], [t.maker, t.makerSoon], [t.price, t.priceSoon],
  ];
  return (
    <TamraCraftShell locale={locale}>
      <div className="tc-wrap">
        <a className="tc-back" href={`${localeHref(locale, "/tamra-craft")}#lineup`}>{t.back}</a>
        <div className="tc-item">
          <figure><img src={item.image} alt={itemName(item, locale)} width={1000} height={1000} /><figcaption className="tc-small">{t.imageNote}</figcaption></figure>
          <div>
            <span className="tc-tag">{t.concept}</span>
            <h1 className="tc-h1">{item.kind.name[locale]}<span>{colourName}</span></h1>
            <p className="tc-lead">{itemLine(item, locale)}</p>
            <a className="btn tc-btn" href={localeHref(locale, "/contact")}>{t.notify}</a>
            <h2 className="tc-h3">{t.about}</h2>
            <dl className="tc-dl">{rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <h2 className="tc-h3">{t.ask}</h2>
            <div className="tc-ask"><a href="https://m.me/tamracraft.yedo">Messenger</a><a href="https://ig.me/m/tokyocarsniper">Instagram</a></div>
          </div>
        </div>
        <h2 className="tc-h2">{t.others}</h2>
        <div className="tc-grid">
          {ITEMS.filter((i) => i.slug !== item.slug && (i.kind === item.kind || i.colour === item.colour)).map((i) => (
            <a key={i.slug} className="tc-card" href={localeHref(locale, `/tamra-craft/${i.slug}`)}>
              <img src={i.image} alt={itemName(i, locale)} width={1000} height={1000} loading="lazy" />
              <span className="tc-name">{i.kind.name[locale]}</span><span className="tc-colour">{i.colour.name}</span>
            </a>
          ))}
        </div>
      </div>
    </TamraCraftShell>
  );
}
