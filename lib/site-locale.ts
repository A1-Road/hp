export type SiteLocale = "ja" | "en" | "zh";
export const SITE_LOCALES: SiteLocale[] = ["ja", "en", "zh"];
export const SITE_LANG_COOKIE = "site-lang";
/** BCP 47 tags for <html lang> and hreflang. */
export const LOCALE_TAG: Record<SiteLocale, string> = { ja: "ja", en: "en", zh: "zh-Hant" };
export const OG_LOCALE: Record<SiteLocale, string> = { ja: "ja_JP", en: "en_US", zh: "zh_TW" };
export function localeHref(locale: SiteLocale, href: string): string {
  if (!href.startsWith("/") || /^\/(en|zh)(\/|$)/.test(href) || href.startsWith("/privacy-policy")) return href;
  return locale === "ja" ? href : `/${locale}${href === "/" ? "" : href}`;
}
