import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TamraCraftShell from "@/components/tamra-craft-shell";
import { getSiteLocale } from "@/lib/locale";
import { localeHref } from "@/lib/site-locale";
import { AI_NOTE, STORY_IMAGES, STORY_PATH } from "@/lib/tamra-craft";
import { STORY } from "../story";
import { PAGES, PAGE_IDS } from "../pages";

type Id = (typeof PAGE_IDS)[number];
type Props = { params: Promise<{ page: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { page } = await params;
  if (!PAGE_IDS.includes(page as Id)) return {};
  const l = await getSiteLocale();
  if (l !== "ja") notFound();
  const title = page === "pan" ? STORY[l].product.name : PAGES[l][page as "work" | "join"].h;
  return { title: { absolute: `${STORY[l].sampleTag}｜${title}｜Tamra Craft` }, robots: { index: false, follow: false } };
}

export default async function Page({ params }: Props) {
  const { page } = await params;
  if (!PAGE_IDS.includes(page as Id)) notFound();
  const l = await getSiteLocale();
  if (l !== "ja") notFound();
  const t = PAGES[l];
  const pan = STORY_IMAGES.pan;
  const form = page === "pan" ? null : t[page as "work" | "join"];
  return (
    <TamraCraftShell locale={l}>
      <div className="tc-wrap">
        <a className="tc-back" href={localeHref(l, STORY_PATH)}>{t.back}</a>
        {form ? (
          <div className="tc-form">
            <span className="tc-tag">{t.notice}</span>
            <h1 className="tc-h1">{form.h}</h1>
            <p className="tc-lead">{form.lead}</p>
            {form.fields.map((f, i) => (
              <div key={f}><label htmlFor={`${l}-${page}-${i}`}>{f}</label><input id={`${l}-${page}-${i}`} disabled /></div>
            ))}
            <label htmlFor={`${l}-${page}-long`}>{form.long}</label>
            <textarea id={`${l}-${page}-long`} rows={4} disabled />
            <span className="tc-off">{t.sendOff}</span>
          </div>
        ) : (
          <div className="tc-item">
            <figure><img src={pan.src} alt={pan.alt[l]} width={pan.width} height={pan.height} /><figcaption className="tc-small">{AI_NOTE[l]}</figcaption></figure>
            <div>
              <span className="tc-tag">{t.notice}</span>
              <h1 className="tc-h1">{STORY[l].product.name}</h1>
              <p className="tc-lead">{STORY[l].product.spec}</p>
              <span className="tc-off">{t.orderOff}</span>
              <h2 className="tc-h3">{t.about}</h2>
              <dl className="tc-dl">{t.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
              <p style={{ marginTop: 24 }}><a className="tc-line" href={localeHref(l, STORY_PATH)}>{t.story}</a></p>
            </div>
          </div>
        )}
      </div>
    </TamraCraftShell>
  );
}
