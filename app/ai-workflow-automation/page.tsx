import type { Metadata } from "next"
import Link from "next/link"
import { Conveyor } from "@/components/desk/conveyor"
import { DeskCanvas } from "@/components/desk/desk-canvas"
import { JobCard, type JobStage } from "@/components/desk/job-card"
import { ServiceTrays, type Tray } from "@/components/desk/service-trays"
import { InlineText } from "@/components/inline-text"
import { FaqList } from "@/components/site/faq-list"
import { JsonLd } from "@/components/site/json-ld"
import {
  automationServiceCopy,
  automationServicePath,
  clientInputs,
  projectStages,
  readinessSigns,
  safeguards,
  serviceAreas,
  serviceFaq,
} from "@/lib/automation-service"
import { stripInlineLinks } from "@/lib/insights"
import { siteConfig } from "@/lib/seo"
import { getTopicColour } from "@/lib/topic-colours"

const pageUrl = `${siteConfig.url}${automationServicePath}`
const socialTitle = `${automationServiceCopy.title} | SmartCore`

export const metadata: Metadata = {
  title: automationServiceCopy.title,
  description: automationServiceCopy.description,
  keywords: automationServiceCopy.keywords,
  alternates: { canonical: automationServicePath },
  openGraph: {
    type: "website",
    url: automationServicePath,
    title: socialTitle,
    description: automationServiceCopy.description,
    siteName: siteConfig.name,
    locale: "en_GB",
  },
  twitter: {
    card: "summary_large_image",
    title: socialTitle,
    description: automationServiceCopy.description,
  },
}

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${pageUrl}#webpage`,
      url: pageUrl,
      name: automationServiceCopy.title,
      description: automationServiceCopy.description,
      dateModified: siteConfig.automationServiceUpdatedAt,
      isPartOf: { "@id": `${siteConfig.url}/#website` },
      mainEntity: { "@id": `${pageUrl}#service` },
      inLanguage: "en-GB",
    },
    {
      "@type": "Service",
      "@id": `${pageUrl}#service`,
      name: "AI workflow automation",
      serviceType: "AI workflow automation services",
      description: automationServiceCopy.description,
      url: pageUrl,
      provider: { "@id": `${siteConfig.url}/#organization` },
      areaServed: [
        { "@type": "Country", name: "United Kingdom" },
        { "@type": "Country", name: "United States" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "How a project runs",
        itemListElement: projectStages.map((stage) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: stage.title, description: `${stage.timing}. ${stage.outcome}` },
        })),
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: serviceFaq.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: { "@type": "Answer", text: stripInlineLinks(item.answer) },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.url },
        { "@type": "ListItem", position: 2, name: "AI Workflow Automation", item: pageUrl },
      ],
    },
  ],
}

const trays: readonly Tray[] = serviceAreas.map((area) => ({
  title: area.title,
  text: area.work,
  note: `We measure: ${area.measure.charAt(0).toLowerCase()}${area.measure.slice(1)}`,
  colour: getTopicColour(area.href.split("/").pop()),
  href: area.href,
  linkLabel: area.linkLabel,
}))

const stages: readonly JobStage[] = projectStages.map((stage) => ({
  title: stage.title,
  timing: stage.timing.replace("–", " to "),
  text: stage.outcome,
  points: stage.bullets,
}))

export default function AiWorkflowAutomationPage() {
  return (
    <main className="service">
      <JsonLd data={jsonLd} />
      <DeskCanvas />

      <section className="page-head service-head">
        <h1>AI workflow automation services for operations teams</h1>
        <div>
          <p className="lead">
            We find the work worth automating, build it into your systems and run it with human review. One workflow first,
            measured, then the next.
          </p>
          <div className="actions">
            <Link className="btn" href="/#contact">
              Discuss a workflow
            </Link>
            <Link className="link" href="#process">
              See how a project runs
            </Link>
          </div>
        </div>
      </section>
      <section className="service-line">
        <Conveyor />
        <p>UK and US teams, fully remote. Built with n8n, LLMs, Slack, Zendesk and your own systems.</p>
      </section>

      <section className="signs">
        <h2>Signs a workflow is ready to automate</h2>
        <div>
          <ul className="ticks">
            {readinessSigns.map((sign) => (
              <li key={sign}>{sign}</li>
            ))}
          </ul>
          <p>
            <InlineText text="Not sure? Score it with the [automation checklist](/insights/how-to-know-if-a-workflow-is-worth-automating)." />
          </p>
        </div>
      </section>

      <section id="areas" className="air automate">
        <div className="head">
          <h2>What we automate</h2>
        </div>
        <ServiceTrays trays={trays} />
      </section>

      <section id="process" className="process">
        <h2>How a project runs</h2>
        <JobCard stages={stages} />
      </section>

      <section className="terms">
        <TermList title="What we need from you" items={clientInputs} />
        <TermList title="How we keep it safe" items={safeguards} />
      </section>

      <section className="faq">
        <h2>Common questions</h2>
        <FaqList items={serviceFaq} />
      </section>

      <section className="air split closing">
        <div>
          <h2>Tell us which workflow slows you down</h2>
          <p className="lead">
            In a 30-minute call we will tell you whether it is worth automating and what a pilot would look like.
          </p>
          <div className="actions">
            <Link className="btn" href="/#contact">
              Discuss a workflow
            </Link>
          </div>
          <p className="after">
            <InlineText text="Need someone to own AI across the business? See [fractional AI leadership](/#ai-leadership)." />
          </p>
        </div>
        <div className="done-stage" data-stage="done" />
      </section>
    </main>
  )
}

interface TermListProps {
  title: string
  items: readonly { title: string; detail: string }[]
}

function TermList({ title, items }: TermListProps) {
  return (
    <div>
      <h2>{title}</h2>
      <dl>
        {items.map((item) => (
          <div key={item.title}>
            <dt>{item.title}</dt>
            <dd>{item.detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}
