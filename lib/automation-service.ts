import type { InsightFaq } from "@/lib/insights"

export const automationServicePath = "/ai-workflow-automation"

export const automationServiceCopy = {
  title: "AI Workflow Automation Services for UK & US Teams",
  description:
    "We automate support, document, product data and reporting work for UK and US teams. A 1 to 2 week audit, then a pilot on your real data, with human review.",
  keywords: [
    "AI workflow automation services",
    "AI automation services",
    "workflow automation services",
    "AI automation agency UK",
    "business process automation services",
    "n8n automation services",
  ],
}

export const readinessSigns = [
  "The same task is done by hand dozens or hundreds of times a week.",
  "Work waits in an inbox, queue or spreadsheet before anyone touches it.",
  "People copy data between systems and fix the same mistakes.",
  "Quality checks cover only a sample, because there is no time for more.",
  "Reports take days to prepare and are out of date when they arrive.",
]

interface ServiceArea {
  title: string
  work: string
  measure: string
  href: string
  linkLabel: string
}

export const serviceAreas: readonly ServiceArea[] = [
  {
    title: "Customer support and feedback",
    work: "Sort and route tickets, draft replies for agents to approve, check quality on more conversations, and find the themes in reviews and surveys.",
    measure: "Handling time, first response time, share of conversations checked",
    href: "/insights/customer-support-automation",
    linkLabel: "Support automation guides",
  },
  {
    title: "Documents and back office",
    work: "Turn invoices, orders, quotes and supplier documents into checked records, with unusual cases sent to a person.",
    measure: "Processing time, retyping, error rate",
    href: "/insights/document-processing-automation",
    linkLabel: "Document automation guides",
  },
  {
    title: "Product data and catalogue",
    work: "Fill in missing attributes, check images, flag catalogue problems and prepare updates for your PIM or store.",
    measure: "Time to publish, data errors, share of products complete",
    href: "/insights/product-data-enrichment",
    linkLabel: "Product data guides",
  },
  {
    title: "Reporting and decision support",
    work: "Prepare operational summaries, track the market and competitors, and link every figure back to its source.",
    measure: "Preparation time, missed deadlines, corrections",
    href: "/insights/market-intelligence-automation",
    linkLabel: "Reporting guides",
  },
]

interface ProjectStage {
  title: string
  timing: string
  outcome: string
  bullets: readonly string[]
}

export const projectStages: readonly ProjectStage[] = [
  {
    title: "Workflow Audit",
    timing: "1–2 weeks",
    outcome: "You know what to automate first, and what it should return.",
    bullets: [
      "A map of the process, systems and data",
      "Today's numbers: volume, time, errors",
      "A clear yes or no, with the reasons",
    ],
  },
  {
    title: "Pilot",
    timing: "3–6 weeks",
    outcome: "A working automation on your real data, compared with today's numbers.",
    bullets: [
      "Built inside your systems",
      "A person reviews the results throughout",
      "A decision at the end: scale, adjust or stop",
    ],
  },
  {
    title: "Run and improve",
    timing: "Ongoing",
    outcome: "The automation keeps working as your business changes.",
    bullets: [
      "Monthly monitoring, fixes and improvements",
      "Or a full handover to your team",
      "Documentation and training included",
    ],
  },
]

export const clientInputs = [
  { title: "A process owner", detail: "Someone who can make decisions and give us a couple of hours a week." },
  { title: "Access", detail: "To the systems involved, or to a test copy." },
  { title: "Real examples", detail: "Including the messy ones that usually cause problems." },
  { title: "A definition of good", detail: "What a correct result looks like, and who decides." },
]

export const safeguards = [
  { title: "People check first", detail: "The automation works on its own only where the results have proved it can." },
  { title: "Your systems, your accounts", detail: "We build inside your tools, so your data stays where you control it." },
  { title: "Every step is recorded", detail: "You can trace a result back to its source and see who approved it." },
  { title: "Only the data it needs", detail: "We remove personal data the AI does not need and agree data terms before we start." },
]

export const serviceFaq: InsightFaq[] = [
  {
    question: "Which workflow should we start with?",
    answer:
      "One with steady volume, a visible delay or repeated mistakes, and a person who owns it. If you have several candidates, the audit compares them. You can also score them yourself with our [automation checklist](/insights/how-to-know-if-a-workflow-is-worth-automating).",
  },
  {
    question: "Do we need our own AI team?",
    answer:
      "No. We build and run the first workflow with you. Your team learns how it works during the pilot and can take it over later.",
  },
  {
    question: "Will it replace people?",
    answer:
      "It takes over the repetitive part of the work. People still review results, deal with unusual cases and make the decisions.",
  },
  {
    question: "Who owns what you build?",
    answer:
      "You do. The workflows run in your own accounts, and you receive the documentation to run and change them.",
  },
  {
    question: "Why not use Zapier or Make ourselves?",
    answer:
      "For simple rules, you should. We are useful when the work involves reading documents or messages, several systems, or mistakes that cost money. This [comparison of Zapier, Make and n8n](/insights/zapier-make-n8n-vs-custom-ai-automation) shows where each one fits.",
  },
  {
    question: "Do you build AI agents?",
    answer:
      "Yes, when the steps cannot be planned in advance. Most business processes work better as a fixed workflow with one or two AI steps. Our guide to [AI agents for business](/insights/ai-agents-for-business) has a short test.",
  },
  {
    question: "Do you work remotely?",
    answer: "Yes, fully remotely with UK and US teams, with a fixed weekly check-in.",
  },
]
