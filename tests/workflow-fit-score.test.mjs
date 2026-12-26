import assert from "node:assert/strict"
import { test } from "node:test"
import { fitQuestions, getFitResult, maxFitScore } from "../lib/workflow-fit-score.ts"

const ids = ["frequency", "information", "clarity", "checking", "risk", "value"]

test("there are six questions with three answers each, worth 12 points in total", () => {
  assert.deepEqual(fitQuestions.map((question) => question.id), ids)
  assert.ok(fitQuestions.every((question) => question.answers.length === 3))
  assert.equal(maxFitScore, 12)
})

test("there is no result until every question is answered", () => {
  assert.equal(getFitResult([null, null, null, null, null, null]), null)
  assert.equal(getFitResult([2, 2, 2, 2, 2, null]), null)
  assert.equal(getFitResult([2, 2]), null)
})

test("the three examples in the guide get the published score and advice", () => {
  const invoices = getFitResult([2, 2, 2, 2, 1, 2])
  assert.equal(invoices.score, 11)
  assert.equal(invoices.verdict, "test")

  const report = getFitResult([2, 1, 1, 2, 2, 1])
  assert.equal(report.score, 9)
  assert.equal(report.verdict, "fix")

  const negotiation = getFitResult([0, 1, 0, 1, 0, 2])
  assert.equal(negotiation.score, 4)
  assert.equal(negotiation.verdict, "stop")
})

test("score bands match the table in the guide at their edges", () => {
  const verdictFor = (answers) => getFitResult(answers).verdict
  assert.equal(verdictFor([2, 2, 2, 2, 2, 2]), "test") // 12
  assert.equal(verdictFor([0, 2, 2, 2, 2, 2]), "test") // 10
  assert.equal(verdictFor([0, 1, 2, 2, 2, 2]), "fix") // 9
  assert.equal(verdictFor([1, 1, 1, 1, 1, 2]), "fix") // 7
  assert.equal(verdictFor([1, 1, 1, 1, 1, 1]), "prepare") // 6
  assert.equal(verdictFor([1, 1, 1, 0, 1, 0]), "prepare") // 4
  assert.equal(verdictFor([1, 0, 1, 0, 1, 0]), "leave") // 3
})

test("a zero for clarity or risk stops the project, whatever the total", () => {
  const unclear = getFitResult([2, 2, 0, 2, 2, 2])
  assert.equal(unclear.score, 10)
  assert.equal(unclear.verdict, "stop")
  assert.equal(unclear.weakest.id, "clarity")

  const risky = getFitResult([2, 2, 2, 2, 0, 2])
  assert.equal(risky.verdict, "stop")
  assert.equal(risky.weakest.id, "risk")
})

test("a stopping answer is named before another zero", () => {
  assert.equal(getFitResult([0, 2, 2, 2, 0, 2]).weakest.id, "risk")
})

test("the weakest answer is the lowest one, and a full score has none", () => {
  assert.equal(getFitResult([2, 1, 2, 0, 2, 2]).weakest.id, "checking")
  assert.equal(getFitResult([2, 2, 2, 2, 2, 2]).weakest, null)
})

test("all 729 combinations give a complete result", () => {
  for (let code = 0; code < 3 ** 6; code += 1) {
    const answers = ids.map((_, index) => Math.floor(code / 3 ** index) % 3)
    const result = getFitResult(answers)
    assert.equal(result.score, answers.reduce((sum, points) => sum + points, 0))
    assert.equal(result.verdict === "stop", answers[2] === 0 || answers[4] === 0)
    assert.ok(result.title && result.text && result.stamp)
  }
})
