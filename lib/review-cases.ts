export interface ReviewCase {
  kind: string
  question: string
  colour: string
  source: { title: string; rows: readonly [string, string][] }
  result: { title: string; rows: readonly [string, string][] }
  isCorrect: boolean
  reason: string
}

/** Invented sample cases. Two contain a mistake that shows only when compared with the source. */
export const reviewCases: readonly ReviewCase[] = [
  {
    kind: "Supplier invoice",
    question: "Can we pay this?",
    colour: "#93c5ea",
    source: { title: "Purchase order", rows: [["Item", "Trail shoe, black"], ["Quantity ordered", "40"], ["Delivered", "40"]] },
    result: { title: "Read from the invoice", rows: [["Item", "Trail shoe, black"], ["Quantity invoiced", "44"], ["Suggested action", "Approve payment"]] },
    isCorrect: false,
    reason: "The invoice charges for 44 pairs, but 40 were ordered and delivered.",
  },
  {
    kind: "Product sheet",
    question: "Can this go live?",
    colour: "#f3a5b4",
    source: { title: "Supplier file", rows: [["Upper", "100% recycled polyester"], ["Sole", "Rubber"], ["Weight", "Not stated"]] },
    result: { title: "Suggested attributes", rows: [["Upper", "Recycled polyester"], ["Sole", "Rubber"], ["Weight", "Left empty, not in source"]] },
    isCorrect: true,
    reason: "Every value matches the source, and the missing weight was left empty.",
  },
  {
    kind: "Support reply",
    question: "Can we send this?",
    colour: "#f7dc62",
    source: { title: "Courier record", rows: [["Status", "Out for delivery"], ["Last scan", "Today, 08:14"], ["Signed for", "No"]] },
    result: { title: "Drafted reply", rows: [["To", "Customer"], ["Message", "Good news, your order was delivered this morning."]] },
    isCorrect: false,
    reason: "The parcel is still out for delivery. The reply says it has arrived.",
  },
]
