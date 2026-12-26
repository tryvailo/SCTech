import type { Insight, InsightReviewer } from "@/lib/insights"

const sources = {
  mitCisrMaturityUpdate: {
    title: "MIT CISR: Grow Enterprise AI Maturity for Bottom-Line Impact (2025)",
    url: "https://cisr.mit.edu/publication/2025_0801_EnterpriseAIMaturityUpdate_WoernerSebastianWeillKaganer",
  },
  mitCisrMaturity: {
    title: "MIT CISR: Building Enterprise AI Maturity (Weill, Woerner and Sebastian, 2024)",
    url: "https://cisr.mit.edu/publication/2024_1201_EnterpriseAIMaturityModel_WeillWoernerSebastian",
  },
  seiMaturity: {
    title: "Carnegie Mellon SEI: AI Adoption Maturity Model overview",
    url: "https://www.sei.cmu.edu/documents/6413/AI-Maturity-Model-Overview.pdf",
  },
  fortuneMitNanda: {
    title: "Fortune: MIT report on generative AI pilots and P&L impact (August 2025)",
    url: "https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/",
  },
  nistRmf: {
    title: "NIST: AI Risk Management Framework",
    url: "https://www.nist.gov/itl/ai-risk-management-framework",
  },
  owaspLlm: {
    title: "OWASP: GenAI LLM Top 10 2026",
    url: "https://genai.owasp.org/resource/owasp-genai-llm-top-10-2026/",
  },
  nberSupport: {
    title: "Quarterly Journal of Economics: Generative AI at Work (2025)",
    url: "https://doi.org/10.1093/qje/qjae044",
  },
  mckinseyStateAi: {
    title: "McKinsey: The State of AI in 2026, Global Survey",
    url: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai",
  },
  tocInstitute: {
    title: "TOC Institute: Theory of Constraints overview",
    url: "https://www.tocinstitute.org/theory-of-constraints.html",
  },
}

const reviewer: InsightReviewer = {
  name: "SmartCore Technologies editorial review",
  affiliation: "SmartCore Technologies",
}

