import type { Insight, InsightReviewer } from "@/lib/insights"

const sources = {
  mckinseyStateAi: {
    title: "McKinsey: The State of AI in 2026, Global Survey",
    url: "https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai",
  },
  fortuneMitNanda: {
    title: "Fortune: MIT report on generative AI pilots and P&L impact (August 2025)",
    url: "https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/",
  },
  anthropicAgents: {
    title: "Anthropic: Building effective agents",
    url: "https://www.anthropic.com/engineering/building-effective-agents",
  },
  icoContracts: {
    title: "ICO: Contracts and liabilities between controllers and processors",
    url: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/contracts-and-liabilities-between-controllers-and-processors-multi/",
  },
  icoAi: {
    title: "ICO: Artificial intelligence and data protection guidance",
    url: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/",
  },
  icoAdm: {
    title: "ICO: Automated decision-making and profiling guidance (final, December 2026)",
    url: "https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/automated-decision-making/",
  },
}

const reviewer: InsightReviewer = {
  name: "SmartCore Technologies editorial review",
  affiliation: "SmartCore Technologies",
}

export const aiDeliveryInsights: Insight[] = [
  {
    slug: "ai-automation-agency-vs-consultant",
    title: "AI Automation Agency: How To Choose One, and When Not To",
    seoTitle: "AI Automation Agency: How To Choose One",
    description:
      "What an AI automation agency delivers, when a consultant or in-house team is the better choice, and how to compare proposals before you sign.",
    seoDescription:
      "How to choose an AI automation agency: what it should deliver, when a consultant or in-house team fits better, what to check in a proposal, and red flags.",
    category: "Guide",
    publishedAt: "2026-07-26",
    updatedAt: "2026-12-23",
    targetQuery: "AI automation agency",
    searchIntent: "Commercial Investigation",
    keywords: [
      "AI automation agency",
      "AI automation agencies",
      "AI automation services",
      "AI automation companies",
      "AI automation agency UK",
      "AI automation agency vs consultant",
      "how to choose an AI automation agency",
      "AI implementation partner",
      "questions to ask an AI automation agency",
    ],
    summary:
      "An AI automation agency designs, builds and often runs automated workflows for other companies. It is a good choice when you know which process to fix and lack the people to build it. If you are not sure which process comes first, start with a short assessment. If the process changes every week, plan to own it yourself.",
    answerBox: {
      heading: "When should you hire an AI automation agency?",
      paragraphs: [
        "Hire an agency when you can name the process, show real examples of the work and say what a good result looks like. Ask for a small paid pilot on your own data before any larger contract, and make sure you own what is built.",
      ],
      bullets: [
        "You know the process and need it built: agency.",
        "You have many ideas and no clear first one: consultant.",
        "The process is your core product or changes constantly: in-house team, with outside help to start.",
      ],
    },
    reviewer,
    editorialNote:
      "Written by SmartCore Technologies, which sells automation services. Use the checks below on any provider, including us.",
    takeaways: [
      "The first question a good agency asks is about your process and your numbers. The choice of tool comes later.",
      "A demo on clean data proves little. A pilot on your own messy cases proves a lot.",
      "Agree who owns the workflows, accounts, prompts and documentation before work starts.",
      "Running costs and changes after launch belong in the first proposal.",
    ],
    sections: [
      {
        heading: "What does an AI automation agency do?",
        paragraphs: [
          "An AI automation agency connects your existing systems and adds AI steps that read, sort, extract or draft. Typical projects are support ticket triage, invoice intake, product data and recurring reports. Some agencies only build. Others also choose the process, train your team and look after the workflow once it is live.",
          "The label covers very different companies, so ask which of the parts below are included. The usual gaps are the first and the last.",
        ],
        table: {
          columns: ["Part of the service", "What you should receive"],
          rows: [
            ["Assessment", "A map of the process, a measured starting point and a reason to automate it, or not to"],
            ["Design", "Which steps use fixed rules, which use AI, and where a person checks the result"],
            ["Build and test", "A working workflow, tested on your past cases, including the difficult ones"],
            ["Launch", "Access rights, logging, a manual fallback and training for the people who will use it"],
            ["Run and improve", "Monitoring, fixes, and a named person who reacts when something breaks"],
          ],
        },
      },
      {
        heading: "Agency, consultant or in-house team?",
        paragraphs: [
          "Many providers offer both advice and delivery, so compare what you need instead of the job title. The table shows where each option works best and how it usually goes wrong.",
          "In-house teams have one lasting advantage: they know the business and stay after launch. If you want to build that ability, the [AI adoption framework](/insights/ai-adoption-framework) shows how teams move from trying AI to running workflows themselves.",
        ],
        table: {
          columns: ["Option", "Works best when", "Usual failure"],
          rows: [
            ["AI automation agency", "The process is clear and you lack people to build it", "Builds exactly what was asked for, even when the process itself is the problem"],
            ["AI consultant", "You need to choose the process, set the rules or compare options", "The work ends with a report that nobody turns into a workflow"],
            ["In-house team", "The process is central to the business or changes often", "The project waits behind other work, or depends on one person"],
            ["Software you already pay for", "The task sits inside one app and is common", "The feature covers the easy cases and people quietly do the rest by hand"],
          ],
        },
      },
      {
        heading: "Automation services with AI and without it",
        paragraphs: [
          "Not every automation needs AI. When the input is predictable, a fixed rule is cheaper and easier to check. AI earns its place when someone has to read or look at something first. A provider who recommends AI for every step is adding cost and risk.",
        ],
        table: {
          columns: ["Service", "Good fit", "Example"],
          rows: [
            ["Workflow automation", "Known triggers and fixed rules", "Copy a paid order from the shop to the finance system"],
            ["AI automation", "Emails, documents, images or free text", "Read a supplier invoice and compare it with the purchase order"],
            ["Both together", "Most real processes", "AI reads the invoice, rules check the totals, a person approves the exceptions"],
          ],
        },
      },
      {
        heading: "How to compare proposals",
        paragraphs: [
          "Send every agency the same one-page brief: the process, the weekly volume, five real examples and the result you want. The differences between their answers will tell you more than their websites.",
          "McKinsey's 2026 global survey found that only 37 per cent of respondents see any effect of AI on company profit. A proposal without a starting measurement makes it hard to know which side of that figure you are on.",
        ],
        table: {
          columns: ["Look at", "Good sign", "Warning sign"],
          rows: [
            ["Starting point", "They ask how the work is done today and measure it", "They promise a saving before seeing the process"],
            ["Testing", "They test on your past cases, including known failures", "They show a demo with their own data"],
            ["Human review", "They say which cases stop for a person, and why", "'Fully autonomous' is the main selling point"],
            ["Costs", "Build, software, AI usage and support are listed separately", "One price, with usage 'to be confirmed'"],
            ["After launch", "A named owner, response times and a way to make changes", "Support is offered as a later conversation"],
          ],
        },
      },
      {
        heading: "What to settle in the contract",
        paragraphs: [
          "Most disputes come from things nobody wrote down. If the agency handles personal data for you, UK GDPR requires a written contract with specific terms, and the ICO guidance lists what it must contain. Ask your own adviser to check the final text.",
        ],
        bullets: [
          "Ownership: workflows, prompts, test cases and documentation belong to you.",
          "Accounts: the automation runs in your accounts, so access does not end with the contract.",
          "Data: which AI providers receive your data, where it is processed, and whether it can be used for training.",
          "Acceptance: the measure and the level the pilot must reach, agreed in advance.",
          "Exit: what you receive, and how much help you get, if you change provider.",
        ],
      },
      {
        heading: "Questions to ask on the first call",
        paragraphs: ["Good answers are specific, and at least one of them should make the provider a little uncomfortable."],
        bullets: [
          "Which part of our process would you leave manual, and why?",
          "What went wrong in a recent project, and what did you change?",
          "How will we see the evidence behind each AI result?",
          "Who will do the work, and will we speak to them directly?",
          "What happens when the AI provider changes or withdraws a model?",
          "If we stopped working together in six months, what could we run without you?",
        ],
      },
      {
        heading: "Red flags",
        paragraphs: ["One of these is a reason to ask more questions. Two are a reason to look elsewhere."],
        bullets: [
          "The tool is chosen before anyone has looked at the process.",
          "The first project covers several departments.",
          "There is no mention of errors, exceptions or a manual fallback.",
          "Results from other clients are quoted without a starting point or a definition.",
          "The workflow lives in the agency's account and you cannot see inside it.",
        ],
      },
      {
        heading: "How to run the first project",
        paragraphs: [
          "Keep the first project small enough to judge. One process, one owner and one measure are enough. Compare the result with the manual process, then decide whether to extend it, change it or stop.",
          "SmartCore works this way: a [one to two week audit, then a three to six week pilot](/ai-workflow-automation#process) on real data with human review. To choose the process first, score it with the [automation assessment checklist](/insights/how-to-know-if-a-workflow-is-worth-automating).",
        ],
      },
    ],
    faq: [
      {
        question: "What is an AI automation agency?",
        answer:
          "It is a company that designs and builds automated workflows for clients, using AI for steps that need reading or judgement. Many also run and improve the workflows after launch.",
      },
      {
        question: "What is the difference between an AI automation agency and an AI consultant?",
        answer:
          "An agency mainly builds. A consultant mainly helps you decide what to build and how to control it. Some companies do both. The guide to hiring an [AI consultant](/insights/ai-automation-consultant-us-uk-operations-teams) covers the second case.",
      },
      {
        question: "What do AI automation services include?",
        answer:
          "Usually an assessment, workflow design, the build, testing on your own examples, launch and support. Check which parts are included, because many offers leave out the assessment or the support.",
      },
      {
        question: "Do we need an agency in our own country?",
        answer:
          "Usually not. Audits, reviews and builds work well remotely. Check working hours, data protection terms and where your data will be processed.",
      },
      {
        question: "How long should a first AI automation project take?",
        answer:
          "A narrow pilot should give a measured result within several weeks. If the plan needs many months before anyone uses the workflow, the scope is too wide.",
      },
    ],
    sources: [sources.mckinseyStateAi, sources.icoContracts],
    related: [
      "ai-automation-consultant-us-uk-operations-teams",
      "ai-automation-consulting-tool-or-custom-workflow",
      "how-to-know-if-a-workflow-is-worth-automating",
      "ai-workflow-automation-examples",
    ],
  },
  {
    slug: "ai-automation-consultant-us-uk-operations-teams",
    title: "AI Consultant: What They Do and How To Hire the Right One",
    seoTitle: "AI Consultant: What They Do and How To Hire",
    description:
      "What an AI consultant does, the five types you will meet, what a first assessment should give you, and how to prepare so the work ends in a decision.",
    seoDescription:
      "What an AI consultant does for a business, which of the five types you need, what a first assessment should deliver, and how to hire one in the UK or US.",
    category: "Guide",
    publishedAt: "2026-07-26",
    updatedAt: "2026-12-23",
    targetQuery: "AI consultant",
    searchIntent: "Commercial Investigation",
    keywords: [
      "AI consultant",
      "AI consultants",
      "AI consultancy",
      "AI consultant UK",
      "AI consulting services",
      "AI consultant for business",
      "small business AI consultant",
      "AI automation consultant",
      "what does an AI consultant do",
      "hire an AI consultant",
    ],
    summary:
      "An AI consultant helps a company decide where AI is worth using, what has to be true for it to work, and what to do first. The useful result is a decision you can act on: build this, fix that first, or leave it alone. Before you compare people, work out which type of consultant your problem needs.",
    answerBox: {
      heading: "Do you need an AI consultant?",
      paragraphs: [
        "You probably do if you have several ideas and no agreed first one, if a tool demo looked good but your real data raised questions, or if a mistake would affect customers, money or people. You probably do not if the task is common and sits inside one app you already use.",
      ],
      bullets: [
        "Bring one process and real examples to the first meeting.",
        "Expect a recommendation, including what to leave manual.",
        "Agree what happens after the report before the work begins.",
      ],
    },
    reviewer,
    editorialNote:
      "Written by SmartCore Technologies, which offers AI consulting and fractional AI leadership. The assessment example is illustrative and does not describe a client.",
    takeaways: [
      "The title covers at least five different jobs. Hiring the wrong type is the most common mistake.",
      "A good first assessment looks at one process and takes weeks, not months.",
      "Ask what would make the consultant advise against the project. A clear answer is a good sign.",
      "The report should name an owner and a next step, or it will stay in a folder.",
    ],
    sections: [
      {
        heading: "What does an AI consultant do?",
        paragraphs: [
          "An AI consultant looks at how work is done today, finds the places where AI could help, checks whether the data and the process are ready, and recommends what to do. Some then build the first solution. Others hand over to your team or to an [AI automation agency](/insights/ai-automation-agency-vs-consultant).",
          "For an operations team, most of the value is in making the first decision smaller. 'Should we use AI?' has no useful answer. 'Can AI prepare our supplier invoices for approval, and how would we know it is right?' does.",
        ],
      },
      {
        heading: "Five types of AI consultant",
        paragraphs: [
          "Decide which problem you have before you compare people. A strategist will not fix one slow process, and a builder should not set the direction of the company.",
        ],
        table: {
          columns: ["Type", "Hire them when", "What you should get"],
          rows: [
            ["AI strategy consultant", "Leaders need direction and priorities", "A ranked list of use cases with owners, risks and expected results"],
            ["AI automation consultant", "A known process is slow, manual or full of errors", "An assessment and a tested pilot on your data"],
            ["Fractional or interim AI lead", "Nobody owns AI across the company", "Decisions, governance and delivery over several months"],
            ["Machine learning specialist", "You need your own model or have unusual data", "A tested model and the data process behind it"],
            ["AI trainer", "People have tools and do not use them well", "Skills and habits for specific roles, practised on real tasks"],
          ],
        },
      },
      {
        heading: "What a first assessment should give you",
        paragraphs: [
          "One process is enough for a first assessment. The consultant should watch the work being done, read real cases and talk to the people who do it. At the end you should have a short document that answers these questions.",
        ],
        table: {
          columns: ["Question", "Why it matters"],
          rows: [
            ["What starts the process, and what ends it?", "Without clear edges the project keeps growing"],
            ["What does it cost today in time, errors and delay?", "You cannot show an improvement without a starting point"],
            ["Which steps need reading or judgement?", "These are the only steps where AI is worth considering"],
            ["What happens when the result is wrong?", "This decides where a person must check"],
            ["Should we build, buy, fix the process first or stop?", "This is the decision you are paying for"],
          ],
        },
      },
      {
        heading: "Example: one assessment from start to finish",
        paragraphs: [
          "This example is illustrative. A wholesaler wants 'an AI agent for orders'. The consultant follows a week of orders and finds that most arrive as standard spreadsheets, a smaller share as free-text emails, and a few as phone calls.",
          "The recommendation has three parts. Import the spreadsheets with a fixed rule, because no AI is needed. Use AI to read the emails and prepare an order for a colleague to approve. Leave the phone calls alone. The company asked for an agent. It needed one import rule and one AI step with a check.",
        ],
      },
      {
        heading: "AI consultants for small businesses",
        paragraphs: [
          "A small business rarely needs a strategy project. Start with the AI features in the software you already pay for, and hire help for one task that takes real time every week. Ask for a fixed scope, a short result and instructions your team can follow without the consultant.",
        ],
        bullets: [
          "Good first tasks: sorting enquiries, preparing quotes, reading invoices, writing first drafts of routine replies.",
          "Poor first tasks: a company-wide chatbot, a custom model, anything nobody has time to check.",
          "Before you spend anything, write down how often the task happens and how long it takes.",
        ],
      },
      {
        heading: "How to check a consultant before you hire",
        paragraphs: [
          "Experience with your exact industry matters less than experience with your type of work. Someone who has handled messy documents and careful approvals in one sector can usually do it in another.",
        ],
        bullets: [
          "Ask them to talk through one of your real examples on the call.",
          "Ask who does the work, and whether that person stays after the report.",
          "Ask whether they earn commission on the tools they recommend.",
          "Ask what would make them tell you not to go ahead.",
          "Ask to see a past assessment with the client details removed.",
        ],
      },
      {
        heading: "UK and US teams: what changes",
        paragraphs: [
          "The work itself is the same and can be done remotely. The rules differ. In the UK, a consultant should be able to explain how UK GDPR applies to your process. The ICO's final guidance on automated decisions, published in December 2026, matters if the system makes significant decisions about people. In the US, rules vary by state and sector, so ask which ones apply to you.",
          "If you sell to customers in the EU, parts of the EU AI Act may apply wherever you are based. The [AI governance framework](/insights/ai-governance-framework-for-adoption) lists the current dates.",
        ],
      },
      {
        heading: "How to prepare for the first meeting",
        paragraphs: ["An hour of preparation can save a week of paid discovery."],
        bullets: [
          "Choose one process, using the [automation assessment checklist](/insights/how-to-know-if-a-workflow-is-worth-automating).",
          "Collect 10 to 30 real examples, including the ones that go wrong.",
          "Write down who does the work, who approves it and which systems are involved.",
          "Decide which measure should change: speed, errors, coverage or cost per case.",
          "Name the person who will own the result.",
        ],
      },
      {
        heading: "Where SmartCore fits",
        paragraphs: [
          "SmartCore does the second and third types in the table. We start with a [one to two week workflow audit](/ai-workflow-automation#process) and can build the pilot that follows. If the gap is ownership, compare [fractional and interim AI leadership](/insights/fractional-ai-officer-vs-interim-head-of-ai).",
        ],
      },
    ],
    faq: [
      {
        question: "What does an AI consultant do?",
        answer:
          "They help a company choose where AI is worth using, check that the data and process are ready, design the controls, and plan or build the first solution.",
      },
      {
        question: "Does a small business need an AI consultant?",
        answer:
          "Only for a task that takes real time every week and that your current software cannot handle. For simple tasks, try the AI features you already have first.",
      },
      {
        question: "Do UK companies need a local AI consultant?",
        answer:
          "Usually not. Check that the consultant understands UK GDPR and ICO guidance, can work in your hours, and will sign your data processing terms.",
      },
      {
        question: "What is the difference between an AI consultant and an AI consultancy?",
        answer:
          "A consultant is one person. A consultancy is a firm that can bring several skills, such as process design, building and data protection. Ask who will actually do your work in either case.",
      },
      {
        question: "When should we not hire an AI consultant?",
        answer:
          "When you already know the process and only need it built, when a tool you own does the job, or when nobody in the company has time to act on the advice.",
      },
    ],
    sources: [sources.icoAdm, sources.icoAi],
    related: [
      "ai-automation-agency-vs-consultant",
      "fractional-ai-officer-vs-interim-head-of-ai",
      "ai-readiness-assessment",
      "how-to-know-if-a-workflow-is-worth-automating",
    ],
  },
  {
    slug: "ai-automation-consulting-tool-or-custom-workflow",
    title: "Custom AI Solutions: When To Build, Buy or Combine",
    seoTitle: "Custom AI Solutions: Build, Buy or Combine?",
    description:
      "How to decide between a ready-made AI tool and a custom AI solution, what a custom build involves, and what it takes to keep one running.",
    seoDescription:
      "Custom AI solutions or a ready-made tool? A build vs buy guide with a decision table, the parts of a custom workflow, an example and the costs people forget.",
    category: "Guide",
    publishedAt: "2026-07-23",
    updatedAt: "2026-12-23",
    targetQuery: "custom AI solutions",
    searchIntent: "Commercial Investigation",
    keywords: [
      "custom AI solutions",
      "custom AI development",
      "custom AI software",
      "bespoke AI",
      "bespoke AI solutions",
      "build vs buy AI",
      "build vs buy software",
      "off-the-shelf AI tools",
      "custom AI workflow",
    ],
    summary:
      "Buy a ready-made AI tool when your task is common and the tool can handle your real cases. Choose a custom AI solution when your rules, data sources or approval steps are specific to your company. Most mid-sized companies do best with a mix: bought components, connected by a thin custom layer that holds their own rules.",
    answerBox: {
      heading: "Should you build or buy an AI solution?",
      paragraphs: [
        "Test a ready-made tool on 30 real cases first. If it handles most of them and the rest are easy to pass to a person, buy it. If it fails on the cases that matter most, look at why. The reason usually shows which small part needs to be custom.",
      ],
      bullets: [
        "Buy: common task, one system, small consequences.",
        "Combine: several systems, your own rules, a person who approves.",
        "Build from scratch: rare, and only when the software is part of what you sell.",
      ],
    },
    reviewer,
    editorialNote:
      "Written by SmartCore Technologies, which builds custom workflows from existing tools. The example is illustrative and does not describe client work.",
    takeaways: [
      "A custom AI solution rarely means training a model. It usually means connecting existing tools and adding your own rules.",
      "MIT research reported by Fortune found that bought or partner-built AI succeeded far more often than purely internal builds.",
      "Test with real cases before deciding. A feature list cannot tell you how a tool handles your exceptions.",
      "Every custom solution needs an owner, a test set and time for maintenance.",
    ],
    sections: [
      {
        heading: "What is a custom AI solution?",
        paragraphs: [
          "A custom AI solution is a system built around one company's process, data and rules. In most cases nobody trains a new model. The builder takes an existing model, connects it to the systems you use, and adds the rules, checks and approval steps your process needs.",
          "There are three levels, and they differ greatly in effort. People often ask for the third when the second would do.",
        ],
        table: {
          columns: ["Level", "What it means", "Typical use"],
          rows: [
            ["Configured tool", "A ready-made product with your settings", "Suggested replies inside your helpdesk"],
            ["Custom workflow", "Existing tools and models, connected with your rules and review steps", "Reading orders from email and checking them against stock"],
            ["Custom software", "Your own application, sometimes with your own model", "AI features in a product you sell"],
          ],
        },
      },
      {
        heading: "What the evidence says about build vs buy",
        paragraphs: [
          "MIT's Project NANDA studied generative AI projects in 2025. According to Fortune's report, tools bought from specialist vendors and partnerships succeeded about 67 per cent of the time, and internal builds only a third as often. The sample was modest and companies were reluctant to share failures, so treat the figures as a direction.",
          "The lesson is about focus. A vendor or partner has already solved the common problems, and your team can spend its time on the part that is really yours. Anthropic gives similar advice to people who build with AI models: find the simplest solution that works, and add complexity only when it is needed.",
        ],
      },
      {
        heading: "Build vs buy: a decision table",
        paragraphs: [
          "Answer these for one process. If most answers fall in the middle column, buy. If two or more fall on the right, plan for a custom layer.",
        ],
        table: {
          columns: ["Question", "Points to buying", "Points to a custom layer"],
          rows: [
            ["How common is the task?", "Every company does it", "It follows rules only you have"],
            ["Where is the data?", "In one system the tool supports", "In several systems, files or inboxes"],
            ["Who decides what is correct?", "The tool's standard settings are fine", "Your own categories, limits and approvals"],
            ["What does a mistake cost?", "Someone corrects it in seconds", "Money, a customer or a legal problem"],
            ["Do you need to show why?", "No", "Yes, with a link to the source"],
            ["Who will look after it?", "The vendor", "A named person on your side, or a partner"],
          ],
        },
      },
      {
        heading: "When is a ready-made AI tool enough?",
        paragraphs: [
          "Check the software you already have first. Helpdesks, finance systems and office suites now include AI features, and they already have access to your data. The guide to [AI automation tools](/insights/ai-workflow-automation-tools) explains the main types.",
        ],
        bullets: [
          "The task stays inside one app, such as summaries, suggested replies or meeting notes.",
          "People can see and correct the result before it matters.",
          "You can accept the tool's way of working and change your process a little.",
          "You can export your data and leave.",
        ],
      },
      {
        heading: "What a custom AI workflow is made of",
        paragraphs: [
          "Most parts are bought. The custom work is concentrated in the rules, the review step and the tests, and those are the parts to keep under your control.",
        ],
        table: {
          columns: ["Part", "Usually bought or custom", "What to keep in your own hands"],
          rows: [
            ["AI model", "Bought, by usage", "The freedom to switch provider"],
            ["Workflow platform", "Bought, for example n8n, Make or Power Automate", "The account and the workflow files"],
            ["Connections to your systems", "Mostly ready-made", "Access rights"],
            ["Rules and categories", "Custom", "A written version that your team can change"],
            ["Review step", "Custom, often inside Slack, email or your helpdesk", "Who approves what"],
            ["Test cases", "Custom", "All of them. They let you compare any new tool or model"],
          ],
        },
      },
      {
        heading: "Example: the same process, bought and then extended",
        paragraphs: [
          "This example is illustrative. A distributor buys an invoice tool. It reads most supplier invoices correctly. The rest come from suppliers who bill several deliveries on one invoice, which the tool cannot match to purchase orders.",
          "The company keeps the tool and adds a small workflow behind it. The workflow compares each line with the deliveries, passes the clear matches and sends the others to finance with the difference highlighted. The reading is bought. The matching rule is custom, because it is the only part that is specific to this company.",
        ],
      },
      {
        heading: "The costs people forget",
        paragraphs: [
          "The build is the visible cost. The items below continue after launch, for bought and custom solutions alike. Ask for them in writing before you compare options.",
        ],
        bullets: [
          "AI usage, which grows with volume and with long documents.",
          "Review time. Someone has to check the cases that stop, and [human review](/insights/human-in-the-loop-ai) needs planning.",
          "Changes: a new supplier, a new product type, a new rule.",
          "Model updates. When a provider changes or retires a model, run your test cases again.",
          "Leaving: moving your data, rules and history to something else.",
        ],
      },
      {
        heading: "How to decide in two weeks",
        paragraphs: ["You can answer build vs buy for one process quickly if you test instead of comparing feature lists."],
        bullets: [
          "Days 1 to 3: collect 30 real cases with the correct result, including at least ten difficult ones.",
          "Days 4 to 7: run them through one or two ready-made tools. Record what fails and why.",
          "Days 8 to 9: sort the failures. Settings, missing data and your own rules need different fixes.",
          "Day 10: choose. Buy, buy and add a layer, fix the data first, or leave it manual.",
        ],
      },
      {
        heading: "Where to get help",
        paragraphs: [
          "If you are unsure about the process itself, talk to an [AI consultant](/insights/ai-automation-consultant-us-uk-operations-teams). If the process is clear and you need it built, see how to choose an [AI automation agency](/insights/ai-automation-agency-vs-consultant). SmartCore runs the test above as part of a [workflow audit](/ai-workflow-automation#process), and we say so when a tool you already own is enough.",
        ],
      },
    ],
    faq: [
      {
        question: "What are custom AI solutions?",
        answer:
          "They are AI systems built around one company's process, data and rules. Most use existing models and tools, with a custom layer for rules, checks and approvals.",
      },
      {
        question: "Is it better to build or buy AI?",
        answer:
          "Buy when the task is common and the tool handles your real cases. Add a custom layer when your rules, data sources or approvals are specific to you. Building everything from scratch rarely makes sense outside software companies.",
      },
      {
        question: "Do we need to train our own AI model?",
        answer:
          "Rarely. Existing models can read documents, sort messages and draft text with clear instructions and good examples. Consider your own model only when tests show that existing ones fail on your data.",
      },
      {
        question: "Who owns a custom AI solution?",
        answer:
          "That depends on the contract, so agree it before the work starts. You should own the workflow files, rules, prompts, test cases and documentation, and the accounts should be in your name.",
      },
      {
        question: "How long does a custom AI workflow take to build?",
        answer:
          "A narrow workflow for one process can usually be tested on real data within several weeks. The time depends mostly on access to systems and on how quickly your team can review results.",
      },
    ],
    sources: [sources.fortuneMitNanda, sources.anthropicAgents],
    related: [
      "ai-workflow-automation-tools",
      "zapier-make-n8n-vs-custom-ai-automation",
      "ai-automation-agency-vs-consultant",
      "ai-agents-for-business",
    ],
  },
]
