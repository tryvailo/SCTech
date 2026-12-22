import type { Metadata } from "next"
import Link from "next/link"
import { GuideList } from "@/components/insights/guide-list"
import { JsonLd } from "@/components/site/json-ld"
import { PaperSheet } from "@/components/site/paper-sheet"
import { getTopicInsights, insightTopics } from "@/lib/insight-topics"
import { siteConfig } from "@/lib/seo"
import { getTopicColour } from "@/lib/topic-colours"

const alex = siteConfig.experts.alexTryvailo

export const metadata: Metadata = {
  title: "Alex Tryvailo, PhD",
  description:
    "Alex Tryvailo, PhD writes and reviews SmartCore guidance on AI transformation, AI enablement, adoption, governance, workflow automation and LLM evaluation.",
  alternates: {
    canonical: "/about/alex-tryvailo",
  },
  openGraph: {
    type: "profile",
    url: "/about/alex-tryvailo",
    title: "Alex Tryvailo, PhD | SmartCore Technologies",
    description:
      "Author and AI Enablement Lead at SmartCore Technologies, covering adoption, governance, workflow automation, and LLM evaluation.",
    siteName: siteConfig.name,
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alex Tryvailo, PhD | SmartCore Technologies",
    description:
      "Author and AI Enablement Lead at SmartCore Technologies, covering adoption, governance, workflow automation, and LLM evaluation.",
    images: ["/twitter-image"],
  },
}

const editorialStandards = [
  "Articles describe methods SmartCore uses in AI enablement and workflow automation work. They do not name clients or publish confidential client data.",
  "External facts and statistics are linked to their original or primary source in the references of each article. Where a study has a small sample, the article says so.",
  "No vendor pays for placement. Tools such as n8n, Slack, Zendesk and LLM providers are named because they are used in practice, not as endorsements.",
  "Each article shows the date it was last reviewed. Articles are revisited when tools, regulation or practice change.",
]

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
      <PaperSheet colour={getTopicColour("ai-enablement")}>
        <header className="sheet-head">
          <h1>{alex.name}</h1>
          <p className="lead">{alex.bio}</p>
          <p className="after">
            <a className="link" href={alex.linkedin} target="_blank" rel="me noreferrer">
              LinkedIn profile
            </a>
          </p>
        </header>
        <div className="sheet-body">
          <div className="prose">
            <section>
              <h2>How these guides are written</h2>
              <ul className="ticks">
                {editorialStandards.map((standard) => (
                  <li key={standard}>{standard}</li>
                ))}
              </ul>
            </section>
            <section>
              <h2>SmartCore articles by Alex</h2>
              {insightTopics.map((topic) => (
                <div key={topic.slug} className="guide-group" style={{ "--slip": getTopicColour(topic.slug) } as React.CSSProperties}>
                  <h3>
                    <Link href={`/insights/${topic.slug}`}>{topic.title}</Link>
                  </h3>
                  <GuideList guides={getTopicInsights(topic)} />
                </div>
              ))}
            </section>
          </div>
          <aside className="sheet-side">
            <h2>Expertise</h2>
            <ul>
              {alex.expertise.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <h2>Affiliation</h2>
            <p>{siteConfig.shortName}</p>
          </aside>
        </div>
      </PaperSheet>
    </main>
  )
}
