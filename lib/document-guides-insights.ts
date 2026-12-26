import type { Insight, InsightReviewer } from "@/lib/insights"

const sources = {
  hmrcEInvoicing: {
    title: "HMRC: Roadmap for e-invoicing implementation (October 2026)",
    url: "https://www.gov.uk/government/publications/e-invoicing-implementation-roadmap/roadmap-for-e-invoicing-implementation",
  },
  ukFinanceFraud: {
    title: "UK Finance: Annual Fraud Report 2026",
    url: "https://www.ukfinance.org.uk/policy-and-guidance/reports-and-publications/annual-fraud-report-2026",
  },
  microsoftMatching: {
    title: "Microsoft Learn: Accounts payable invoice matching overview",
    url: "https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/accounts-payable-invoice-matching",
  },
  googleCustomExtractor: {
    title: "Google Cloud: Document AI custom extractor with generative AI",
    url: "https://docs.cloud.google.com/document-ai/docs/ce-with-genai",
  },
  claudePdfSupport: {
    title: "Claude Docs: PDF support",
    url: "https://platform.claude.com/docs/en/build-with-claude/pdf-support",
  },
  azureDocumentIntelligence: {
    title: "Microsoft Azure: Document Intelligence",
    url: "https://learn.microsoft.com/en-us/azure/ai-services/document-intelligence/overview",
  },
  awsTextract: {
    title: "AWS: Amazon Textract",
    url: "https://aws.amazon.com/textract/",
  },
}

const reviewer: InsightReviewer = {
  name: "SmartCore Technologies editorial review",
  affiliation: "SmartCore Technologies",
}

