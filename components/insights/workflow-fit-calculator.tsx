"use client"

import Link from "next/link"
import { useRef, useState } from "react"
import { fitQuestions, getFitResult, maxFitScore, type FitAnswer, type FitPoints, type FitResult } from "@/lib/workflow-fit-score"

const noAnswers: readonly FitAnswer[] = fitQuestions.map(() => null)

export function WorkflowFitCalculator() {
  const firstOptionRef = useRef<HTMLInputElement>(null)
  const [answers, setAnswers] = useState<readonly FitAnswer[]>(noAnswers)
  const answered = answers.filter((answer) => answer !== null).length
  const result = getFitResult(answers)

  const choose = (questionIndex: number, points: FitPoints) =>
    setAnswers((current) => current.map((answer, index) => (index === questionIndex ? points : answer)))

  const restart = () => {
    setAnswers(noAnswers)
    firstOptionRef.current?.focus()
  }

  return (
    <div className="fit" role="group" aria-label="Workflow Fit Score calculator">
      {fitQuestions.map((item, questionIndex) => (
        <fieldset key={item.id}>
          <legend>
            {questionIndex + 1}. {item.question}
          </legend>
          <div className="fit-options">
            {item.answers.map((text, index) => {
              const points = index as FitPoints
              return (
                <label key={text} className="pick">
                  <input
                    type="radio"
                    name={`fit-${item.id}`}
                    value={points}
                    checked={answers[questionIndex] === points}
                    onChange={() => choose(questionIndex, points)}
                    ref={questionIndex === 0 && index === 0 ? firstOptionRef : undefined}
                  />
                  <span>
                    {text}
                    <small>{points === 1 ? "1 point" : `${points} points`}</small>
                  </span>
                </label>
              )
            })}
          </div>
        </fieldset>
      ))}

      <div className="fit-result" role="status">
        {result ? (
          <FitSummary result={result} />
        ) : (
          <p>
            {answered} of {fitQuestions.length} answered. Your score appears here.
          </p>
        )}
      </div>

      {result && (
        <div className="actions">
          <Link className="btn" href="/#contact">
            Discuss this workflow
          </Link>
          <button type="button" className="btn btn-line" onClick={restart}>
            Score another
          </button>
        </div>
      )}
    </div>
  )
}

function FitSummary({ result }: { result: FitResult }) {
  return (
    <>
      <p className="fit-score">
        <strong>{result.score}</strong> out of {maxFitScore}
      </p>
      <p key={result.verdict} className={`stamp ${result.verdict === "stop" ? "stamp-stop" : ""}`} aria-hidden="true">
        {result.stamp}
      </p>
      <h3>{result.title}</h3>
      <p>{result.text}</p>
      {result.weakest && (
        <p>
          <strong>Weakest answer: {result.weakest.question}</strong> {result.weakest.advice}
        </p>
      )}
    </>
  )
}
