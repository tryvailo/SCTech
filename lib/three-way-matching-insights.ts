import type { Insight, InsightReviewer } from "@/lib/insights"

const sources = {
  microsoftMatching: {
    title: "Microsoft Learn: Accounts payable invoice matching overview",
    url: "https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/accounts-payable-invoice-matching",
  },
  microsoftPolicies: {
    title: "Microsoft Learn: Three-way matching policies",
    url: "https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/three-way-matching-policies",
  },
  ukFinanceFraud: {
    title: "UK Finance: Annual Fraud Report 2026",
    url: "https://www.ukfinance.org.uk/policy-and-guidance/reports-and-publications/annual-fraud-report-2026",
  },
  hmrcEInvoicing: {
    title: "HMRC: Roadmap for e-invoicing implementation (October 2026)",
    url: "https://www.gov.uk/government/publications/e-invoicing-implementation-roadmap/roadmap-for-e-invoicing-implementation",
  },
}

const reviewer: InsightReviewer = {
  name: "SmartCore Technologies editorial review",
  affiliation: "SmartCore Technologies",
}

export const threeWayMatchingInsights: Insight[] = [
  {
    slug: "3-way-matching",
    title: "3-Way Matching: How It Works and How To Automate It",
    seoTitle: "3-Way Matching: How It Works, With Examples",
    description:
      "What 3-way matching is, how it compares with 2-way and 4-way matching, how to set tolerances, and which parts rules and AI can take over.",
    seoDescription:
      "What is 3-way matching? See how to compare a purchase order, receipt and invoice, with an example, tolerance rules, common mismatches and how to automate it.",
    category: "Guide",
    readingTime: "7 min read",
    publishedAt: "2026-12-23",
    updatedAt: "2026-12-23",
    targetQuery: "3 way matching",
    searchIntent: "Informational",
    keywords: [
      "3 way matching",
      "three way matching",
      "what is 3 way matching",
      "3 way match",
      "2 way matching",
      "4 way matching",
      "invoice matching",
      "PO matching",
      "invoice reconciliation",
      "3 way matching automation",
      "purchase order automation",
    ],
    summary:
      "3-way matching compares three documents before a supplier is paid: the purchase order, the receipt for the goods and the invoice. If the items, quantities and prices agree within limits you have set, the invoice can move to payment. If they do not, a person looks at the difference first.",
    answerBox: {
      heading: "What is 3-way matching?",
      paragraphs: [
        "3-way matching is a check in accounts payable. It answers three questions: did we order this, did we receive it, and does the invoice ask for the right amount? Payment goes ahead only when all three answers agree.",
      ],
      bullets: [
        "Purchase order: what you agreed to buy, and at what price.",
        "Goods receipt: what arrived.",
        "Supplier invoice: what you are asked to pay for.",
      ],
    },
    reviewer,
    editorialNote:
      "Written by SmartCore Technologies as a practical guide for finance and operations teams. The examples are illustrative and do not describe client work.",
    takeaways: [
      "2-way matching checks the price you agreed. 3-way matching also checks that the goods arrived.",
      "Use 3-way matching for physical goods. For rent, subscriptions and most services, a contract check and an approval work better.",
      "Set tolerances in advance, or people will spend their time on differences of a few pence.",
      "Rules should do the comparing. AI helps with reading documents and linking lines that are described differently.",
      "Matching does not check bank details. Treat every change of bank details as a separate risk.",
    ],
    sections: [
      {
        heading: "How 3-way matching works",
        paragraphs: [
          "The check happens after the goods arrive and before the payment is approved. Many finance systems can do it if the order and the receipt are recorded in the same system.",
        ],
        bullets: [
          "The buyer creates a purchase order with items, quantities and prices.",
          "The warehouse or the person who receives the goods records what arrived.",
          "The supplier's invoice comes in and is linked to the order, usually by its number.",
          "The system compares each line: item, quantity and unit price.",
          "Lines within the agreed tolerance pass. The others stop, and someone resolves the difference.",
          "The approved invoice moves to payment, and the record of the check is kept.",
        ],
      },
      {
        heading: "3-way matching example",
        paragraphs: [
          "This example is illustrative. A shop orders 40 pairs of trail shoes and 100 pairs of socks. The invoice total looks reasonable, so a quick glance would miss the problem.",
          "The shoes stop because the supplier has charged for four pairs that nobody ordered or received. The socks stop because 20 pairs have not arrived yet. The laces pass.",
        ],
        table: {
          columns: ["Item", "Ordered and received", "Invoiced", "Result"],
          rows: [
            ["Trail shoes", "40 ordered, 40 received", "44", "Stop: ask the supplier for a corrected invoice"],
            ["Socks", "100 ordered, 80 received", "100", "Stop: pay for 80 now, or wait for the rest"],
            ["Laces", "50 ordered, 50 received", "50", "Pass"],
          ],
        },
      },
      {
        heading: "2-way vs 3-way vs 4-way matching",
        paragraphs: [
          "The number tells you how many things you compare. More checks give more control and take more work, so choose by type of purchase. Microsoft's finance system, for example, lets a company set two-way matching as the default and three-way matching for chosen suppliers or items.",
        ],
        table: {
          columns: ["Type", "What is compared", "Good fit"],
          rows: [
            ["2-way", "Invoice and purchase order", "Low-risk purchases and services with a fixed price"],
            ["3-way", "Invoice, purchase order and receipt", "Stock, equipment and other physical goods"],
            ["4-way", "The same three, plus an inspection or acceptance record", "Goods where quality must be checked, such as parts, food or medicines"],
            ["No order", "Invoice and contract or approval", "Rent, utilities, subscriptions, professional services"],
          ],
        },
      },
      {
        heading: "How to set matching tolerances",
        paragraphs: [
          "A tolerance is the difference you accept without asking anyone. Without one, rounding and small delivery charges stop invoices that nobody would ever question. Set it too wide, and small overcharges pass every month.",
          "Microsoft's documentation has a clear example. With a 5 per cent tolerance on the unit price, an item ordered at 1.00 passes at 1.05 and stops at 1.10. The amounts below are starting points for a discussion with your finance lead.",
        ],
        table: {
          columns: ["What differs", "A sensible starting rule"],
          rows: [
            ["Unit price", "Accept a small percentage, and set a maximum amount per invoice"],
            ["Quantity above what was received", "Always stop"],
            ["Quantity below what was ordered", "Pay for what arrived, and keep the order open"],
            ["Delivery and other charges", "Accept only if they were agreed on the order"],
            ["Tax", "Always check the calculation"],
            ["Total", "Accept rounding differences only"],
          ],
        },
      },
      {
        heading: "Why invoices fail to match",
        paragraphs: [
          "Look at the reasons before you buy software. If most failures come from missing orders or late receipts, a new tool will only show you the same problem faster.",
        ],
        table: {
          columns: ["Reason", "What usually fixes it"],
          rows: [
            ["No purchase order number on the invoice", "Ask suppliers to include it, and return invoices without one"],
            ["Goods arrived, but nobody recorded them", "Record receipts on the day, on a phone or scanner"],
            ["Different names or codes for the same item", "Keep a table that links supplier codes to yours"],
            ["Different units, such as boxes and pieces", "Store the conversion with the item"],
            ["Price changed after the order", "Update the order when the change is agreed"],
            ["One invoice covers several deliveries", "Match by line and delivery note, not by total"],
          ],
        },
      },
      {
        heading: "What to automate with rules, and where AI helps",
        paragraphs: [
          "The comparison itself is arithmetic. A fixed rule does it better than AI, because it always gives the same answer and you can explain it to an auditor. AI is useful before the comparison, when information is messy, and after it, when a person needs a quick explanation.",
          "Our guide to [invoice processing automation](/insights/invoice-processing-automation) covers the steps before and after matching.",
        ],
        table: {
          columns: ["Step", "Best done by", "Why"],
          rows: [
            ["Read a PDF or scanned invoice", "AI, with checks", "Layouts differ between suppliers"],
            ["Link lines with different descriptions", "AI suggests, a person confirms the first time", "'Trail shoe blk 42' and 'Running shoe, black, EU 42' may be the same item"],
            ["Compare quantities, prices and tax", "Rules", "The answer must be exact and repeatable"],
            ["Explain a mismatch and draft an email to the supplier", "AI, a person sends it", "Saves reading time without giving up control"],
            ["Approve an exception", "A person", "Someone must be responsible for the decision"],
            ["Change a supplier's bank details", "A person, using a known phone number", "This is where invoice fraud happens"],
          ],
        },
      },
      {
        heading: "What 3-way matching does not catch",
        paragraphs: [
          "Matching proves that the amount is right. It does not prove that the money goes to the right account. In an invoice scam, a criminal poses as a supplier and says that the bank details have changed. The invoice can match perfectly.",
          "UK Finance reports that 68 per cent of invoice and mandate scam losses in 2025 came from business accounts, and that 48 per cent of all losses to this scam were returned to victims. Confirm every change of bank details by calling a number you already had, never the one on the new invoice.",
        ],
        bullets: [
          "Duplicate invoices: compare supplier, number, date and amount, because a match alone does not reveal a second copy.",
          "Fake orders: the person who creates an order should not be the one who approves the payment.",
          "Agreed but wrong prices: matching checks the invoice against the order, so an error in the order passes.",
        ],
      },
      {
        heading: "3-way matching and invoice reconciliation",
        paragraphs: [
          "The two terms are often mixed up. Matching happens before payment, for one invoice. Invoice reconciliation usually happens at the end of a period and compares many records: your ledger with supplier statements, or payments with invoices.",
          "Good matching makes reconciliation shorter. Most of the differences you would find at month end have already been resolved.",
        ],
      },
      {
        heading: "Will e-invoicing replace matching?",
        paragraphs: [
          "No. From 1 April 2029, VAT invoices between VAT-registered businesses in the UK will have to be structured e-invoices, unless an exemption applies. That removes most of the reading and retyping. A structured invoice can still ask for 44 pairs when 40 arrived.",
          "This makes matching rules a safer investment than document reading. Clean supplier records, item codes and order numbers will be useful both before and after the change.",
        ],
      },
      {
        heading: "How to start",
        paragraphs: [
          "Begin with one group of suppliers that sends many invoices for physical goods. Measure the share of invoices that match without help today. Then fix the most common reason for failure before you add any AI.",
          "SmartCore helps finance and operations teams do this in a [one to two week workflow audit](/ai-workflow-automation#process), followed by a pilot on real invoices with people approving the exceptions.",
        ],
        bullets: [
          "Share of invoices that match the first time.",
          "Share stopped for each reason.",
          "Time from invoice received to approval, compared with before.",
          "Overcharges and duplicates found before payment.",
        ],
      },
    ],
    faq: [
      {
        question: "What are the three documents in 3-way matching?",
        answer:
          "The purchase order, the goods receipt and the supplier invoice. Some companies use a signed delivery note as the receipt.",
      },
      {
        question: "What is the difference between 2-way and 3-way matching?",
        answer:
          "2-way matching compares the invoice with the purchase order. 3-way matching also compares the invoiced quantity with what was received, so you do not pay for goods that never arrived.",
      },
      {
        question: "What happens when a 3-way match fails?",
        answer:
          "The invoice is held. Someone checks the difference and then corrects the order or the receipt, asks the supplier for a new invoice or a credit note, or approves the exception with a reason.",
      },
      {
        question: "Can 3-way matching be automated?",
        answer:
          "Yes. Rules can compare the documents, and AI can read invoices and suggest links between lines. People should still approve exceptions and changes to bank details.",
      },
      {
        question: "Do small businesses need 3-way matching?",
        answer:
          "If you buy stock, yes, at least for larger orders. A simple version is enough: do not approve an invoice until someone has checked it against the order and the delivery note.",
      },
    ],
    sources: [sources.microsoftMatching, sources.microsoftPolicies, sources.ukFinanceFraud, sources.hmrcEInvoicing],
    related: [
      "invoice-processing-automation",
      "document-processing-data-extraction-automation",
      "human-in-the-loop-ai",
      "how-to-know-if-a-workflow-is-worth-automating",
    ],
  },
]
