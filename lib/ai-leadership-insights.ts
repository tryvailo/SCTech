import type { Insight, InsightReviewer } from "@/lib/insights"

const sources = {
  ibmCaio: {
    title: "IBM: What is a chief AI officer (CAIO)?",
    url: "https://www.ibm.com/think/topics/chief-ai-officer",
  },
  ombM2521: {
    title: "US OMB Memorandum M-25-21: Accelerating Federal Use of AI through Innovation, Governance, and Public Trust",
    url: "https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf",
  },
  ukAiPlaybook: {
    title: "UK Government: AI Playbook for the UK Government",
    url: "https://www.gov.uk/government/publications/ai-playbook-for-the-uk-government",
  },
  icoAi: {
    title: "ICO: Artificial intelligence and data protection guidance",
    url: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/",
  },
}

const reviewer: InsightReviewer = {
  name: "SmartCore Technologies editorial review",
  affiliation: "SmartCore Technologies",
}

export const aiLeadershipInsights: Insight[] = [
  {
    slug: "fractional-chief-ai-officer",
    title: "Fractional Chief AI Officer: What the Role Does in the First Six Months",
    seoTitle: "Fractional Chief AI Officer: The First 6 Months",
    description:
      "What a fractional Chief AI Officer does, step by step: mandate, diagnosis, portfolio decisions, pilots measured with finance, and handover to an internal successor.",
    seoDescription:
      "What a fractional Chief AI Officer does in the first six months: mandate, diagnosis, portfolio, quick wins, pilots signed off by finance, and a clean handover.",
    category: "Operating Model",
    readingTime: "13 min read",
    publishedAt: "2026-11-28",
    updatedAt: "2026-11-28",
    targetQuery: "fractional chief AI officer",
    searchIntent: "Commercial Investigation",
    keywords: [
      "fractional chief AI officer",
      "chief AI officer",
      "fractional CAIO",
      "chief AI officer responsibilities",
      "what does a chief AI officer do",
      "chief AI officer role",
      "AI committee",
      "AI mandate",
    ],
    summary:
      "A fractional Chief AI Officer is a senior AI lead who works part time, usually one to three days a week, and owns the company's AI direction, portfolio, governance and results. In the first six months the role should produce a signed mandate, an honest diagnosis, a decision on every AI opportunity, measured quick wins and pilots whose effect finance has confirmed. The goal is a company that can run AI without the fractional lead.",
    answerBox: {
      heading: "What a fractional Chief AI Officer delivers in six months",
      paragraphs: [
        "The work runs as 13 steps in five phases, with four tracks alongside. Each step ends with an exit criterion, so the sponsor can see progress week by week.",
      ],
      bullets: [
        "Before the start: a named sponsor, two or three business goals and a signed AI mandate with decision rights.",
        "Weeks 1 to 5: interviews, leadership and function workshops, and a diagnostic report leadership agrees with.",
        "Weeks 6 to 9: an approved portfolio with an owner, baseline and success threshold for every initiative.",
        "Weeks 6 to 8: three to five quick wins live, each measured before and after.",
        "Weeks 9 to 26: pilots taken to a clear decision, effects signed off by finance, winners moved into operation.",
      ],
    },
    reviewer,
    editorialNote:
      "Written by SmartCore Technologies from the fractional Chief AI Officer method SmartCore uses in AI leadership engagements: 13 steps, four parallel tracks and a scope sized to the company. No client data is used.",
    takeaways: [
      "A Chief AI Officer owns AI outcomes across the business. A part-time version works when the mandate and decision rights are written down before day one.",
      "Quick wins by week six to eight buy the trust and time that serious pilots need.",
      "Every pilot needs an owner, a baseline and a threshold agreed in advance, and finance should confirm the effect.",
      "Success is a handover: an internal successor runs the rhythm, the registers and the portfolio.",
    ],
    sections: [
      {
        heading: "What a Chief AI Officer does",
        paragraphs: [
          "IBM describes the chief AI officer as an executive role focused on overseeing the strategy, development and implementation of AI across an organisation. In practice the job is to tie AI to a few business goals, decide where to invest, keep risk visible and make sure pilots turn into working change with measured value.",
          "The role is now formal in the public sector. The US Office of Management and Budget's memorandum M-25-21 requires every federal agency to retain or designate a Chief AI Officer to promote AI innovation, adoption and governance. The UK Government's AI Playbook similarly asks departments to set clear ownership and governance for AI. Private companies have no such rule, but the same gap appears: AI matters, several teams experiment on their own, and nobody owns the result.",
          "A fractional Chief AI Officer fills that gap part time. It fits companies that need senior ownership of AI but not yet a full-time executive and team. For a full-time stopgap during a hire or restructure, an [interim head of AI](/insights/fractional-ai-officer-vs-interim-head-of-ai) is the better comparison.",
        ],
      },
      {
        heading: "Signs your company needs a Chief AI Officer",
        paragraphs: [
          "The need usually shows up as a pattern rather than a single problem.",
        ],
        bullets: [
          "AI is on the board agenda, but no executive owns it.",
          "Several teams run their own tools and pilots, and nobody can list them all.",
          "Leaders cannot say which AI investments are paying back and which are not.",
          "Data protection, IP or security concerns stop projects late instead of shaping them early, even though ICO guidance expects data protection to be designed in from the start.",
          "Pilots end with a demo rather than a decision.",
        ],
      },
      {
        heading: "The 13-step fractional CAIO engagement",
        paragraphs: [
          "The engagement runs in five phases. Each phase ends with a result the next one needs, and each step has an exit criterion so nobody moves on while the basics are still missing.",
        ],
        table: {
          columns: ["Phase", "When", "Steps", "Result"],
          rows: [
            ["A. Before you start", "1 to 3 weeks before", "1. Discovery call, 2. Proposal and mandate", "A sponsor, two or three business goals, a signed mandate with decision rights and red lines"],
            ["B. Onboard and diagnose", "Weeks 1 to 5", "3. Onboarding, 4. Interviews, 5. Leadership workshop, 6. Function workshops, 7. Synthesis and report", "A diagnostic report, goals with metrics and owners, a long list of opportunities with numbers"],
            ["C. Decide", "Weeks 6 to 9", "8. Prioritisation, 9. Mobilise", "An approved portfolio, a two-quarter roadmap, pilot charters, an AI policy and a team with time"],
            ["D. Deliver", "Weeks 9 to 26", "10. Pilots and measurement, 11. Scale and operate", "A decision on every pilot, effects signed off by finance, solutions in operation with an owner and a runbook"],
            ["E. Run and hand over", "Week 1 to month 6 to 18", "12. Quarterly cycle, 13. Handover", "An operating rhythm, an internal successor, a company that runs AI without the fractional lead"],
          ],
        },
      },
      {
        heading: "Four tracks that run alongside the steps",
        paragraphs: [
          "The steps alone are too slow to build trust. Four tracks start in the first weeks and run in parallel, each with target weeks so the sponsor can see what is late.",
        ],
        table: {
          columns: ["Track", "Weeks", "What it delivers"],
          rows: [
            ["Governance and rhythm", "1 to 26", "A weekly sponsor meeting, an AI committee with finance, IT, security or legal and function heads, a use-case register with risk classes, an AI use policy by week four, an incident procedure and a monthly board report"],
            ["Quick wins", "2 to 8", "Three to five working improvements chosen from the first interviews, each with a before-and-after measurement and an owner, then a keep, expand or drop decision"],
            ["Platform and data", "2 to 8", "An inventory of AI tools already in use, one approved AI tool rolled out by week four to six, a data check for every initiative and AI spend tracked"],
            ["Enablement and change", "2 to 20", "Champions in every key function, role-based training waves, weekly office hours, honest answers to staff concerns and an agreement with HR on where freed time goes"],
          ],
        },
      },
      {
        heading: "What the company has after six months",
        paragraphs: [
          "A good fractional engagement leaves assets the company keeps. By month six the company should hold the following, whether or not the fractional lead stays on.",
        ],
        bullets: [
          "AI goals in business terms: two or three goals with metrics, baselines and owners, plus agreed red lines.",
          "An honest diagnosis: readiness, current AI use and pain points backed by numbers and quotes.",
          "A portfolio and roadmap: a recorded decision on every opportunity and a plan for the next two quarters.",
          "Quick wins and pilots: first results by week six to eight and pilot effects confirmed by finance.",
          "Solutions in operation, each with an operations owner, monitoring, a runbook and a budget.",
          "Governance: an AI committee, a use policy, use-case and risk registers and an incident procedure.",
          "People: role-based training, a champions network and a plan for changes to roles.",
        ],
      },
      {
        heading: "How the scope scales with company size",
        paragraphs: [
          "The same method works for a 60-person company and a 1,500-person one. What changes is the volume of discovery and delivery, and the time commitment.",
        ],
        table: {
          columns: ["", "Up to 100 people", "100 to 500 people", "500 to 2,000 people"],
          rows: [
            ["Interviews", "8 to 10", "15 to 20", "25 to 30"],
            ["Functions with a workshop", "2 to 3", "4 to 5", "6 to 8"],
            ["Quick wins by week 8", "2 to 3", "3 to 5", "4 to 6"],
            ["First-wave pilots", "1 to 2", "3 to 4", "4 to 6"],
            ["Typical commitment", "1 day a week or 2 to 3 days a month", "1 to 2 days a week", "2 to 3 days a week, with a client-side coordinator"],
          ],
        },
      },
      {
        heading: "Decision rights: what the CAIO owns and what stays with you",
        paragraphs: [
          "A fractional lead without decision rights becomes an adviser with no influence. Agree the split in the mandate before the start.",
        ],
        table: {
          columns: ["Who", "Owns"],
          rows: [
            ["Fractional CAIO", "AI direction, the scoring method, the portfolio and decision log, governance cadence, value measurement, vendor shortlists"],
            ["CEO and board", "Ambition, budget and the boundaries the company will not cross"],
            ["CIO or CTO", "Architecture, security and data platforms"],
            ["Function heads", "Business outcomes, process changes and adoption in their teams"],
            ["Delivery partners", "Building and running solutions within the mandate, for example [workflow automation](/ai-workflow-automation)"],
          ],
        },
      },
      {
        heading: "Common traps in a fractional CAIO engagement",
        paragraphs: [
          "Most failures are visible early. These are the ones to watch for.",
        ],
        bullets: [
          "Selling solutions on the first call instead of listening to the business goals.",
          "Starting without decision rights, so the role turns into advice nobody has to follow.",
          "An AI committee that meets 'when there is enough to discuss' and never takes a decision.",
          "Quick wins without a before-and-after measurement, so a month later nobody remembers what changed.",
          "Choosing the company AI tool from a vendor demo instead of the data that will go into it.",
          "Pilots with no threshold agreed in advance, so every result can be called a success.",
        ],
      },
      {
        heading: "How to start",
        paragraphs: [
          "If you are not sure the role is needed, start smaller. A fixed-scope [AI Opportunity Sprint](/#ai-leadership) of two to four weeks covers the discovery and diagnosis phases: where AI will pay off, ranked use cases, a 90-day plan and the risks to manage. It also tests whether the working relationship fits before a longer mandate.",
          "If the role is clearly needed, the first two steps are a discovery call and a written mandate. The [AI transformation roadmap](/insights/ai-transformation-roadmap) shows how the first 12 months usually unfold, and [AI use case prioritization](/insights/ai-use-case-prioritization) covers how the portfolio decisions are made.",
        ],
      },
    ],
    faq: [
      {
        question: "What does a Chief AI Officer do?",
        answer:
          "A Chief AI Officer ties AI to a few business goals, decides where to invest, sets governance and risk controls, coordinates functions, IT and partners, and makes sure pilots become working change with measured value.",
      },
      {
        question: "What is a fractional Chief AI Officer?",
        answer:
          "A senior AI lead who works part time, typically one to three days a week, with the same ownership of AI direction, portfolio, governance and results as a full-time CAIO, but without the cost and hiring time of a permanent executive.",
      },
      {
        question: "How is a fractional CAIO different from an AI consultant?",
        answer:
          "A consultant usually advises on or delivers a defined project. A fractional CAIO holds ongoing decision rights inside the leadership rhythm, chairs or runs the AI committee and is accountable for the portfolio over months.",
      },
      {
        question: "How long does a fractional CAIO engagement last?",
        answer:
          "Diagnosis and the first decisions take about nine weeks, pilots and scaling run to around week 26, and handover to an internal successor usually happens between month 6 and month 18.",
      },
      {
        question: "Does a fractional CAIO work remotely?",
        answer:
          "Yes. Interviews, workshops, committee meetings and reviews all run well remotely with a fixed weekly rhythm. SmartCore works fully remotely with UK and US companies.",
      },
    ],
    sources: [sources.ibmCaio, sources.ombM2521, sources.ukAiPlaybook, sources.icoAi],
    related: [
      "fractional-ai-officer-vs-interim-head-of-ai",
      "ai-transformation-roadmap",
      "ai-use-case-prioritization",
      "ai-governance-framework-for-adoption",
    ],
  },
]