export const documentGuidesInsights: Insight[] = [
  {
    slug: "invoice-processing-automation",
    title: "Invoice Processing Automation: Start With the Checks, Not the Scanner",
    seoTitle: "Invoice Processing Automation: Where To Start",
    description:
      "Why invoice processing automation should start with checks and exceptions, which steps AI can take over, and how to prepare for UK e-invoicing in 2029.",
    seoDescription:
      "Invoice processing automation works best when you fix the checks first. See why invoices get stuck, what to automate and what people decide.",
    category: "Automation Example",
    publishedAt: "2026-07-26",
    updatedAt: "2026-12-26",
    targetQuery: "invoice processing automation",
    searchIntent: "Commercial Investigation",
    keywords: [
      "invoice processing automation",
      "automated invoice processing",
      "accounts payable automation",
      "AP automation",
      "invoice automation",
      "AI invoice processing",
      "invoice processing automation software",
      "automated invoice processing system",
      "invoice data extraction",
      "invoice validation",
      "e-invoicing UK",
    ],
    summary:
      "An invoice can match the order perfectly and still send your money to a criminal. Reading the invoice is the easy part of the job. The checks that follow decide whether you pay the right amount, once, to the right account. Start your automation there.",
    answerBox: {
      heading: "What is invoice processing automation?",
      paragraphs: [
        "It is a workflow that collects supplier invoices, reads the details, checks them against your records, sends problems to the right person and passes approved invoices to your finance system.",
      ],
      bullets: [
        "Automate first: checks for duplicates, totals, orders and receipts.",
        "Let AI do: reading, and explaining what does not match.",
        "Keep with people: exceptions, new suppliers and any change of bank details.",
      ],
    },
    reviewer,
    editorialNote:
      "Written by SmartCore Technologies as a guide for finance and operations teams. Examples are illustrative.",
    takeaways: [
      "If invoices wait for approval, faster reading will not help. Find out where they stop first.",
      "Fixed rules should do the checking. They give the same answer every time and are easy to explain to an auditor.",
      "From April 2029, VAT invoices between UK businesses will have to arrive as structured data, unless exempt. The checks will still be needed.",
      "Measure the share of invoices that pass without help. It shows progress better than the number of invoices scanned.",
    ],
    sections: [
      {
        heading: "Where do your invoices get stuck?",
        paragraphs: [
          "Before you compare software, take the last 50 invoices that were paid late and write down where each one waited. The answer usually falls into one of these groups, and most of them have nothing to do with reading.",
        ],
        table: {
          columns: ["What you see", "Likely cause", "Fix this first"],
          rows: [
            ["Invoices wait days for approval", "Nobody knows who should approve them", "Name an approver for each supplier or cost type"],
            ["Finance keeps asking what an invoice is for", "No order number on the invoice", "Ask suppliers to include it, and return invoices without one"],
            ["The amount never agrees with the order", "Late price changes or unrecorded deliveries", "Update orders and record receipts on the day"],
            ["The same invoice is paid twice", "Copies arrive by email and by post", "Use one inbox and an automatic duplicate check"],
            ["People spend hours retyping", "PDFs in many layouts", "This is where AI reading helps"],
          ],
        },
      },
      {
        heading: "Why reading is the wrong place to start",
        paragraphs: [
          "Most product demos show a PDF turning into neat fields. It looks impressive, and it solves the part of the work that is getting easier every year. If the checks behind it are weak, you only get wrong invoices into your system faster.",
          "There is one exception. If your team really spends most of its time retyping and the rest of the process runs well, start with reading. Measure it for a week before you decide.",
        ],
      },
      {
        heading: "Five checks to automate first",
        paragraphs: [
          "These checks need rules, not AI. Many finance systems already include some of them, so look at your settings before you buy anything.",
        ],
        table: {
          columns: ["Check", "Rule", "Stop the invoice when"],
          rows: [
            ["Required details", "Supplier, number, date, tax and total are present", "Anything is missing"],
            ["Duplicate", "Compare supplier, number, date and amount with past invoices", "Three of the four are the same"],
            ["Arithmetic", "Lines, tax and total add up", "The difference is more than rounding"],
            ["Order and receipt", "Compare quantity and price using [3-way matching](/insights/3-way-matching)", "You are charged for more than you ordered or received"],
            ["Bank details", "Compare with the supplier record", "Anything has changed"],
          ],
        },
      },
      {
        heading: "The check that protects the most money",
        paragraphs: [
          "Treat a change of bank details as a separate process. Criminals pose as a real supplier and send a real-looking invoice with a new account number. Every other check can pass.",
          "UK Finance reports that businesses carried 68 per cent of the losses from invoice and mandate scams in 2025. Call the supplier on a number you already have, never the one on the invoice, and have a second person confirm the change.",
        ],
      },
      {
        heading: "What AI should read, and what it should not decide",
        paragraphs: [
          "AI earns its place where information is messy. Tools such as Azure Document Intelligence and Amazon Textract read common invoice layouts, and general AI models can handle unusual ones. The decision to pay is a different kind of task.",
        ],
        table: {
          columns: ["Task", "Who should do it"],
          rows: [
            ["Read fields from a PDF or a scan", "AI, showing where each value was found"],
            ["Match differently worded lines to the order", "AI suggests, and a person confirms the first time"],
            ["Suggest a cost code", "AI, based on past invoices from the same supplier"],
            ["Check totals, duplicates and quantities", "Fixed rules"],
            ["Explain why an invoice stopped", "AI, in one or two sentences"],
            ["Approve an exception or a new supplier", "A person"],
          ],
        },
      },
      {
        heading: "What a person should see when an invoice stops",
        paragraphs: [
          "A good exception screen saves more time than a better scanner. The person should be able to decide without opening three other systems. Our guide to [human in the loop AI](/insights/human-in-the-loop-ai) explains how to keep these checks honest.",
        ],
        table: {
          columns: ["On the screen", "Example"],
          rows: [
            ["The reason, in plain words", "Charged for 44 pairs, but 40 were ordered and received"],
            ["The evidence", "The invoice line next to the order and the delivery record"],
            ["What the difference is worth", "10 per cent of this line"],
            ["Possible actions", "Ask for a credit note, approve with a reason, or return the invoice"],
            ["Who owns it", "The buyer, with a date"],
          ],
        },
      },
      {
        heading: "Where this fits in accounts payable automation",
        paragraphs: [
          "Accounts payable (AP) automation covers the whole path from receiving an invoice to recording the payment. You do not need to automate all of it at once. Many teams get the largest gain from the second stage.",
        ],
        table: {
          columns: ["Stage", "What can be automated", "What stays with people"],
          rows: [
            ["Receive", "Collect invoices in one place and read them", "Unreadable documents"],
            ["Check", "The five checks above", "Differences above your limit"],
            ["Approve", "Send each invoice to the right person and remind them", "The approval itself"],
            ["Pay and record", "Prepare the payment run and post to the ledger", "Payment release and bank details"],
          ],
        },
      },
      {
        heading: "Invoice software or your own workflow?",
        paragraphs: [
          "Invoice processing automation software is a good choice when your suppliers, approvals and finance system are fairly standard. Build a small workflow around it when the rules are specific to your company. The guide to [custom AI solutions](/insights/ai-automation-consulting-tool-or-custom-workflow) shows how to test this in two weeks.",
        ],
        table: {
          columns: ["Your situation", "Start with"],
          rows: [
            ["One finance system and simple approvals", "The invoice features you already have"],
            ["Many layouts, standard checks", "Invoice processing software that connects to your finance system"],
            ["Several deliveries per invoice, special prices or several systems", "Software for reading, with your own checks behind it"],
          ],
        },
      },
      {
        heading: "What UK e-invoicing changes from 2029",
        paragraphs: [
          "HMRC's roadmap, published in October 2026, sets 1 April 2029 as the start date. From then, VAT invoices between VAT-registered businesses must be structured e-invoices, unless an exemption applies. The UK will use the Peppol network. A PDF does not count.",
          "A project built only around reading PDFs therefore has a limited life. A project built around checks does not, because a structured invoice can still charge for goods that never arrived. Ask your software vendor about Peppol before you sign a long contract.",
        ],
      },
      {
        heading: "A six-week plan",
        paragraphs: [
          "Choose one group of suppliers that sends many similar invoices. SmartCore runs this as a [workflow audit followed by a pilot](/ai-workflow-automation#process) on your own invoices.",
        ],
        table: {
          columns: ["Week", "What to do", "Result"],
          rows: [
            ["1", "Record where 50 late invoices got stuck", "The real cause"],
            ["2", "Fix the most common cause by hand, and clean the supplier records", "Fewer problems before any software"],
            ["3 to 4", "Set up the five checks and the exception screen", "Invoices that stop for a clear reason"],
            ["5", "Add AI reading and compare it with your own entries", "Known accuracy for each field"],
            ["6", "Compare with week 1", "A decision to extend, adjust or stop"],
          ],
        },
      },
      {
        heading: "How to tell that it works",
        paragraphs: ["Compare each figure with your starting point, as a percentage. Five measures are enough."],
        bullets: [
          "Share of invoices that pass every check without help.",
          "Share that stop, by reason.",
          "Time from receipt to approval.",
          "Values that people had to correct after reading.",
          "Duplicates and overcharges found before payment.",
        ],
      },
    ],
    faq: [
      {
        question: "What is automated invoice processing?",
        answer:
          "It is the use of software to collect, read, check and route supplier invoices. People deal with the invoices that fail a check and approve payments.",
      },
      {
        question: "What is the difference between invoice processing and accounts payable automation?",
        answer:
          "Invoice processing covers receiving, reading and checking an invoice. Accounts payable automation also includes approval, payment and recording.",
      },
      {
        question: "What are the benefits of automated invoice processing?",
        answer:
          "Less retyping, fewer duplicate or wrong payments, faster approval and a clear record of who decided what. The size of the benefit depends on where your invoices get stuck today.",
      },
      {
        question: "Can invoices be approved automatically?",
        answer:
          "Invoices that match an order and a receipt within your limits can move on without a manual check, once the rules have proved reliable. Keep people on exceptions, new suppliers and bank detail changes.",
      },
      {
        question: "Does a PDF count as an e-invoice in the UK?",
        answer:
          "No. HMRC says that PDFs, word-processed documents and images do not count, because an e-invoice must carry structured data that a finance system can process.",
      },
      {
        question: "Which invoices should we automate first?",
        answer:
          "Choose suppliers that send many similar invoices for goods you order with a purchase order. The checks are clear and you will see a result quickly.",
      },
    ],
    sources: [
      sources.hmrcEInvoicing,
      sources.ukFinanceFraud,
      sources.microsoftMatching,
      sources.azureDocumentIntelligence,
      sources.awsTextract,
    ],
    related: [
      "3-way-matching",
      "document-processing-data-extraction-automation",
      "human-in-the-loop-ai",
      "how-to-know-if-a-workflow-is-worth-automating",
    ],
  },
  {
    slug: "document-processing-data-extraction-automation",
    title: "Intelligent Document Processing: How To Trust What AI Reads",
    seoTitle: "Intelligent Document Processing (IDP) Guide",
    description:
      "Why proof matters more than reading in intelligent document processing, how IDP differs from OCR, and how to test a document workflow before you rely on it.",
    seoDescription:
      "Intelligent document processing explained: how IDP differs from OCR, why AI can return believable wrong values, and how to ask for proof and test it.",
    category: "Automation Example",
    publishedAt: "2026-07-23",
    updatedAt: "2026-12-26",
    targetQuery: "intelligent document processing",
    searchIntent: "Commercial Investigation",
    keywords: [
      "intelligent document processing",
      "IDP automation",
      "IDP vs OCR",
      "AI document processing",
      "AI OCR",
      "AI data extraction",
      "AI document extraction",
      "automated data extraction",
      "document processing automation",
      "PDF data extraction",
    ],
    summary:
      "Current AI models can read almost any page you give them. They can also return a neat, believable number that is not on it. That is why the hard part of document work has moved from reading to proof. A useful system shows where every value came from, and leaves the field empty when it cannot.",
    answerBox: {
      heading: "What is intelligent document processing?",
      paragraphs: [
        "Intelligent document processing (IDP) reads business documents, finds the values you need, checks them against your rules and sends unclear cases to a person. The result is a record you can use, with a link back to the page.",
      ],
      bullets: [
        "OCR turns an image into text.",
        "IDP decides what the text means and whether it can be trusted.",
        "Start with one type of document that arrives every week.",
      ],
    },
    reviewer,
    editorialNote:
      "Written by SmartCore Technologies as a guide for teams that handle contracts, certificates, forms and supplier documents. Examples are illustrative.",
    takeaways: [
      "A missing value is easy to notice. A wrong value that looks right is the expensive one.",
      "Ask for the page and the exact words behind every value.",
      "Measure errors by field. A good average can hide a bad expiry date.",
      "Choose the reading method by your documents, not by the newest model.",
    ],
    sections: [
      {
        heading: "Is document work really your bottleneck?",
        paragraphs: [
          "Teams often ask for document AI when the delay is somewhere else. Look at the symptom first.",
        ],
        table: {
          columns: ["What you see", "Likely cause", "What helps"],
          rows: [
            ["People copy the same fields all day", "Repeated documents with no connection between systems", "Document processing is a good fit"],
            ["Files wait because something is missing", "Nobody checks completeness when they arrive", "A checklist at the point of upload"],
            ["Two people read the same page and disagree", "No agreed definition of the field", "Write the definition first"],
            ["Nobody can find the latest version", "Files are stored in many places", "One location and clear names"],
            ["Each document needs expert judgement", "The work is a decision, not data entry", "AI can prepare a summary, and the expert decides"],
          ],
        },
      },
      {
        heading: "The error that looks like a correct answer",
        paragraphs: [
          "Older tools failed in a visible way. They returned broken characters or nothing at all. A language model tends to fail politely: it gives you a clean value in the right format. These are the errors to plan for.",
        ],
        table: {
          columns: ["Error", "Example", "How to catch it"],
          rows: [
            ["Invented value", "An expiry date on a certificate that has none", "Require the exact text from the page"],
            ["Right value, wrong field", "The issue date is returned as the expiry date", "Rule: expiry must be later than issue"],
            ["Wrong copy", "Values come from an older version in the same file", "Record the page and the document date"],
            ["Silent correction", "A misspelled company name is 'fixed'", "Compare with the supplier record and show both"],
            ["Unit mix-up", "Kilograms are read as pounds", "Ask for the unit as its own field"],
          ],
        },
      },
      {
        heading: "IDP vs OCR vs document AI",
        paragraphs: [
          "Vendors use these terms freely. The useful question is what happens after the text has been read.",
        ],
        table: {
          columns: ["Term", "What it gives you", "What is still missing"],
          rows: [
            ["OCR", "Text from a scan or photo", "Which text is the invoice number"],
            ["Document AI", "Fields and tables from a page", "Whether the values are right for your business"],
            ["Intelligent document processing", "Checked values, exceptions and a finished record", "A person for the unclear cases"],
          ],
        },
      },
      {
        heading: "Ask for proof with every value",
        paragraphs: [
          "Proof turns checking from a search into a glance. Store it together with the value, so that anyone can see later why the system accepted it. Here is an illustrative record for a supplier's insurance certificate.",
        ],
        table: {
          columns: ["Field", "Value", "Proof", "Status"],
          rows: [
            ["Company", "Northgate Packaging Ltd", "Page 1: 'Insured: Northgate Packaging Ltd'", "Matches the supplier record"],
            ["Cover ends", "30 June 2027", "Page 1: 'Period to 30/06/2027'", "Later than today, accepted"],
            ["Cover amount", "Empty", "Not found", "Sent to a person"],
            ["Policy number", "NP-20814", "Page 2, and a different number on page 1", "Conflict, sent to a person"],
          ],
        },
      },
      {
        heading: "Which reading method fits your documents?",
        paragraphs: [
          "Current AI models look at the page as well as the text, so tables and layout help them. Claude, for example, receives a PDF as a combination of text and images. Setup is shorter than it used to be too: Google's custom extractor can start from a list of fields with no training documents.",
          "Google rates that option as medium accuracy. It recommends 5 to 10 examples for a better result, and 10 to 50 or more for the highest. Even with modern tools, a handful of good examples is worth the effort.",
        ],
        table: {
          columns: ["Your documents", "Method to try first"],
          rows: [
            ["One fixed form in large volumes", "OCR with a template"],
            ["Common types such as invoices or IDs", "A ready-made service, such as Azure Document Intelligence, Amazon Textract or Google Document AI"],
            ["Many layouts, a few of each", "A general AI model with proof for each value"],
            ["Handwriting or poor scans", "Test before you promise anything, and plan for more review"],
          ],
        },
      },
      {
        heading: "Which documents should you start with?",
        paragraphs: [
          "Pick a type that arrives every week, has fields you can define and has someone who knows what is correct. For supplier invoices, use the guide to [invoice processing automation](/insights/invoice-processing-automation). If the goal is to compare them with orders and deliveries, see [3-way matching](/insights/3-way-matching).",
        ],
        table: {
          columns: ["Document", "Useful fields", "Good first project?"],
          rows: [
            ["Supplier certificates", "Company, type, expiry date", "Yes: few fields and a clear benefit"],
            ["Orders sent as PDF or email", "Customer, items, quantities, delivery date", "Yes, with a person confirming"],
            ["Application and onboarding forms", "Contact details, choices, missing parts", "Yes, if personal data is handled properly"],
            ["Contracts", "Parties, dates, notice period, renewal", "Later: a lawyer still checks the meaning"],
            ["Medical or legal evidence", "Depends on the case", "No: the cost of an error is too high to start here"],
          ],
        },
      },
      {
        heading: "Decide these five things before you build",
        paragraphs: ["One page is enough. Without it, the team will argue about results instead of improving them."],
        bullets: [
          "Fields: the exact meaning of each one, with an example.",
          "Format: dates, currencies and units.",
          "Rules: what makes a value impossible.",
          "Empty fields: which ones may stay empty, and which ones stop the document.",
          "Access: who may see the documents, where they are processed and when they are deleted.",
        ],
      },
      {
        heading: "Some document projects have an end date",
        paragraphs: [
          "From 1 April 2029, VAT invoices between VAT-registered businesses in the UK must be structured e-invoices, unless an exemption applies. They will not need reading.",
          "Contracts, certificates, delivery notes and forms will keep arriving as documents. If invoices are your main case, put more effort into checks and less into reading.",
        ],
      },
      {
        heading: "Test it on 50 documents before you trust it",
        paragraphs: [
          "Collect 50 real documents, including bad scans, missing pages and unusual layouts. Have a person write down the correct values first. Then compare field by field.",
          "Go live with every result checked, and reduce the checks for one field at a time when the numbers allow it. SmartCore does this in a [pilot on your own documents](/ai-workflow-automation#process).",
        ],
        table: {
          columns: ["Measure", "What it tells you"],
          rows: [
            ["Correct values for each field", "Which fields you can rely on"],
            ["Wrong values with proof that looks fine", "The most dangerous case. Read every one"],
            ["Empty fields that should have a value", "Whether the system is too careful"],
            ["Share of documents sent to a person", "How much time you really save"],
            ["Seconds to check one document", "Whether the proof is easy to use"],
          ],
        },
      },
    ],
    faq: [
      {
        question: "What is the difference between IDP and OCR?",
        answer:
          "OCR turns an image into text. IDP also works out what the document is, finds the right values, checks them and sends unclear cases to a person.",
      },
      {
        question: "Is AI OCR accurate enough to use without checking?",
        answer:
          "For some fields on clean documents it can be, but only your own test can show which ones. Check everything at first, then reduce checks for the fields that prove reliable.",
      },
      {
        question: "Can AI read handwriting and poor scans?",
        answer:
          "Often, but results vary a lot between documents. Include your worst examples in the test and expect more cases to need a person.",
      },
      {
        question: "Do we need to train our own model?",
        answer:
          "Usually not. Ready-made services and general AI models cover many documents. A small set of examples improves results, and training makes sense for high volumes of one unusual type.",
      },
      {
        question: "Should extracted data go straight into our systems?",
        answer:
          "Not at first. Send it to a review list or an import file until the errors for each field are known and acceptable.",
      },
      {
        question: "Which documents are best to automate first?",
        answer:
          "Documents that arrive every week, have a few clear fields and can be checked quickly, such as supplier certificates, orders and standard forms.",
      },
    ],
    sources: [
      sources.googleCustomExtractor,
      sources.claudePdfSupport,
      sources.azureDocumentIntelligence,
      sources.awsTextract,
      sources.hmrcEInvoicing,
    ],
    related: [
      "invoice-processing-automation",
      "3-way-matching",
      "human-in-the-loop-ai",
      "how-to-know-if-a-workflow-is-worth-automating",
    ],
  },
]
