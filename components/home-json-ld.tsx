import { siteConfig } from "@/lib/seo"

const homeWebPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": `${siteConfig.url}/#webpage`,
  url: siteConfig.url,
  name: siteConfig.title,
  description: siteConfig.description,
  isPartOf: {
    "@id": `${siteConfig.url}/#website`,
  },
  about: {
    "@id": `${siteConfig.url}/#organization`,
  },
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: `${siteConfig.url}/opengraph-image`,
  },
  inLanguage: "en-GB",
}

/** Homepage-only WebPage node. Kept out of the root layout so inner pages do not claim to be the homepage. */
export function HomeJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(homeWebPageJsonLd).replace(/</g, "\\u003c"),
      }}
    />
  )
}
