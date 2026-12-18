import { getSiteLocale } from "@/lib/locale";
import { redesignPages } from "@/lib/redesign/pages.generated";
import { pageJsonLd, type PagePath } from "@/lib/redesign/seo";
import HubspotForm from "@/components/hubspot-form";

const json = (data: unknown) => JSON.stringify(data).replace(/</g, "\\u003c");

/** Renders one page of the 2026-12 redesign, as converted from redesign-2026-12/project. */
export default async function RedesignPage({ path }: { path: PagePath }) {
  const locale = await getSiteLocale();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json(pageJsonLd(path, locale)) }} />
      <div className="ar-page" dangerouslySetInnerHTML={{ __html: redesignPages[path][locale] }} />
      {path === "/contact" && (
        <HubspotForm portalId="246807977" formId="adc556cb-cfc8-4a4f-8350-fdadc91c052a" region="na2" frame={false} />
      )}
    </>
  );
}
