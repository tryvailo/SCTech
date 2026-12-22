import Link from "next/link"
import { Conveyor } from "@/components/desk/conveyor"
import { DeskCanvas } from "@/components/desk/desk-canvas"
import { JobCard, type JobStage } from "@/components/desk/job-card"
import { ReviewDesk } from "@/components/desk/review-desk"
import { ServiceTrays, type Tray } from "@/components/desk/service-trays"
import { HomeJsonLd } from "@/components/home-json-ld"
import { ContactForm } from "@/components/site/contact-form"
import { automationAreas } from "@/lib/automation-areas"
import { topicColours } from "@/lib/topic-colours"

const trays: readonly Tray[] = automationAreas.map((area) => ({
  title: area.title,
  text: area.description,
  note: area.metric,
  colour: topicColours[area.topic],
  href: `/insights/${area.topic}`,
  linkLabel: "Read the guides",
}))

const stages: readonly JobStage[] = [
  { title: "Workflow audit", timing: "1 to 2 weeks", text: "We pick the process, map the systems, and agree the metric and expected return." },
  { title: "Pilot", timing: "3 to 6 weeks", text: "We build it ourselves on real data, with human review." },
  { title: "Run and improve", timing: "Ongoing", text: "Monthly support and improvements, or a full handover to your team." },
]

const measures = ["Hours saved", "Response time", "Error rate", "Cost per case"]

const reads = [
  { slug: "how-to-know-if-a-workflow-is-worth-automating", label: "How to know if a workflow is worth automating" },
  { slug: "ai-readiness-assessment", label: "AI readiness checklist" },
  { slug: "human-in-the-loop-ai", label: "Human in the loop AI: where people should check" },
  { slug: "ai-in-ecommerce", label: "AI in e-commerce: where it pays off in operations" },
]

export default function HomePage() {
  return (
    <main className="home">
      <HomeJsonLd />
      <DeskCanvas />

      <section id="home" className="hero">
        <div className="hero-stage" data-stage="loose" />
        <div className="hero-copy" data-avoid>
          <h1>Turn repetitive operations into reliable AI workflows.</h1>
          <p className="lead">
            We find the workflows worth automating, build them into your systems and run them with human review, so your
            team spends less time on manual work.
          </p>
          <div className="actions">
            <Link className="btn" href="/#contact">
              Discuss a workflow
            </Link>
            <Link className="link" href="/#automation">
              See what we automate
            </Link>
          </div>
        </div>
      </section>

      <section id="automation" className="air automate">
        <div className="head">
          <h2>What we automate</h2>
          <p>
            We start with one workflow that has clear volume, delay or rework. Sectors we know: e-commerce and
            marketplaces, B2B SaaS, retail tech, logistics, insurance and professional services.{" "}
            <Link href="/ai-workflow-automation">About the service</Link>
          </p>
        </div>
        <ServiceTrays trays={trays} />
      </section>

      <section id="how-it-works" className="air">
        <div className="head">
          <h2>How a project runs</h2>
          <p>One workflow first. Measured, then scaled.</p>
        </div>
        <Conveyor />
        <JobCard stages={stages} measures={measures} />
      </section>

      <section id="review" className="air split">
        <div>
          <h2>You are the human in the loop</h2>
          <p className="lead">AI prepared three results. Compare each one with its source, then decide where it goes.</p>
          <div className="fan-stage" data-stage="fan">
            <span className="pile-label pile-approved">Approved</span>
            <span className="pile-label pile-returned">Sent back</span>
          </div>
        </div>
        <ReviewDesk />
      </section>

      <section id="ai-leadership" className="air">
        <div className="head">
          <h2>Need someone to own AI?</h2>
          <p>We step in as your fractional or interim AI lead and get the first use cases into production.</p>
        </div>
        <div
          className="days"
          data-stage="days"
          role="img"
          aria-label="Ninety sheets, one for each of the first 90 days, coloured by stage."
        />
        <ol className="key">
          <li style={{ "--slip": "#fbfbf8" } as React.CSSProperties}>
            <h3>Diagnose</h3>
            <p>Weeks 1 to 4</p>
          </li>
          <li style={{ "--slip": "#f7dc62" } as React.CSSProperties}>
            <h3>First pilot live</h3>
            <p>By day 60</p>
          </li>
          <li style={{ "--slip": "#93c5ea" } as React.CSSProperties}>
            <h3>Measured result and roadmap</h3>
            <p>By day 90</p>
          </li>
        </ol>
        <div className="formats">
          <div>
            <h3>Fractional AI lead</h3>
            <p>1 to 3 days a week. Owns AI priorities, roadmap, vendors, governance and ICO and EU AI Act readiness.</p>
          </div>
          <div>
            <h3>Interim head of AI</h3>
            <p>3 to 12 months. Full-time cover while you hire or launch a programme, then a clean handover.</p>
          </div>
          <div>
            <h3>AI Opportunity Sprint</h3>
            <p>2 to 4 weeks. A smaller first step if you are not ready for a lead yet.</p>
          </div>
        </div>
        <p className="after">
          <Link className="link" href="/insights/fractional-ai-officer-vs-interim-head-of-ai">
            Fractional, interim or full-time hire? Compare the options
          </Link>
        </p>
      </section>

      <section id="contact" className="air split contact">
        <div>
          <h2>Tell us what you need</h2>
          <p className="lead">We reply within one working day. Remote by design, with UK and US teams.</p>
          <div className="done-stage" data-stage="done" />
        </div>
        <ContactForm />
      </section>

      <section className="reads">
        <h2>Read before you decide</h2>
        <ul>
          {reads.map((read) => (
            <li key={read.slug}>
              <Link href={`/insights/${read.slug}`}>{read.label}</Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}
