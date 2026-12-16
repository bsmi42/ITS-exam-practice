import { useCallback, useEffect, useRef, useState } from 'react'

const LETTERS = ['A', 'B', 'C', 'D', 'E', 'F']

export default function Quiz({ session, onFinish, onQuit }) {
  const { items, title, kind } = session
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState(null)
  const [answers, setAnswers] = useState([])
  const nextRef = useRef(null)

  const item = items[index]
  const answered = selected !== null
  const isLast = index === items.length - 1
  const correctSoFar = answers.filter((a) => a.correct).length

  const choose = useCallback(
    (option) => {
      if (answered) return
      setSelected(option)
      setAnswers((prev) => [
        ...prev,
        { key: item.key, q: item.q, chosen: option, correctOption: item.correct, correct: option === item.correct, explain: item.explain, subjectTitle: item.subjectTitle },
      ])
    },
    [answered, item],
  )

  const next = useCallback(() => {
    if (!answered) return
    if (isLast) {
      onFinish(answers)
    } else {
      setIndex((i) => i + 1)
      setSelected(null)
    }
  }, [answered, isLast, answers, onFinish])

  // Move focus to "Next" after answering so Enter/Space continues.
  useEffect(() => {
    if (answered) nextRef.current?.focus()
  }, [answered])

  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const k = e.key.toLowerCase()
      const n = Number(k)
      if (!answered) {
        if (n >= 1 && n <= item.options.length) choose(item.options[n - 1])
        const li = LETTERS.findIndex((l) => l.toLowerCase() === k)
        if (li >= 0 && li < item.options.length) choose(item.options[li])
      } else if (k === 'enter' || k === 'arrowright') {
        // Enter on the focused Next button already triggers click; avoid double-advancing.
        if (document.activeElement !== nextRef.current) {
          e.preventDefault()
          next()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [answered, item, choose, next])

  const pct = ((index + (answered ? 1 : 0)) / items.length) * 100

  return (
    <div className="quiz">
      <div className="quiz-head">
        <div>
          <h1>{title}</h1>
          <p className="muted small">
            Question {index + 1} of {items.length} · {correctSoFar} correct so far
          </p>
        </div>
        <button className="btn ghost small" onClick={() => (answers.length && !window.confirm('Quit this quiz? Your answers will be lost.') ? null : onQuit())}>
          Quit
        </button>
      </div>
      <div className="progress" role="progressbar" aria-valuemin={0} aria-valuemax={items.length} aria-valuenow={index + (answered ? 1 : 0)}>
        <span style={{ width: `${pct}%` }} />
      </div>

      <section className="card question">
        <div className="tags">
          {kind !== 'subject' && <span className="tag">{item.subjectTitle}</span>}
          {item.menti && <span className="tag menti">Menti</span>}
        </div>
        <h2 className="q-text">{item.q}</h2>

        <ol className="options">
          {item.options.map((opt, i) => {
            let state = ''
            if (answered) {
              if (opt === item.correct) state = 'correct'
              else if (opt === selected) state = 'wrong'
              else state = 'dim'
            }
            return (
              <li key={opt}>
                <button className={`option ${state}`} onClick={() => choose(opt)} disabled={answered} aria-label={`Option ${LETTERS[i]}: ${opt}`}>
                  <span className="letter" aria-hidden="true">
                    {state === 'correct' ? '✓' : state === 'wrong' ? '✗' : LETTERS[i]}
                  </span>
                  <span className="opt-text">{opt}</span>
                </button>
              </li>
            )
          })}
        </ol>

        {answered && (
          <div className={`feedback ${selected === item.correct ? 'good' : 'bad'}`} role="status">
            <strong>{selected === item.correct ? 'Correct!' : 'Not quite.'}</strong>
            {selected !== item.correct && (
              <span>
                {' '}
                The answer is <em>{item.correct}</em>.
              </span>
            )}
            {item.explain && <p>{item.explain}</p>}
          </div>
        )}

        <div className="quiz-actions">
          <span className="muted small hint">{answered ? 'Press Enter to continue' : 'Press 1–4 or A–D to answer'}</span>
          <button ref={nextRef} className="btn primary" onClick={next} disabled={!answered}>
            {isLast ? 'See results' : 'Next →'}
          </button>
        </div>
      </section>
    </div>
  )
}
