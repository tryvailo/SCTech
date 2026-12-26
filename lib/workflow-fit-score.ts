export type FitPoints = 0 | 1 | 2
export type FitAnswer = FitPoints | null
export type FitVerdict = "test" | "fix" | "prepare" | "leave" | "stop"

export interface FitQuestion {
  id: string
  question: string
  /** Answer texts in order of points: 0, 1 and 2. */
  answers: readonly [string, string, string]
  /** What to do when this is the weakest answer. */
  advice: string
  /** Zero points here stop the project, whatever the total is. */
  isBlocking?: boolean
}

export interface FitResult {
  score: number
  verdict: FitVerdict
  stamp: string
  title: string
  text: string
  weakest: FitQuestion | null
}

export const fitQuestions: readonly FitQuestion[] = [
  {
    id: "frequency",
    question: "How often does it happen?",
    answers: ["A few times a year", "Every month, or unevenly", "Every week or more"],
    advice: "See if similar tasks can be handled together. If the work stays rare, keep it manual.",
  },
  {
    id: "information",
    question: "Can you get the information it needs?",
    answers: ["It is missing or locked away", "It exists but is messy", "You have real examples ready to use"],
    advice: "Collect 20 recent cases and note what is missing or wrong in each one.",
  },
  {
    id: "clarity",
    question: "Is the right answer clear?",
    answers: ["People disagree", "Mostly clear", "Two people would give the same answer"],
    advice: "Ask two people to do the same three cases. Where they differ, agree on one way.",
    isBlocking: true,
  },
  {
    id: "checking",
    question: "Can someone check the result?",
    answers: ["Errors appear much later", "Some cases can be checked", "Seconds to check, before it is used"],
    advice: "Add a step where a person compares the result with its source before anyone uses it.",
  },
  {
    id: "risk",
    question: "What happens when it is wrong?",
    answers: ["Serious harm, hard to undo", "Costly but repairable", "Easy to correct"],
    advice: "Limit the first version to preparing the work, and let a person take the final step.",
    isBlocking: true,
  },
  {
    id: "value",
    question: "What is it worth?",
    answers: ["Little would change", "Some benefit, not measured", "Clear cost in time, errors or delay"],
    advice: "Measure the time, errors or delay for two weeks before you spend more on it.",
  },
]

export const maxFitScore = fitQuestions.length * 2

const verdictCopy: Record<FitVerdict, Pick<FitResult, "stamp" | "title" | "text">> = {
  test: {
    stamp: "Test it",
    title: "A good candidate",
    text: "Run a small test on past cases first. Then try it on live work, with a person checking every result.",
  },
  fix: {
    stamp: "Fix first",
    title: "Promising, with a weak point",
    text: "Improve the weakest answer, then score the workflow again. A small change may be enough.",
  },
  prepare: {
    stamp: "Not yet",
    title: "The process needs work first",
    text: "Simplify the steps, name an owner or collect better data. Software would only hide these problems.",
  },
  leave: {
    stamp: "Keep manual",
    title: "Not worth automating now",
    text: "Write a short guide for the people who do it, and look at another process.",
  },
  stop: {
    stamp: "Stop",
    title: "Do not automate this yet",
    text: "One answer stops the project, whatever the total is. Resolve it before you go further.",
  },
}

const isAnswered = (answer: FitAnswer): answer is FitPoints => answer !== null

function findWeakest(points: readonly FitPoints[]): FitQuestion | null {
  const blocker = fitQuestions.find((question, index) => question.isBlocking && points[index] === 0)
  if (blocker) return blocker

  const lowest = Math.min(...points)
  return lowest === 2 ? null : fitQuestions[points.findIndex((value) => value === lowest)]
}

function getVerdict(score: number, isStopped: boolean): FitVerdict {
  if (isStopped) return "stop"
  if (score >= 10) return "test"
  if (score >= 7) return "fix"
  if (score >= 4) return "prepare"
  return "leave"
}

/** Returns null until every question has an answer. */
export function getFitResult(answers: readonly FitAnswer[]): FitResult | null {
  const points = answers.filter(isAnswered)
  if (points.length !== fitQuestions.length) return null

  const score = points.reduce<number>((sum, value) => sum + value, 0)
  const isStopped = fitQuestions.some((question, index) => question.isBlocking && points[index] === 0)
  const verdict = getVerdict(score, isStopped)

  return { score, verdict, ...verdictCopy[verdict], weakest: findWeakest(points) }
}
