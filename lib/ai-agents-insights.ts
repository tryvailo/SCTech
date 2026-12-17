import type { Insight, InsightReviewer } from "@/lib/insights"

const sources = {
  mckinseyStateAi: {
    title: "McKinsey: The State of AI in 2026, Global Survey",
    url: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai",
  },
  anthropicAgents: {
    title: "Anthropic: Building effective agents",
    url: "https://www.anthropic.com/engineering/building-effective-agents",
  },
  owaspAgentic: {
    title: "OWASP: Top 10 for Agentic Applications for 2026",
    url: "https://genai.owasp.org/resource/owasp-top-10-for-agentic-applications-for-2026/",
  },
  n8nChangelog: {
    title: "n8n Docs: changelog",
    url: "https://docs.n8n.io/release-notes/",
  },
  icoAdm: {
    title: "ICO: Automated decision-making and profiling guidance (final, December 2026)",
    url: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/automated-decision-making/",
  },
  icoAi: {
    title: "ICO: Artificial intelligence and data protection guidance",
    url: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/",
  },
  deloitteShadowAi: {
    title: "Deloitte UK: GenAI Workforce Survey 2026, Shadow AI",
    url: "https://www.deloitte.com/uk/en/issues/generative-ai/genai-workforce-survey-shadow-ai.html",
  },
  cioShadowAi: {
    title: "CIO: Roughly half of employees are using unsanctioned AI tools (BlackFog survey, 2026)",
    url: "https://www.cio.com/article/4124760/roughly-half-of-employees-are-using-unsanctioned-ai-tools-and-enterprise-leaders-are-major-culprits.html",
  },
  pagerDutyShadowAi: {
    title: "PagerDuty: Shadow AI workplace survey 2026",
    url: "https://www.pagerduty.com/blog/ai/shadow-ai-workplace-survey-2026/",
  },
}

const reviewer: InsightReviewer = {
  name: "Alex Tryvailo, PhD",
  affiliation: "SmartCore Technologies",
}

