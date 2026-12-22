import Link from "next/link"
import { insightTopics } from "@/lib/insight-topics"
import { siteConfig } from "@/lib/seo"

export function SiteFooter() {
  const { address, experts } = siteConfig

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div>
          <p className="brand">SmartCore</p>
          <p className="footer-about">AI workflow automation for UK and US operations teams. Fractional AI leadership when you need an owner for AI.</p>
        </div>
        <nav aria-label="Services">
          <h2>Services</h2>
          <Link href="/ai-workflow-automation">AI workflow automation</Link>
          <Link href="/#ai-leadership">Fractional AI leadership</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
        <nav aria-label="Guides">
          <h2>Guides</h2>
          {insightTopics.map((topic) => (
            <Link key={topic.slug} href={`/insights/${topic.slug}`}>
              {topic.groupTitle}
            </Link>
          ))}
        </nav>
        <nav aria-label="Company">
          <h2>Company</h2>
          <Link href="/about/alex-tryvailo">{experts.alexTryvailo.name}</Link>
          <Link href="/insights">All insights</Link>
          <Link href="/privacy">Privacy notice</Link>
        </nav>
      </div>
      <p className="footer-legal">
        {siteConfig.name}. {address.streetAddress}, {address.addressLocality}, {address.addressRegion} {address.postalCode}.
      </p>
    </footer>
  )
}
