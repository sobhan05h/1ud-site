import { siteData } from "@/data/site-data";
import type { Locale } from "@/data/types";
import { t } from "@/i18n/config";
import { siteUrl } from "@/lib/seo";

/** Organization, founder (Person), and WebSite structured data. No addresses or registration claims. */
export default function JsonLd({ locale }: { locale: Locale }) {
  const founder = {
    "@type": "Person",
    name: t(siteData.hero.founderName, locale),
    jobTitle: t(siteData.hero.founderRole, locale),
    url: siteUrl,
    sameAs: [siteData.contact.github, siteData.contact.linkedin, siteData.contact.telegram],
  };
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${siteUrl}/#organization`,
        name: siteData.brand.name,
        url: siteUrl,
        logo: `${siteUrl}${siteData.brand.logo}`,
        description: t(siteData.brand.positioning, locale),
        founder,
        email: siteData.contact.email,
        sameAs: [siteData.contact.github, siteData.contact.linkedin, siteData.contact.telegram],
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: siteData.brand.name,
        inLanguage: locale,
        publisher: { "@id": `${siteUrl}/#organization` },
      },
    ],
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(graph).replace(/</g, "\\u003c") }}
    />
  );
}