export const aiAgentsInsights: Insight[] = [
  {
    slug: "ai-agents-for-business",
    title: "AI Agents for Business: When You Need an Agent and When a Workflow Is Enough",
    seoTitle: "AI Agents for Business: Agent or Workflow?",
    description:
      "What AI agents do in a business, how they differ from AI workflows, a five-question test for choosing, and the controls an agent needs before it touches live systems.",
    seoDescription:
      "What AI agents for business can do, how they differ from AI workflows, a five-question test for choosing between them, and the controls to set before launch.",
    category: "Guide",
    readingTime: "10 min read",
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-17",
    targetQuery: "AI agents for business",
    searchIntent: "Commercial Investigation",
    reviewer,
    editorialNote:
      "Written by Alex Tryvailo, PhD, for SmartCore Technologies, which builds AI workflows for operations teams. Examples are illustrative and do not describe client work.",
    keywords: [
      "AI agents for business",
      "AI agents vs workflows",
      "business AI agents",
      "AI agent use cases",
      "agentic workflows",
      "agentic automation",
      "AI agent examples",
      "when to use AI agents",
      "AI agent governance",
    ],
    summary:
      "An AI agent is software that decides its own steps to reach a goal, using the tools you give it. That is useful when the steps cannot be planned in advance. For most day-to-day business processes the steps are known, and a fixed workflow with one or two AI steps is cheaper, easier to test and easier to trust.",
    answerBox: {
      heading: "Do you need an AI agent or a workflow?",
      paragraphs: [
        "If you can draw the process on a whiteboard, build a workflow. If the next step depends on what was just found, and a person would have to think about it each time, an agent may be worth testing. Start with the agent preparing work for a person to approve.",
      ],
      bullets: [
        "Workflow: ticket routing, invoice checks, product data updates, weekly reports.",
        "Agent: supplier research, fault investigation, preparing a complex reply from several systems.",
        "Both: a workflow runs the process and calls an agent for one open-ended step.",
      ],
    },
    takeaways: [
      "A workflow follows steps you designed. An agent chooses its own.",
      "McKinsey's 2026 survey found 22 per cent of smaller organisations scaling agents, the same as a year earlier, so waiting has not left you behind.",
      "The risk grows with what the agent is allowed to do. Reading is low risk; sending, paying and deleting are high risk.",
      "Test an agent on past cases with known answers before it touches a live system.",
    ],
    sections: [
      {
        heading: "What is an AI agent?",
        paragraphs: [
          "An AI agent is a system where a language model decides what to do next. You give it a goal, some tools and some limits. It picks a tool, looks at the result, and decides again until it finishes or stops. The tools might be a search, a database, your helpdesk or your email.",
          "Vendors use the word loosely. A chatbot that answers from your help centre is often sold as an agent, and so is a fixed workflow with one AI step. Anthropic draws a clear line: workflows follow predefined paths, while agents direct their own process and tool use. That line matters because it decides how you test the system and who is responsible when it goes wrong.",
        ],
        table: {
          columns: ["", "AI workflow", "AI agent"],
          rows: [
            ["Who decides the steps", "You, in advance", "The model, while it runs"],
            ["Same input, same path", "Yes", "Not always"],
            ["How you test it", "Check each step", "Check the result and the actions taken"],
            ["Cost per case", "Predictable", "Varies with the number of steps"],
            ["When it fails", "Usually at a known step", "Can fail in a new way"],
            ["Best for", "Frequent work with clear rules", "Less frequent work where each case is different"],
          ],
        },
      },
      {
        heading: "What AI agents can do for a business today",
        paragraphs: [
          "Agents do well when the job is to gather information from several places and prepare something for a person. They do less well when one wrong action is expensive or hard to undo.",
        ],
        table: {
          columns: ["Task", "Agent or workflow", "Why"],
          rows: [
            ["Route support tickets", "Workflow", "The categories and queues are known"],
            ["Investigate why an order is stuck", "Agent, read-only", "The cause could be in stock, payment, address or courier data"],
            ["Extract and check invoices", "Workflow", "Same fields and same checks every time"],
            ["Compare five possible suppliers", "Agent, with review", "Each supplier publishes different information"],
            ["Update product attributes", "Workflow", "Accepted values are fixed"],
            ["Prepare a brief before a sales call", "Agent, with review", "Useful sources differ by customer"],
            ["Issue refunds", "Workflow with rules", "Money moves, so limits must be exact"],
          ],
        },
      },
      {
        heading: "Five questions to choose between an agent and a workflow",
        paragraphs: [
          "Answer these for one real process, with the person who does the work today. Three or more answers in the workflow column mean you should build a workflow first.",
        ],
        table: {
          columns: ["Question", "Points to a workflow", "Points to an agent"],
          rows: [
            ["Can you write down the steps?", "Yes, with a few exceptions", "No, they change with each case"],
            ["How often does it happen?", "Hundreds of times a week", "A few times a day or less"],
            ["How long does a person spend thinking?", "Seconds", "Twenty minutes or more"],
            ["What happens if it is wrong?", "A cheap check can catch it", "A person reviews the result anyway"],
            ["Can you undo the action?", "Rules can block the ones you cannot undo", "The agent only reads or drafts"],
          ],
        },
        bullets: [
          "If the goal itself is unclear, neither will help. Use the [AI use case prioritisation](/insights/ai-use-case-prioritization) questions first.",
          "If the process is rare and nobody owns it, leave it manual.",
        ],
      },
      {
        heading: "Example: one support process, built three ways",
        paragraphs: [
          "Take a common request: 'Where is my order?' This illustrative example shows how the same problem looks at three levels of freedom.",
        ],
        bullets: [
          "Rules only: if the order number is valid, send the tracking link. This is fast and cheap, and it covers the simple cases.",
          "AI workflow: the model reads the message, finds the order number even in a messy email, checks the status and drafts a reply. A support colleague approves unusual cases.",
          "AI agent: for orders with no clear status, the system checks stock, payment, address and courier records in whatever order makes sense, then writes a short note with the likely cause.",
        ],
      },
      {
        heading: "Why most teams should start with a workflow",
        paragraphs: [
          "In McKinsey's 2026 global survey, 40 per cent of respondents at companies with over $1 billion in revenue said they were scaling AI agents, up from 27 per cent a year earlier. At smaller companies the figure stayed at 22 per cent. Across all companies, about one in five said running costs were limiting their use of AI.",
          "A workflow gives a mid-sized company a result sooner, because you can measure each step and fix the one that fails. It also builds what an agent will need later: clean access to systems, a set of test cases, and people who are used to reviewing AI output. If you are new to this, read [what AI workflow automation is](/insights/what-is-ai-workflow-automation) first.",
          "Tools are still settling too. n8n, for example, marks its Agents feature as Preview in December 2026 and advises against relying on it in production. The [comparison of Zapier, Make and n8n](/insights/zapier-make-n8n-vs-custom-ai-automation) covers where each one stands.",
        ],
      },
      {
        heading: "Controls an AI agent needs before launch",
        paragraphs: [
          "OWASP publishes a Top 10 of security risks for agentic applications. Many of them come down to an agent having more access than its job requires. Set these limits before the first live run.",
        ],
        table: {
          columns: ["Control", "What to do"],
          rows: [
            ["Own account", "Give the agent its own login, never a manager's"],
            ["Least access", "Start with read-only. Add one write action at a time"],
            ["Approval", "A person confirms anything that moves money, contacts a customer or deletes data"],
            ["Limits", "Cap the steps, spend and actions per run"],
            ["Untrusted text", "Treat emails, web pages and documents as data. They may contain hidden instructions"],
            ["Log", "Record every action, with the reason and the input"],
            ["Off switch", "Name the person who can stop it, and test that it works"],
          ],
        },
        bullets: [
          "If an agent makes significant decisions about people, UK data protection rules on automated decisions apply. A person who approves everything without looking does not count as human involvement. See [where people should check AI](/insights/human-in-the-loop-ai).",
          "The [AI governance framework](/insights/ai-governance-framework-for-adoption) shows how to fit agents into risk tiers.",
        ],
      },
      {
        heading: "How to test an AI agent in four weeks",
        paragraphs: [
          "Keep the first test small enough that you can read every result.",
        ],
        bullets: [
          "Week 1: collect 30 to 50 past cases with known good answers. Write down what a good result looks like and what the agent must never do.",
          "Week 2: run the agent on those cases with read-only access. Read the logs as well as the answers.",
          "Week 3: let it work next to a person on live cases. The person makes the decision and notes what they changed.",
          "Week 4: compare time, quality and cost with the manual process, and with a simple workflow if one is possible. Then scale, adjust or stop.",
        ],
      },
      {
        heading: "Where to start",
        paragraphs: [
          "Choose one process, not a platform. Score it with the [automation checklist](/insights/how-to-know-if-a-workflow-is-worth-automating), then build the simplest version that works. Add agent steps only where the simple version gets stuck.",
          "SmartCore helps operations teams make this choice in a [one to two week workflow audit](/ai-workflow-automation#process), and then builds the pilot on real data.",
        ],
      },
    ],
    faq: [
      {
        question: "What are AI agents used for in business?",
        answer:
          "Common uses are research, investigating problems across several systems, preparing replies or briefs, and software development. They suit work where each case is different and a person reviews the result.",
      },
      {
        question: "What is the difference between an AI agent and an AI workflow?",
        answer:
          "A workflow follows steps that people designed in advance. An agent decides its own steps while it runs. Workflows are easier to test and cost a predictable amount per case. Agents are more flexible and need tighter controls.",
      },
      {
        question: "Are AI agents safe for a mid-sized business?",
        answer:
          "They can be, with limits. Start with read-only access, give the agent its own account, log every action, and keep human approval for anything that moves money, contacts customers or deletes data.",
      },
      {
        question: "What are agentic workflows?",
        answer:
          "An agentic workflow is a mix of both. The overall process is fixed, and one or more steps are handed to an agent that can choose how to complete them. For many teams this is the most practical design.",
      },
      {
        question: "Do small companies need AI agents?",
        answer:
          "Most do not need them yet. McKinsey's 2026 survey found 22 per cent of companies under $1 billion in revenue scaling agents, with no change from the year before. A simple workflow usually gives a faster first result.",
      },
    ],
    sources: [sources.mckinseyStateAi, sources.anthropicAgents, sources.owaspAgentic, sources.icoAdm, sources.n8nChangelog],
    related: [
      "what-is-ai-workflow-automation",
      "ai-use-case-prioritization",
      "zapier-make-n8n-vs-custom-ai-automation",
      "ai-governance-framework-for-adoption",
    ],
  },
  {
    slug: "shadow-ai",
    title: "Shadow AI: How to Find It and Bring It Under Control",
    seoTitle: "Shadow AI: How to Find It and Control It",
    description:
      "What shadow AI is, why staff use tools nobody approved, which risks matter most, and a 30-day plan to find it and replace it with safe options.",
    seoDescription:
      "What shadow AI is, why employees use unapproved AI tools, the risks that matter most, and a 30-day plan to find it and offer a safe alternative.",
    category: "Guide",
    readingTime: "9 min read",
    publishedAt: "2026-12-17",
    updatedAt: "2026-12-17",
    targetQuery: "shadow AI",
    searchIntent: "Informational",
    reviewer,
    editorialNote:
      "Written by Alex Tryvailo, PhD, for SmartCore Technologies as a practical guide for operations and technology leaders. It is not legal advice.",
    keywords: [
      "shadow AI",
      "what is shadow AI",
      "shadow AI risks",
      "shadow AI examples",
      "shadow AI policy",
      "unapproved AI tools",
      "AI acceptable use policy",
      "shadow AI detection",
    ],
    summary:
      "Shadow AI is the use of AI tools at work without the company's knowledge or approval. It usually means staff have found a real problem and solved it themselves. The way to control it is to find out what people use, deal with the risky cases first, and give them an approved option that works as well.",
    answerBox: {
      heading: "What is shadow AI, and what should you do about it?",
      paragraphs: [
        "Shadow AI is any AI tool, account or integration used for work that the company has not approved. Start by asking staff what they use and promising no punishment. Stop the few uses that expose sensitive data, approve good tools quickly, and publish a one-page policy.",
      ],
      bullets: [
        "First week: ask, and check expenses and sign-in records.",
        "First month: approve one or two tools, publish simple data rules, train people.",
        "After that: turn the most common uses into proper workflows.",
      ],
    },
    takeaways: [
      "In Deloitte's 2026 UK survey, 31 per cent of people using generative AI at work did so without their employer's permission.",
      "Leaders do it too, so a policy aimed only at junior staff will miss much of the problem.",
      "The most serious risk is sensitive data going into personal or free accounts.",
      "Bans push use out of sight. An approved tool with clear rules works better.",
      "The list of unapproved uses is also a list of processes worth automating.",
    ],
    sections: [
      {
        heading: "What is shadow AI?",
        paragraphs: [
          "Shadow AI is the AI version of shadow IT: people use tools for work that the company has not approved and often does not know about. It covers more than chatbots.",
        ],
        bullets: [
          "A sales manager pastes customer emails into a personal chatbot account to draft replies.",
          "An analyst uploads a spreadsheet with salaries to a free tool to build a chart.",
          "A meeting assistant joins calls and stores recordings on an outside service.",
          "A browser extension reads every page a support agent opens.",
          "Someone connects an AI tool to the company calendar or CRM with their own login.",
          "A supplier turns on a new AI feature inside software you already use.",
        ],
      },
      {
        heading: "How common is shadow AI?",
        paragraphs: [
          "Surveys differ because they ask different questions, but they all show it is normal behaviour. Deloitte's 2026 UK workforce survey found that 31 per cent of people who use generative AI at work do so without their employer's permission, and 17 per cent pay for their own tools.",
          "A BlackFog survey of 2,000 workers at companies with more than 500 employees found that 49 per cent had used AI tools without approval, and 51 per cent had connected AI tools to work systems without IT knowing. Among presidents and C-suite members, 69 per cent said speed mattered more than privacy or security.",
          "PagerDuty's June 2026 survey of office professionals put the figure at 66 per cent for people who had used AI tools while believing company policy did not allow it. These surveys come from companies that sell related products or services, so treat the exact numbers with care. The direction is clear.",
        ],
      },
      {
        heading: "Why employees use unapproved AI tools",
        paragraphs: [
          "People rarely do this to cause harm. They have a deadline, the tool helps, and the official route is slow or does not exist. Each reason points to a different fix.",
        ],
        table: {
          columns: ["What people say", "What it tells you", "What to do"],
          rows: [
            ["\"I didn't know it wasn't allowed\"", "There is no clear policy", "Publish one page with examples"],
            ["\"Approval takes months\"", "The process does not match the risk", "Add a fast route for low-risk tools"],
            ["\"Our approved tool is worse\"", "The tool does not fit the job", "Test alternatives with the people who complained"],
            ["\"It saves me two hours a day\"", "You have found a process worth automating", "Look at the process, then build it properly"],
            ["\"My manager does it too\"", "Leaders set the example", "Start the review with the leadership team"],
          ],
        },
      },
      {
        heading: "Shadow AI risks, in order of importance",
        paragraphs: [
          "Treat these risks differently. If every use gets the same warning, people ignore all of them.",
        ],
        table: {
          columns: ["Risk", "Example", "Priority"],
          rows: [
            ["Personal or confidential data leaves the company", "Customer records pasted into a free account", "Stop now"],
            ["Unknown access to systems", "An AI tool connected to email or CRM by one employee", "Stop now, then review"],
            ["Decisions about people", "CVs scored by a public chatbot", "Stop now and get advice"],
            ["Wrong output used as fact", "Invented figures in a client report", "Set a review rule"],
            ["Work that depends on one person's account", "A weekly report only one person can run", "Move it to a company account"],
            ["Duplicate spend", "Several teams paying for similar tools", "Tidy up later"],
          ],
        },
        bullets: [
          "In the UK, the company remains responsible for personal data that staff put into a tool. The ICO's AI guidance explains how data protection rules apply.",
          "Free and personal accounts often have different data terms from business accounts. Read the terms for the plan people really use.",
        ],
      },
      {
        heading: "How to find shadow AI without spying on people",
        paragraphs: [
          "The quickest source is the people themselves, if they believe they will not be punished. Technical checks help, but they miss phones and home computers.",
        ],
        bullets: [
          "Ask: run a short anonymous survey. What do you use, for which task, how often, and what would you lose without it?",
          "Check expenses: look for AI subscriptions on company cards and in claims.",
          "Check sign-ins: review which outside apps have access to your Google Workspace or Microsoft 365.",
          "Check the browser and network: list extensions and the AI sites visited most. Tell staff before you do this.",
          "Check suppliers: ask which AI features are switched on in software you already pay for.",
          "Talk to team leads: ask which reports suddenly became faster.",
        ],
      },
      {
        heading: "A 30-day plan to bring shadow AI under control",
        paragraphs: [
          "The aim of the first month is a safe default that people will use. A complete policy can come later.",
        ],
        table: {
          columns: ["Week", "Action", "Result"],
          rows: [
            ["1", "Announce a no-blame review, run the survey, check expenses and app access", "A list of tools, tasks and data types"],
            ["2", "Stop the high-risk uses, and explain why. Choose one or two approved tools with business terms", "The worst exposure closed"],
            ["3", "Publish a one-page policy. Run short sessions using real tasks from the survey", "People know what is allowed"],
            ["4", "Open a fast request route, and pick the two most common uses to build properly", "A routine that keeps working"],
          ],
        },
      },
      {
        heading: "What a one-page shadow AI policy should say",
        paragraphs: [
          "A policy people can remember beats a long one they skip. Six short points are enough to start.",
        ],
        bullets: [
          "Approved tools, with a link to log in.",
          "Data you must never enter: customer personal data, staff records, passwords, unpublished financials and anything under a confidentiality agreement.",
          "Uses that need approval first: decisions about people, messages sent automatically to customers, and connections to company systems.",
          "You are responsible for checking the result before you use it.",
          "How to request a new tool, and how many days an answer takes.",
          "Who to tell if something goes wrong, with a promise that early reports will not be punished.",
        ],
      },
      {
        heading: "Turn shadow AI into an automation plan",
        paragraphs: [
          "Once the risky cases are closed, read the survey again as a list of demand. If eight people use a chatbot to rewrite the same type of support reply, that is a candidate for a shared workflow with approved content, logging and review. The [use case prioritisation guide](/insights/ai-use-case-prioritization) helps you pick the first one.",
          "SmartCore can take one of these cases through a [workflow audit and pilot](/ai-workflow-automation#process). If the bigger problem is that nobody owns AI in the company, a [fractional AI lead](/#ai-leadership) can set up the policy, the approval route and the first projects. For a wider structure, see the [AI governance framework](/insights/ai-governance-framework-for-adoption) and the [AI adoption framework](/insights/ai-adoption-framework).",
        ],
      },
    ],
    faq: [
      {
        question: "What is an example of shadow AI?",
        answer:
          "An employee pastes customer emails into a personal chatbot account to write replies, without the company knowing. Other examples are unapproved meeting recorders, browser extensions and AI tools connected to company email.",
      },
      {
        question: "What is the difference between shadow AI and shadow IT?",
        answer:
          "Shadow IT is any technology used without approval. Shadow AI is the part that involves AI tools. It carries extra risks, because people paste data into it and may trust answers that are wrong.",
      },
      {
        question: "Should we ban AI tools at work?",
        answer:
          "A full ban is hard to enforce and tends to push use onto personal phones. Blocking a few high-risk tools makes sense, as long as you offer an approved tool that does the same job.",
      },
      {
        question: "How do you detect shadow AI?",
        answer:
          "Combine a no-blame staff survey with checks of expenses, connected apps in Google Workspace or Microsoft 365, browser extensions and supplier software. Technical monitoring alone misses personal devices.",
      },
      {
        question: "Who should own shadow AI in a mid-sized company?",
        answer:
          "Give one senior person the job, usually the COO or head of technology, with help from data protection and HR. If no one has time, a part-time AI lead can set up the process and hand it over.",
      },
    ],
    sources: [sources.deloitteShadowAi, sources.cioShadowAi, sources.pagerDutyShadowAi, sources.icoAi, sources.icoAdm],
    related: [
      "ai-governance-framework-for-adoption",
      "ai-adoption-framework",
      "ai-use-case-prioritization",
      "ai-readiness-assessment",
    ],
  },
]
