import SiteAnalytics from "@/components/site-analytics";
import type { Metadata, Viewport } from "next";
import "./globals.css";
import Script from "next/script";
import { getSiteLocale } from "@/lib/locale";
import { LOCALE_TAG } from "@/lib/site-locale";
import { PAGE_COPY, SITE_NAME, SITE_URL, siteJsonLd } from "@/lib/redesign/seo";

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f4ede1" };

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: PAGE_COPY["/"].ja.title, template: `%s｜${SITE_NAME}` },
  description: PAGE_COPY["/"].ja.description,
  applicationName: SITE_NAME,
  authors: [{ name: "エーワンロード株式会社", url: SITE_URL }],
  creator: "エーワンロード株式会社",
  publisher: "エーワンロード株式会社",
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-snippet": -1, "max-image-preview": "large", "max-video-preview": -1 } },
  icons: { icon: "/a-one-road-logo.png", apple: "/a-one-road-logo.png" },
  formatDetection: { telephone: false, email: false, address: false },
};

const SKIP = { ja: "本文へ移動", en: "Skip to content", zh: "跳至內容" };
const FONTS = "https://fonts.googleapis.com/css2?family=Libre+Baskerville:ital@0;1&family=Jost:wght@400;500&family=Noto+Serif+JP:wght@400;500&family=Noto+Sans+JP:wght@400;500&family=Noto+Serif+TC:wght@400;500&family=Noto+Sans+TC:wght@400;500&display=swap";

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const locale = await getSiteLocale();
  return (
    <html lang={LOCALE_TAG[locale]}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href={FONTS} />
        <link rel="alternate" type="text/plain" href="/llms.txt" title="llms.txt" />
      </head>
      <body>
        <a href="#main-content" className="ar-skip">{SKIP[locale]}</a>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd(locale)).replace(/</g, "\\u003c") }} />
        <Script src="https://www.googletagmanager.com/gtag/js?id=G-SBXZP4QP82" strategy="afterInteractive" />
        <Script id="gtag-init" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-SBXZP4QP82');`}
        </Script>
        <SiteAnalytics />
        <main id="main-content">{children}</main>
      </body>
    </html>
  );
}
