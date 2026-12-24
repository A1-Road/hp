import type { ReactNode } from "react";
import { localeHref, type SiteLocale } from "@/lib/site-locale";

/** Header and footer shared by the Tamra Craft detail pages. */
export default function TamraCraftShell({ locale, children }: { locale: SiteLocale; children: ReactNode }) {
  return (
    <div className="ar-page tc-page">
      <header className="tc-header">
        <a href={localeHref(locale, "/tamra-craft")}>TAMRA CRAFT</a>
      </header>
      {children}
      <footer className="tc-footer">A-ONE ROAD CO., LTD. ｜ MAKE MATTER MATTER</footer>
    </div>
  );
}
