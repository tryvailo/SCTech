import type { Metadata } from "next"
import Link from "next/link"
import { JsonLd } from "@/components/site/json-ld"
import { PaperSheet } from "@/components/site/paper-sheet"
import { siteConfig } from "@/lib/seo"
import { getSheetColour } from "@/lib/topic-colours"

const alex = siteConfig.experts.alexTryvailo

export const metadata: Metadata = {
  title: "Aleksandr Tryvailo, PhD",
  description:
    "Aleksandr Tryvailo, PhD writes and reviews SmartCore guidance on AI transformation, AI enablement, adoption, governance, workflow automation and LLM evaluation.",
  alternates: {
    canonical: "/about/alex-tryvailo",
  },
  openGraph: {
    type: "profile",
    url: "/about/alex-tryvailo",
    title: "Aleksandr Tryvailo, PhD | SmartCore Technologies",
    description:
      "Author and AI Enablement Lead at SmartCore Technologies, covering adoption, governance, workflow automation, and LLM evaluation.",
    siteName: siteConfig.name,
    locale: "en_GB",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aleksandr Tryvailo, PhD | SmartCore Technologies",
    description:
      "Author and AI Enablement Lead at SmartCore Technologies, covering adoption, governance, workflow automation, and LLM evaluation.",
    images: ["/twitter-image"],
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${alex.url}#profile`,
  url: alex.url,
  name: alex.name,
  description:
    alex.bio,
  about: {
    "@type": "Person",
    "@id": `${alex.url}#person`,
    name: alex.name,
    jobTitle: alex.role,
    affiliation: {
      "@id": `${siteConfig.url}/#organization`,
    },
    knowsAbout: alex.expertise,
    sameAs: alex.sameAs,
    url: alex.url,
  },
  mainEntity: {
    "@id": `${alex.url}#person`,
  },
  isPartOf: {
    "@id": `${siteConfig.url}/#website`,
  },
  inLanguage: "en-GB",
}

export default function AlexTryvailoPage() {
  return (
    <main className="paper-page">
      <JsonLd data={jsonLd} />
      <PaperSheet colour={getSheetColour("ai-enablement")}>
        <header className="sheet-head">
          <h1>{alex.name}</h1>
          <p className="byline">
            {alex.role}, {siteConfig.shortName}
          </p>
          <p className="lead">{alex.bio}</p>
          <p className="author-links">
            <a className="link" href={alex.linkedin} target="_blank" rel="me noreferrer">
              LinkedIn profile
            </a>
            <Link className="link" href="/insights">
              Read the guides
            </Link>
          </p>
        </header>
      </PaperSheet>
    </main>
  )
}
