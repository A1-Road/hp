import type { Metadata } from "next";
import { notFound } from "next/navigation";
import TamraCraftShell from "@/components/tamra-craft-shell";
import { getSiteLocale } from "@/lib/locale";
import { localeHref } from "@/lib/site-locale";
import { AI_NOTE, ITEMS, itemName, UI, STORY_IMAGES, STORY_PATH, STORY_TITLE } from "@/lib/tamra-craft";
import { STORY } from "./story";
import { PAGES } from "./pages";
import { Fragment } from "react";

/** Which picture follows which paragraph: "section index-paragraph index". */
const PLACES: Record<string, string> = { "1-1": "craftsman", "1-3": "family", "2-2": "pan", "3-1": "factory" };

export async function generateMetadata(): Promise<Metadata> {
  const l = await getSiteLocale();
  if (l !== "ja") notFound();
  return { title: { absolute: `${STORY[l].sampleTag}｜${STORY_TITLE[l]}｜Tamra Craft` }, description: STORY[l].notice, robots: { index: false, follow: true }, openGraph: { title: STORY_TITLE[l], images: [STORY_IMAGES.machine.src] } };
}

export default async function Page() {
  const l = await getSiteLocale();
  if (l !== "ja") notFound();
  const s = STORY[l];
  const to = (page: string) => localeHref(l, `${STORY_PATH}/${page}`);
  const picture = (id: string) => {
    const i = STORY_IMAGES[id];
    return (
      <figure className="tc-figure">
        {id === "pan"
          ? <a href={to("pan")}><img src={i.src} alt={i.alt[l]} width={i.width} height={i.height} loading="lazy" /></a>
          : <img src={i.src} alt={i.alt[l]} width={i.width} height={i.height} loading={id === "machine" ? "eager" : "lazy"} />}
        <figcaption>{i.caption && <span>{i.caption[l]}</span>}{AI_NOTE[l]}</figcaption>
      </figure>
    );
  };
  const product = (
    <a className="tc-product" href={to("pan")}>
      <img src={STORY_IMAGES.pan.src} alt="" width={STORY_IMAGES.pan.width} height={STORY_IMAGES.pan.height} loading="lazy" />
      <strong>{s.product.name}</strong><span>{s.product.spec}</span><b>{PAGES[l].see}</b>
    </a>
  );
  return (
    <TamraCraftShell locale={l}>
      <article className="tc-article">
        <a className="tc-back" href={`${localeHref(l, "/tamra-craft")}#stories`}>{s.back}</a>
        <p className="tc-notice" role="note">{s.notice}</p>
        <h1>{STORY_TITLE[l]}</h1>
        {picture("machine")}
        {s.intro.map((p) => <p key={p}>{p}</p>)}
        {s.sections.map((sec, n) => (
          <section key={sec.h}>
            <h2>{sec.h}</h2>
            {sec.p.map((p, k) => <Fragment key={p}><p>{p}</p>{PLACES[`${n}-${k}`] && picture(PLACES[`${n}-${k}`])}</Fragment>)}
            {sec.product && product}
          </section>
        ))}
        <div className="tc-exit">
          {product}
          <a className="btn tc-btn" href={to("pan")}>{s.order}</a>
          <p>{s.handled}</p>
          <a className="tc-line" href={to("work")}>{s.work}</a>
          <a className="tc-line" href={to("join")}>{s.join}</a>
        </div>
        <h2>{PAGES[l].more}</h2>
        <div className="tc-grid">
          {ITEMS.map((i) => (
            <a key={i.slug} className="tc-card" href={localeHref(l, `/tamra-craft/${i.slug}`)}>
              <img src={i.image} alt={itemName(i, l)} width={1000} height={1000} loading="lazy" />
              <span className="tc-name">{i.kind.name[l]}</span><span className="tc-colour">{i.colour.name}</span>
            </a>
          ))}
        </div>
        <p className="tc-small">{UI[l].concept}<br />{UI[l].imageNote}</p>
      </article>
    </TamraCraftShell>
  );
}
