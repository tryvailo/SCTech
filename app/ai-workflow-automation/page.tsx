import type { Metadata } from "next"
import Link from "next/link"
import { ArrowLeft, ArrowRight } from "lucide-react"
import { InlineText } from "@/components/inline-text"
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

const sectionClass = "border-b border-foreground/10 px-5 py-14 md:px-8 md:py-20"
const containerClass = "mx-auto max-w-6xl"
const headingClass = "max-w-3xl text-3xl font-light leading-tight tracking-normal md:text-5xl"
const primaryButtonClass =
  "inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-transform hover:scale-[1.02]"

export default function AiWorkflowAutomationPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />

      <header className="sticky top-0 z-40 border-b border-foreground/10 bg-background/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-4 md:px-8">
          <Link href="/" className="inline-flex items-center gap-2 text-sm text-foreground/75 hover:text-foreground">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            SmartCore
          </Link>
          <div className="flex items-center gap-5">
            <Link href="/insights" className="hidden text-sm text-foreground/75 hover:text-foreground sm:block">
              Insights
            </Link>
            <Link
              href="/#contact"
              className="whitespace-nowrap rounded-full bg-foreground px-3 py-2 text-xs font-medium text-background transition-transform hover:scale-[1.02] sm:px-4 sm:text-sm"
            >
              Discuss a Workflow
            </Link>
          </div>
        </div>
      </header>

      <Hero />
      <ReadinessSection />
      <AreasSection />
      <ProcessSection />
      <RequirementsSection />
      <FaqSection />
      <ClosingSection />
    </main>
  )
}

function Hero() {
  return (
    <section className="border-b border-foreground/10 px-5 py-16 md:px-8 md:py-28">
      <div className={containerClass}>
        <h1 className="max-w-4xl text-4xl font-light leading-[1.08] tracking-tight md:text-7xl">
          AI workflow automation services for operations teams
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-foreground/75 md:text-xl md:leading-9">
          We find the work worth automating, build it into your systems and run it with human review. One workflow first,
          measured, then the next.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
          <Link href="/#contact" className={primaryButtonClass}>
            Discuss a Workflow
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="#process"
            className="text-center text-sm text-foreground/75 underline underline-offset-4 hover:text-foreground"
          >
            See how a project runs
          </Link>
        </div>
        <p className="mt-10 text-sm text-foreground/60">
          UK and US teams, fully remote. Built with n8n, LLMs, Slack, Zendesk and your own systems.
        </p>
      </div>
    </section>
  )
}

function ReadinessSection() {
  return (
    <section className={sectionClass}>
      <div className={`${containerClass} grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16`}>
        <h2 className={headingClass}>Signs a workflow is ready to automate</h2>
        <div>
          <ul className="border-t border-foreground/10">
            {readinessSigns.map((sign) => (
              <li key={sign} className="border-b border-foreground/10 py-4 text-base leading-7 text-foreground/78">
                {sign}
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm leading-6 text-foreground/65">
            <InlineText text="Not sure? Score it with the [automation checklist](/insights/how-to-know-if-a-workflow-is-worth-automating)." />
          </p>
        </div>
      </div>
    </section>
  )
}

function AreasSection() {
  return (
    <section id="areas" className={`${sectionClass} scroll-mt-16`}>
      <div className={containerClass}>
        <h2 className={headingClass}>What we automate</h2>
        <div className="mt-10 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {serviceAreas.map((area) => (
            <article key={area.title} className="border-t border-foreground/20 pt-5">
              <h3 className="text-xl font-light md:text-2xl">{area.title}</h3>
              <p className="mt-3 text-base leading-7 text-foreground/75">{area.work}</p>
              <p className="mt-3 text-sm leading-6 text-foreground/60">
                <span className="text-foreground/80">We measure:</span> {area.measure}
              </p>
              <Link
                href={area.href}
                className="mt-4 inline-flex items-center gap-2 text-sm text-foreground/80 underline-offset-4 hover:text-foreground hover:underline"
              >
                {area.linkLabel}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function ProcessSection() {
  return (
    <section id="process" className={`${sectionClass} scroll-mt-16`}>
      <div className={containerClass}>
        <h2 className={headingClass}>How a project runs</h2>
        <ol className="mt-10 grid gap-8 lg:grid-cols-3 lg:gap-10">
          {projectStages.map((stage) => (
            <li key={stage.title} className="border-t border-foreground/20 pt-5">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-xl font-light md:text-2xl">{stage.title}</h3>
                <span className="whitespace-nowrap text-sm text-foreground/60">{stage.timing}</span>
              </div>
              <p className="mt-3 text-base leading-7 text-foreground/78">{stage.outcome}</p>
              <ul className="mt-4 space-y-2">
                {stage.bullets.map((bullet) => (
                  <li key={bullet} className="flex gap-3 text-sm leading-6 text-foreground/65">
                    <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-[#e19136]" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

interface DetailListProps {
  title: string
  items: readonly { title: string; detail: string }[]
}

function DetailList({ title, items }: DetailListProps) {
  return (
    <div>
      <h2 className="text-2xl font-light leading-tight md:text-4xl">{title}</h2>
      <dl className="mt-6 border-t border-foreground/10">
        {items.map((item) => (
          <div key={item.title} className="border-b border-foreground/10 py-4">
            <dt className="text-base text-foreground">{item.title}</dt>
            <dd className="mt-1 text-sm leading-6 text-foreground/68">{item.detail}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

function RequirementsSection() {
  return (
    <section className={sectionClass}>
      <div className={`${containerClass} grid gap-12 lg:grid-cols-2 lg:gap-16`}>
        <DetailList title="What we need from you" items={clientInputs} />
        <DetailList title="How we keep it safe" items={safeguards} />
      </div>
    </section>
  )
}

function FaqSection() {
  return (
    <section className={sectionClass}>
      <div className={`${containerClass} grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16`}>
        <h2 className={headingClass}>Common questions</h2>
        <div className="border-t border-foreground/10">
          {serviceFaq.map((item) => (
            <div key={item.question} className="border-b border-foreground/10 py-5">
              <h3 className="text-lg">{item.question}</h3>
              <p className="mt-2 text-sm leading-6 text-foreground/70 md:text-base md:leading-7">
                <InlineText text={item.answer} />
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ClosingSection() {
  return (
    <section className="px-5 py-16 md:px-8 md:py-24">
      <div className={containerClass}>
        <h2 className={headingClass}>Tell us which workflow slows you down</h2>
        <p className="mt-5 max-w-2xl text-base leading-7 text-foreground/75 md:text-lg md:leading-8">
          In a 30-minute call we will tell you whether it is worth automating and what a pilot would look like.
        </p>
        <Link href="/#contact" className={`${primaryButtonClass} mt-8`}>
          Discuss a Workflow
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <p className="mt-10 text-sm leading-6 text-foreground/65">
          <InlineText text="Need someone to own AI across the business? See [fractional AI leadership](/#ai-leadership)." />
        </p>
      </div>
    </section>
  )
}