export const aiTransformationInsights: Insight[] = [
  {
    slug: "ai-transformation-roadmap",
    title: "AI Transformation Roadmap: A 12-Month Plan for Mid-Sized Companies",
    seoTitle: "AI Transformation Roadmap for Mid-Sized Firms",
    description:
      "A practical AI transformation roadmap for mid-sized companies: two delivery tracks, a 90-day start, a 12-month plan and the operating model that makes it stick.",
    seoDescription:
      "Plan an AI transformation in 12 months: two delivery tracks, a 90-day start with one measured workflow, the AI operating model, metrics and traps to avoid.",
    category: "Operating Model",
    publishedAt: "2026-11-28",
    updatedAt: "2026-12-17",
    targetQuery: "AI transformation roadmap",
    searchIntent: "Informational",
    keywords: [
      "AI transformation",
      "AI transformation roadmap",
      "AI transformation strategy",
      "AI roadmap",
      "AI implementation roadmap",
      "AI operating model",
      "AI transformation for mid-sized companies",
      "enterprise AI transformation",
      "AI transformation consulting",
    ],
    summary:
      "An AI transformation roadmap is a sequenced plan for changing how work gets done with AI. For a mid-sized company it works best as two tracks running side by side: a central track that automates the few workflows big enough to matter, and an enablement track that helps every team remove its own friction. The first 90 days should put one measured workflow into production. The next nine months turn that into an operating model the company owns.",
    answerBox: {
      heading: "A 12-month AI transformation roadmap in four steps",
      paragraphs: [
        "Start narrow, measure against a baseline, and only then scale. Each step ends with evidence a leadership team can use to decide what to fund next.",
      ],
      bullets: [
        "Days 1 to 30: baseline current work and AI use, score 15 to 25 use cases, publish usage guardrails.",
        "Days 31 to 60: put one high-frequency workflow live on real data, with human review.",
        "Days 61 to 90: measure the result, extend the champion group, agree a 12-month backlog.",
        "Months 4 to 12: scale by function, build shared components, then transfer ownership to named internal leads.",
      ],
    },
    reviewer,
    editorialNote:
      "Written by SmartCore Technologies from the operating model SmartCore uses for AI enablement and workflow automation engagements. No client data is used.",
    takeaways: [
      "AI transformation changes workflows, ownership and decisions. Licences and training are inputs.",
      "Run two tracks together: governed automation for the biggest constraints, and team enablement for everyday friction.",
      "The first 90 days should end with one workflow in production and a measured result.",
      "Measure workflows changed, cycle time, error rate and reuse, not seats licensed or hours trained.",
    ],
    sections: [
      {
        heading: "What AI transformation means for a mid-sized company",
        paragraphs: [
          "AI transformation is the process of redesigning how a company's work is done so that AI handles the repetitive reading, sorting, drafting and checking, while people keep the judgement, exceptions and decisions. It is narrower than digital transformation and more practical than an AI strategy: the unit of change is a workflow.",
          "Mid-sized companies face a specific version of the problem. There is rarely an AI department, the same leaders who would sponsor AI also run daily operations, and the core systems (a CRM, a helpdesk such as Zendesk, an ERP or PIM, shared drives and Slack) are already busy. The common failure is a string of pilots that look good in a demo and never reach production because nobody owns the workflow afterwards.",
          "MIT's Project NANDA, in its 2025 report The GenAI Divide, found that most of the organisations and deployments it reviewed had no measurable P&L impact from generative AI, and that back-office automation produced some of the clearest returns. The research sample was modest (interviews, a survey and a review of public deployments), so treat the headline figure as a warning rather than a benchmark. The practical lesson holds: a roadmap has to be built around workflows that change, owners who run them and results that are measured. The other guides in the [AI enablement and transformation hub](/insights/ai-enablement) cover each part in more depth.",
          "McKinsey's 2026 global survey points the same way. Nearly three-quarters of the companies getting the most from AI say they fundamentally redesigned workflows because of it, compared with a quarter of everyone else. Only 37 per cent of respondents report any effect on company-wide profit.",
        ],
      },
      {
        heading: "Why the roadmap needs two tracks",
        paragraphs: [
          "Eliyahu Goldratt's Theory of Constraints makes a point that applies to AI: improving anything other than the bottleneck does not speed up the whole system. The people who stand at a bottleneck every day are usually best placed to see it. If every AI request has to go through one central team, that team becomes the next bottleneck.",
          "So the roadmap runs two tracks at once. The central track takes on the handful of constraints big enough to justify a governed, engineered [workflow automation](/ai-workflow-automation): usually support triage, document intake, product data or recurring reporting. The enablement track teaches teams to remove the smaller friction in their own work, with approved tools and clear limits (see the [AI adoption framework](/insights/ai-adoption-framework)), and sends anything cross-system or high-risk back to the central track.",
        ],
        table: {
          columns: ["Track", "What it targets", "Who builds it", "How it is measured"],
          rows: [
            [
              "Central automation",
              "Cross-system workflows with volume and risk: support triage, document intake, product data, reporting",
              "A small automation team or partner, using tools such as n8n, LLMs and the company's own systems via API",
              "Cycle time, cost per case, error rate, review acceptance, incidents",
            ],
            [
              "Team enablement",
              "Everyday friction inside one role: drafting, summarising, simple queries, small automations",
              "Team members themselves, supported by champions and an AI lead",
              "Reuse of team-built workflows, time to self-serve, requests that no longer need a ticket",
            ],
          ],
        },
      },
      {
        heading: "The first 90 days of an AI transformation",
        paragraphs: [
          "The first quarter has one job: prove that the company can take a real workflow from idea to measured production use, safely. Everything else on the roadmap depends on that capability existing.",
        ],
        table: {
          columns: ["Phase", "Timing", "Work", "Evidence at the end"],
          rows: [
            [
              "Baseline and opportunities",
              "Weeks 1 to 2",
              "Interview teams, map how work flows today, find where AI is already used informally, score 15 to 25 candidate use cases by value, feasibility, risk and ownership",
              "A ranked opportunity map and clear pilot selection criteria",
            ],
            [
              "Guardrails and champions",
              "Weeks 2 to 4",
              "Publish practical rules for data, IP, approved tools and human review; tier use cases by risk; recruit the first champions",
              "Teams know what they may use AI for and who to ask",
            ],
            [
              "First workflow live",
              "By day 60",
              "Build or configure one high-frequency workflow on real data, with human review and logging",
              "A working workflow measured against the baseline",
            ],
            [
              "Measured result and roadmap",
              "By day 90",
              "Compare results with the baseline, decide whether to scale, change or stop, and agree the backlog",
              "A funded 12-month backlog with owners and stop conditions",
            ],
          ],
        },
      },
      {
        heading: "Months 4 to 12: scale by function, then transfer ownership",
        paragraphs: [
          "After the first workflow, the risk shifts from 'can we do this at all' to 'can we do this repeatedly without creating a mess'. The second half of the roadmap is about repeatability and ownership.",
        ],
        table: {
          columns: ["Period", "Focus", "Typical work"],
          rows: [
            [
              "Months 4 to 6",
              "Scale by function",
              "Second and third workflows, role-based playbooks, the enablement loop running in two or three teams",
            ],
            [
              "Months 7 to 9",
              "Standardise",
              "Shared components: one intake route for AI requests, evaluation sets, logging, reusable integrations, a monthly governance review",
            ],
            [
              "Months 10 to 12",
              "Institutionalise",
              "Hand ownership to named internal leads, put AI metrics into normal management reporting, agree the next annual backlog, decide whether a permanent AI lead is needed",
            ],
          ],
        },
      },
      {
        heading: "The AI operating model: who owns what",
        paragraphs: [
          "An AI operating model answers one question: who decides, who builds, who runs and who checks. It is the practical core of [AI enablement](/insights/what-is-ai-enablement). MIT CISR's enterprise AI maturity research also sets out the capabilities a company needs as it moves through each stage, which is a useful cross-check for this list. Mid-sized companies do not need a large structure, but every role below needs a named person, even if one person covers two roles.",
        ],
        table: {
          columns: ["Role", "Owns", "Common mistake"],
          rows: [
            ["Executive sponsor", "Business outcomes, funding and the final call on priorities", "Sponsoring AI in general instead of specific outcomes"],
            ["AI lead (fractional, interim or permanent)", "Roadmap, portfolio, vendor choices, governance cadence, delivery rhythm", "Being a coordinator with no authority over priorities"],
            ["Process owners", "Each workflow in production, its metrics and its exceptions", "Handing the workflow back to IT after launch"],
            ["Champions", "Use-case discovery, team support, the shared library of workflows", "Being enthusiasts with no time or mandate"],
            ["Technology and security", "Access, integrations, logging, vendor security", "Joining at the end and blocking launch"],
            ["Legal and privacy", "Data protection, IP, disclosure, high-risk decisions", "Writing policy that nobody can apply day to day"],
          ],
        },
      },
      {
        heading: "How to decide what goes on the roadmap",
        paragraphs: [
          "Rank candidate use cases by frequency and pain first, then by value, feasibility, risk and ownership, using a simple [AI use case prioritization](/insights/ai-use-case-prioritization) score. A use case without a named owner who will run it after launch should not be funded, however interesting it is.",
          "Before building, pressure-test the top two or three candidates with the [five questions](/insights/ai-use-case-prioritization) in the prioritisation guide. Most of the time the test reduces the AI autonomy the first idea assumed, which makes the workflow cheaper to run and easier to control.",
        ],
      },
      {
        heading: "How to measure AI transformation",
        paragraphs: [
          "Track a short set of metrics that show change in the work itself. Report them monthly next to the baseline taken in the first weeks.",
        ],
        bullets: [
          "Workflows in production with a named owner, and workflows stopped for good reasons.",
          "Cycle time, cost per case and error rate for each automated workflow.",
          "Review acceptance rate: how often people accept AI output without major edits.",
          "Reuse: how many team-built prompts and workflows are used by more than one person.",
          "Time from idea to evidence: how long it takes to test a new use case against a baseline.",
          "Incidents and near misses, with what changed as a result.",
        ],
      },
      {
        heading: "Ten traps that stall an AI transformation",
        paragraphs: [
          "Most stalled programmes fall into a small number of predictable traps. Name them early so the team can spot them in their own plans.",
        ],
        bullets: [
          "A company-wide chatbot with no owner and no success metric.",
          "Meeting summaries that never lead to a decision or an action.",
          "Support automation measured by fewer tickets rather than resolved customers.",
          "Scores and risk ratings that nobody can explain to the people who act on them.",
          "Building a general platform before one workflow works end to end.",
          "A business case based only on headcount reduction.",
          "Production or configuration changes made by AI with no human approval step.",
          "Autonomous outbound messaging triggered by a single weak signal.",
          "Counting training attendance as transformation.",
          "Pilots launched without a baseline, so nobody can say whether they worked.",
        ],
      },
    ],
    faq: [
      {
        question: "How long does an AI transformation take for a mid-sized company?",
        answer:
          "A realistic first cycle is 12 months: one measured workflow in production within 90 days, several workflows and team enablement by month six, and internal ownership with a standing backlog by month twelve. The work then continues as a normal operating rhythm.",
      },
      {
        question: "What is the difference between an AI strategy and an AI transformation roadmap?",
        answer:
          "An AI strategy says where AI should create value and what risks the company will not take. A roadmap turns that into a sequence of workflows, owners, timings and metrics. A strategy without a roadmap usually stops at slides.",
      },
      {
        question: "Do we need a Chief AI Officer to run an AI transformation?",
        answer:
          "Not always. Many mid-sized companies start with a [fractional Chief AI Officer](/insights/fractional-chief-ai-officer) or an interim AI lead who owns the roadmap for the first 6 to 12 months, then decide whether a permanent role is justified by the size of the portfolio.",
      },
      {
        question: "What should the first AI transformation project be?",
        answer:
          "A frequent, measurable workflow with a clear owner and low consequence if an output is wrong, such as [ticket triage](/insights/customer-service-automation-with-ai), [document intake](/insights/document-processing-data-extraction-automation) or [recurring reporting](/insights/reporting-coordination-automation). It should be possible to compare results with a baseline within weeks.",
      },
      {
        question: "Can our own team run the roadmap without outside help?",
        answer:
          "Yes, if someone has the time and authority to own it. Outside help, such as an [AI consultant](/insights/ai-automation-consultant-us-uk-operations-teams), is most useful at the start, to run the first audit and pilot quickly and leave behind the playbooks, guardrails and measurement the internal team will use.",
      },
    ],
    sources: [sources.mckinseyStateAi, sources.fortuneMitNanda, sources.mitCisrMaturity, sources.tocInstitute],
    related: [
      "ai-adoption-framework",
      "ai-use-case-prioritization",
      "what-is-ai-enablement",
      "fractional-ai-officer-vs-interim-head-of-ai",
    ],
  },
  {
    slug: "ai-adoption-framework",
    title: "AI Adoption Framework: A Five-Stage Maturity Model for Teams",
    seoTitle: "AI Adoption Framework and Maturity Model",
    description:
      "A five-stage AI adoption framework that shows how teams move from experimenting with AI to running workflows through it, and how to measure each step.",
    seoDescription:
      "Use a five-stage AI adoption framework and maturity model to move teams from experiments to redesigned workflows, with capability tiers, rituals and metrics.",
    category: "Guide",
    publishedAt: "2026-11-28",
    updatedAt: "2026-12-23",
    targetQuery: "AI adoption framework",
    searchIntent: "Informational",
    keywords: [
      "AI adoption framework",
      "AI adoption",
      "AI maturity model",
      "AI adoption strategy",
      "stages of AI adoption",
      "AI adoption roadmap",
      "AI champions",
      "AI literacy",
      "AI upskilling",
      "AI change management",
    ],
    summary:
      "An AI adoption framework describes how people and teams move from trying AI to running real work through it, and what the organisation has to provide at each step. The useful version measures what teams can now do and which workflows have changed. Training attendance and licence counts are inputs, not adoption.",
    answerBox: {
      heading: "The five stages of AI adoption",
      paragraphs: [
        "Most organisations have teams at different stages at the same time. Aim to move the workflows that matter and make each next step easy; not every team needs to reach stage five.",
      ],
      bullets: [
        "Stage 1, Experimenting: individuals try tools informally, often without approval.",
        "Stage 2, Using: approved tools, basic literacy and clear rules for safe use.",
        "Stage 3, Reusing: teams keep and improve shared prompts, templates and small automations.",
        "Stage 4, Redesigning: a workflow is rebuilt around AI, with review points and a baseline.",
        "Stage 5, Operating: AI-run workflows in production, with owners, monitoring and a pipeline of improvements.",
      ],
    },
    reviewer,
    editorialNote:
      "Written by SmartCore Technologies from the adoption method SmartCore uses in AI enablement work: capability tiers, a team enablement loop and outcome-based measurement.",
    takeaways: [
      "Adoption is a change in how work gets done, not the number of people trained.",
      "Different roles need different depth: not everyone needs to build workflows, but everyone needs safe-use basics.",
      "Embed with one team at a time and teach on its own tasks. Generic courses change little.",
      "Measure reuse and redesigned workflows, then hours, cycle time, quality and risk.",
    ],
    sections: [
      {
        heading: "What an AI adoption framework is for",
        paragraphs: [
          "An AI adoption framework gives leaders a shared picture of where teams are today, what the next step looks like and what support each step needs. Without one, adoption tends to split in two: a few power users get far ahead using unapproved tools, while most people try AI once, get a poor answer and stop.",
          "External maturity models point in the same direction. MIT CISR's Enterprise AI Maturity model, based on a 2022 survey of 721 companies, describes four stages from experimentation to enterprise-wide use; in that survey, financial performance improved at each stage. MIT CISR's 2025 update, based on a smaller survey, found that companies are moving up the stages. The largest financial gain came from the step between running pilots and building AI into the way people work, which is roughly the move from stage three to stage four in the model below. Carnegie Mellon's Software Engineering Institute has published an overview of a preliminary AI adoption maturity model with five levels across several capability dimensions. The framework below is narrower and more operational, and it assumes the basics from an [AI readiness assessment](/insights/ai-readiness-assessment) are in place: it describes adoption at the level of teams and workflows, which is where mid-sized companies can act.",
        ],
      },
      {
        heading: "The five stages of AI adoption",
        paragraphs: [
          "Use the stages to place each team, not the whole company. A finance team can be at stage four for invoice intake while marketing is still at stage one.",
        ],
        table: {
          columns: ["Stage", "What it looks like", "What the organisation provides", "Evidence to move on"],
          rows: [
            ["1. Experimenting", "Individuals try public tools on their own; results vary; some data risk", "A clear statement of what is allowed now, even before a full policy", "People know which tools are approved and what data must not be used"],
            ["2. Using", "Approved tools in daily use for drafting, summarising and research", "Safe-use training, approved tools, a place to ask questions", "Weekly active use and fewer unapproved tools"],
            ["3. Reusing", "Teams share prompts, templates and small automations and improve them", "A shared library, champions, a short weekly slot to show work", "Assets used by more than one person"],
            ["4. Redesigning", "A workflow is rebuilt around AI with review points and a baseline", "An AI lead, process owners, help with integrations and evaluation", "A measured change in cycle time, quality or cost"],
            ["5. Operating", "AI-run workflows in production with monitoring and an improvement backlog", "Logging, governance cadence, named owners, support model", "Stable metrics, handled exceptions, new use cases coming from teams"],
          ],
        },
      },
      {
        heading: "Capability tiers: not everyone needs the same training",
        paragraphs: [
          "One of the most common adoption mistakes is giving everyone the same course. Beginners are overwhelmed and advanced users learn nothing. Depth matters too: in a large field study of customer-support agents, a generative AI assistant helped less experienced workers most, which argues for investing in the foundational and self-serve tiers early. Four tiers cover most organisations.",
        ],
        table: {
          columns: ["Tier", "Who", "What they can do"],
          rows: [
            ["Foundational literacy", "Everyone who handles customer or company data", "Knows what AI can and cannot be trusted with, writes a clear request, knows when to verify rather than accept"],
            ["Self-serve user", "Support leads, analysts, operations and finance staff", "Drafts, summarises, compares documents and writes simple queries with approved tools, without raising a ticket"],
            ["Workflow builder", "Team leads and operations-minded specialists", "Connects two systems with a tool such as n8n and turns a repeated multi-step task into a reusable workflow"],
            ["Platform builder", "The central automation team or partner", "Builds governed, cross-system workflows with logging, evaluation and a named human owner for every action"],
          ],
        },
      },
      {
        heading: "The team enablement loop",
        paragraphs: [
          "Adoption moves fastest when the AI lead or a champion spends real time inside one team instead of running workshops for everyone. The loop is the delivery side of [AI enablement](/insights/what-is-ai-enablement). It has six steps and repeats, because once one bottleneck clears, the next one becomes visible.",
        ],
        bullets: [
          "Embed: spend time inside one team and its real work, not in a training room.",
          "Map the flow: trace the day-to-day work and find where time and attention are lost.",
          "Find the constraint: rank friction by frequency and pain, not by what is interesting to build.",
          "Teach at the friction point: hands-on help on the team's own tasks, with approved tools.",
          "Graduate: a team member owns a self-built prompt, query or workflow. Success means other people reuse it.",
          "Escalate the rest: cross-system, high-risk or governed work goes to the central automation track described in the [AI transformation roadmap](/insights/ai-transformation-roadmap).",
        ],
      },
      {
        heading: "Champions and rituals that keep adoption going",
        paragraphs: [
          "Give champions a mandate and protected time. Enthusiasm alone does not last. Their job is to find use cases, show working examples, keep the shared library tidy, surface blockers and report what failed as well as what worked.",
          "A short weekly slot inside each team does more than a quarterly event. A useful 30-minute format: one new capability worth knowing, one person showing a task they did with AI that week, one real problem the group tries to solve together, and one thing everyone tries before next week.",
          "Keep a simple before-and-after log for redesigned tasks: how the task worked before, how it works now, and what human judgement still matters. Over a year this becomes a practical record of how work has changed, which is far more useful than a course catalogue.",
        ],
      },
      {
        heading: "How to measure AI adoption",
        paragraphs: [
          "Measure in layers, from exposure to business value. Early layers are easy to count and easy to game; later layers are harder to count and much more meaningful.",
        ],
        table: {
          columns: ["Layer", "Example metric"],
          rows: [
            ["Exposure", "Share of staff who completed safe-use basics"],
            ["Adoption", "Weekly active users of approved tools"],
            ["Capability", "People solving real work problems with AI without help"],
            ["Assets", "Reusable prompts and workflows kept, improved and used by others"],
            ["Workflow change", "Processes redesigned and measured against a baseline"],
            ["Business value", "Hours released, cycle time, error rate, cost per case, risk reduced"],
          ],
        },
      },
      {
        heading: "A 30-day adoption experiment",
        paragraphs: [
          "A simple way to move teams from stage two to stage three is a 30-day experiment with explicit permission to try. Each participant picks one recurring task (the [workflow checklist](/insights/how-to-know-if-a-workflow-is-worth-automating) helps here), records how long it takes and how good the output is today, redesigns it with AI inside the guardrails, runs it on real work, documents the new workflow, measures the change and shares it with the team.",
          "The output is a verified workflow. Even a small group running this produces a backlog of tested ideas, and the best ones become candidates for the central automation track.",
        ],
      },
      {
        heading: "Why AI adoption stalls",
        paragraphs: [
          "Adoption usually stalls for organisational reasons rather than technical ones. If nobody in the company has time to own this, [fractional AI leadership](/#ai-leadership) is one way to cover the first months.",
        ],
        bullets: [
          "People do not know what they are allowed to do, so they either avoid AI or use it without telling anyone. A light [AI governance framework](/insights/ai-governance-framework-for-adoption) fixes this.",
          "Training teaches tool features instead of the team's real tasks.",
          "Nobody owns the shared library, so good prompts and workflows are lost.",
          "Managers do not ask about AI-assisted work, so it never becomes normal practice.",
          "Success is measured by licences and attendance, so nobody looks at workflow change.",
        ],
      },
    ],
    faq: [
      {
        question: "What are the stages of AI adoption?",
        answer:
          "A practical model uses five stages: experimenting, using approved tools, reusing shared assets, redesigning workflows around AI, and operating AI-run workflows in production with owners and monitoring.",
      },
      {
        question: "What is the difference between AI adoption and AI enablement?",
        answer:
          "AI adoption is the sustained use of AI in real work by people and teams. AI enablement is the work that makes adoption possible: approved tools, guardrails, training by role, delivery support, ownership and measurement.",
      },
      {
        question: "How do you measure AI adoption in a company?",
        answer:
          "Combine usage metrics, such as weekly active users of approved tools, with capability and outcome metrics: reusable workflows used by others, processes redesigned against a baseline, and changes in cycle time, quality, cost and risk.",
      },
      {
        question: "How long does it take to move a team from experimenting to redesigned workflows?",
        answer:
          "With an embedded lead and clear guardrails, a motivated team can move from informal experiments to a first redesigned workflow in about two to three months. Moving the whole organisation takes longer because teams start from different places.",
      },
      {
        question: "Do we need an AI Centre of Excellence to drive adoption?",
        answer:
          "Not at the start. A small group with an AI lead, champions in each team and a clear intake route is enough for most mid-sized companies. A formal centre becomes useful when the number of workflows and the level of risk justify it.",
      },
    ],
    sources: [
      sources.mitCisrMaturityUpdate,
      sources.mitCisrMaturity,
      sources.seiMaturity,
      sources.nberSupport,
    ],
    related: [
      "ai-transformation-roadmap",
      "what-is-ai-enablement",
      "ai-use-case-prioritization",
      "ai-readiness-assessment",
    ],
  },
  {
    slug: "ai-use-case-prioritization",
    title: "AI Use Cases: How To Find, Score and Prioritise Them",
    seoTitle: "AI Use Cases: How To Find and Prioritise Them",
    description:
      "A practical method to find, score and pressure-test AI use cases before building anything, including when an AI agent is the wrong answer.",
    seoDescription:
      "Find, score and prioritise AI use cases for your business: common examples by team, scoring criteria, five questions to test an idea and a worked example.",
    category: "Guide",
    publishedAt: "2026-11-28",
    updatedAt: "2026-12-23",
    targetQuery: "AI use cases",
    searchIntent: "Implementation",
    keywords: [
      "AI use cases",
      "AI use cases in business",
      "AI use case prioritization",
      "AI use case prioritisation",
      "how to identify AI use cases",
      "AI use cases for business",
      "AI use case framework",
      "AI opportunity assessment",
      "AI proof of concept",
    ],
    summary:
      "An AI use case prioritization framework does three jobs: it finds candidates with sharp questions, scores them on frequency, value, feasibility, risk and ownership, and pressure-tests the top few before anyone builds. Put the most effort into the pressure test: many AI requests are proposed solutions in disguise, and the best design often needs less AI autonomy than the first idea assumed.",
    answerBox: {
      heading: "Prioritise AI use cases in three steps",
      paragraphs: [
        "Collect candidates, rank them, then challenge the top three with five questions. Only the use cases that survive the challenge should get a pilot.",
      ],
      bullets: [
        "Find: ask where time, reading, repeated decisions and handoffs pile up.",
        "Score: frequency and pain, value, feasibility, risk, ownership and time to evidence.",
        "Pressure-test: function, contradiction, resources, separation and the complexity check.",
      ],
    },
    reviewer,
    editorialNote:
      "Based on the 2026 article series 'TRIZ for Better Thinking' and on the scoring SmartCore uses in workflow audits and AI Opportunity Sprints.",
    takeaways: [
      "Open-ended 'what could we do with AI?' sessions produce long, weak lists. Sharper questions produce better candidates.",
      "No use case should be funded without a named owner who will run it after launch.",
      "'We need an AI agent' describes a solution. Restate it as the function you need.",
      "Test the riskiest assumption first, often whether low-risk cases can be identified reliably.",
    ],
    sections: [
      {
        heading: "Common AI use cases by team",
        paragraphs: [
          "Use this list to start the conversation, not to finish it. The best use case for your company is the one that removes work your own teams complain about.",
        ],
        table: {
          columns: ["Team", "Common use cases", "Read more"],
          rows: [
            ["Customer support", "Ticket triage, reply drafts, quality checks", "[Customer service automation](/insights/customer-service-automation-with-ai)"],
            ["Finance and back office", "Invoice intake, order entry, supplier documents", "[Invoice processing](/insights/invoice-processing-automation)"],
            ["E-commerce and product", "Missing attributes, image checks, return reasons", "[AI in e-commerce](/insights/ai-in-ecommerce) and [agentic commerce](/insights/agentic-commerce)"],
            ["Operations leaders", "Weekly reports, exception summaries", "[Reporting automation](/insights/reporting-coordination-automation)"],
            ["Marketing and content", "Fact-checking drafts, competitor briefs", "[AI fact-checking](/insights/content-fact-checking-automation)"],
          ],
        },
      },
      {
        heading: "Why AI use cases fail before anyone builds them",
        paragraphs: [
          "Most weak AI projects fail at selection, before anyone writes a line of code. Three patterns cause most of the damage. The idea list comes from an open workshop, so it reflects what people have seen in demos rather than where work piles up. The ranking favours what is interesting to build over what removes a real bottleneck. And the requirement is written as a solution, such as 'we need an AI agent for customer support', which closes off simpler and safer designs.",
          "A good prioritisation method fixes all three: it finds candidates in the work itself, ranks them by evidence, and challenges the framing of the top few before money is spent.",
        ],
      },
      {
        heading: "Step 1: Find candidates with sharper questions",
        paragraphs: [
          "Replace 'what could we do with AI?' with questions that point at the work. Ask them in team interviews and in a short survey, and ask for real examples.",
        ],
        bullets: [
          "What takes a disproportionate amount of time compared with its value?",
          "Where do people read a lot of material to make a small decision?",
          "Which decisions are repeated many times a week with similar inputs?",
          "Where do people regularly search for context across several systems?",
          "Which work depends on templates and copy-paste?",
          "Where does important know-how live only in one person's head?",
          "Which workflows involve several handoffs before anything happens?",
        ],
      },
      {
        heading: "Step 2: Score and rank AI use cases",
        paragraphs: [
          "Score each candidate from 1 to 5 on the criteria below. Keep the scoring rough and fast; its job is to separate obvious winners and losers, not to produce false precision. A typical first inventory has 15 to 25 candidates, of which two or three deserve a closer look. For a single workflow, the [AI automation assessment checklist](/insights/how-to-know-if-a-workflow-is-worth-automating) goes deeper.",
        ],
        table: {
          columns: ["Criterion", "What a high score means"],
          rows: [
            ["Frequency and pain", "The task happens daily or weekly and people complain about it"],
            ["Value", "Clear effect on hours, cycle time, errors, revenue protected or risk"],
            ["Feasibility", "Inputs are accessible, systems have APIs, examples exist for testing"],
            ["Risk", "A wrong output is caught by review before it causes harm (the NIST AI RMF 'Map' function is a useful checklist)"],
            ["Ownership", "A named person will run the workflow and its exceptions after launch"],
            ["Time to evidence", "A result can be compared with a baseline within weeks"],
          ],
        },
      },
      {
        heading: "Step 3: Pressure-test the top candidates with five questions",
        paragraphs: [
          "The five questions below are adapted from TRIZ, a structured method for inventive problem solving. They are useful because they challenge the first version of the problem before a team becomes attached to a solution.",
        ],
        table: {
          columns: ["Question", "What to ask", "What it prevents"],
          rows: [
            ["1. Function", "What must happen? Remove the technology from the problem statement. What would the ideal result look like with almost no extra system?", "Treating the first implementation idea as the requirement"],
            ["2. Contradiction", "What gets worse when we improve the result? Which requirements are fighting each other?", "Settling for a vague 'balance' instead of a better design"],
            ["3. Resources", "What already exists in or around the system: data, rules, workflows, people, history?", "Adding new components when existing ones would do"],
            ["4. Separate, remove, transfer", "Do the conflicting requirements apply everywhere? Can they be split by risk, user, time or data? Can a component disappear or its job move elsewhere?", "Applying the same level of autonomy and control to every case"],
            ["5. Complexity check", "Where did the complexity move? Is the new complexity easier to test, observe, control and reverse?", "Swapping one hard problem for another without noticing"],
          ],
        },
      },
      {
        heading: "Worked example: 'we need an AI agent for customer support'",
        paragraphs: [
          "Function: the need is for more customer requests to be resolved correctly without waiting for a human agent. An autonomous agent is one possible design, not the requirement.",
          "Contradiction: more AI autonomy brings faster resolution and lower cost, but also less predictable behaviour, wrong actions and compliance risk. The useful statement is that the system must be autonomous enough to resolve requests and controlled enough not to make unsafe decisions.",
          "Resources: the support operation already has a knowledge base, helpdesk history in a tool such as Zendesk, customer records, business rules, permissions, escalation paths and experienced agents. All of these can be part of the solution.",
          "Separate: autonomy and control do not have to apply equally to every request. Low-risk requests can be answered automatically, as in most [customer service automation](/insights/customer-service-automation-with-ai) that works. Medium-risk requests can have AI propose an answer that deterministic rules check. High-risk requests can have AI gather context and prepare a recommendation while a person decides. OWASP moved excessive agency from sixth to third place in its 2026 list of risks for LLM applications, so at this point it is fair to ask whether one autonomous agent is needed at all, or whether retrieval, an LLM, rules, existing workflows and human escalation do the job better.",
          "Complexity check: the redesign introduces request classification, routing, evaluation, policy rules and monitoring. That is real work, but it is easier to test and reverse than an unrestricted agent. It also tells you what to test first.",
        ],
      },
      {
        heading: "Test the riskiest assumption first",
        paragraphs: [
          "The worked example changes the first experiment. Instead of 'can we build an AI agent?', the better test is 'can we reliably identify the low-risk requests that are safe to automate?'. If that fails, the whole design fails, so it should be tested before anything else is built.",
          "This is the difference between a proof of concept and a pilot. A proof of concept tests one critical assumption on sample data in days or a couple of weeks. A pilot runs the workflow on real data with real users and human review, and is measured against a baseline over several weeks. This is how [SmartCore's workflow audit and pilot](/ai-workflow-automation#process) are structured.",
        ],
      },
      {
        heading: "When the right answer is not AI",
        paragraphs: [
          "A good prioritisation process sometimes ends without an AI project. If the function can be met with a clearer form, a fixed rule, a better knowledge base article or removing a handoff, do that first. It is cheaper, easier to maintain and often makes a later AI workflow more accurate because the inputs improve.",
        ],
      },
    ],
    faq: [
      {
        question: "How do you identify AI use cases in a business?",
        answer:
          "Ask teams where time, reading, repeated decisions, context searching, templates and handoffs pile up, and collect real examples. Then score each candidate on frequency, value, feasibility, risk, ownership and time to evidence.",
      },
      {
        question: "What criteria should be used to prioritise AI use cases?",
        answer:
          "Frequency and pain, business value, feasibility of data and systems, consequence of a wrong output, a named owner, and how quickly a result can be measured against a baseline.",
      },
      {
        question: "How many AI use cases should a first portfolio include?",
        answer:
          "Start with one or two pilots chosen from an inventory of roughly 15 to 25 candidates. A small portfolio gives a clear result; a large one spreads attention and usually stalls.",
      },
      {
        question: "Should we build an AI agent or a workflow automation?",
        answer:
          "Start from the function you need and the risk of each case. Many problems are better served by a workflow that combines retrieval, an LLM, business rules and human escalation, with autonomy reserved for clearly low-risk cases.",
      },
      {
        question: "What is the difference between an AI proof of concept and a pilot?",
        answer:
          "A proof of concept tests one critical assumption on sample data in a short time. A pilot runs the full workflow on real data with real users and human review, measured against a baseline.",
      },
    ],
    sources: [sources.nistRmf, sources.owaspLlm],
    related: [
      "ai-transformation-roadmap",
      "how-to-know-if-a-workflow-is-worth-automating",
      "customer-service-automation-with-ai",
      "ai-adoption-framework",
    ],
  },
]
