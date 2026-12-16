import { useState } from 'react'
import { allQuestions, questionsBySubject, subjects } from '../data/index.js'

export default function Home({ progress, onStartSubject, onStartMistakes, onStartMixed, onToggleShuffle, onReset }) {
  const [mixedCount, setMixedCount] = useState(20)
  const missed = new Set(progress.missed)
  const totalMissed = progress.missed.length
  const completed = subjects.filter((s) => progress.subjects[s.id]).length
  const mentiCount = allQuestions.filter((q) => q.menti).length

  return (
    <div className="home">
      <section className="hero">
        <h1>Practice quizzes</h1>
        <p>
          Multiple-choice questions for every lecture, at the level of the in-lecture Menti quizzes. Pick a subject, answer
          with the mouse or keys <kbd>1</kbd>–<kbd>4</kbd>, and read the explanation after each answer.
        </p>
        <div className="stats">
          <div className="stat">
            <span className="stat-value">{allQuestions.length}</span>
            <span className="stat-label">questions</span>
          </div>
          <div className="stat">
            <span className="stat-value">{subjects.length}</span>
            <span className="stat-label">subjects</span>
          </div>
          <div className="stat">
            <span className="stat-value">
              {completed}/{subjects.length}
            </span>
            <span className="stat-label">subjects attempted</span>
          </div>
          <div className="stat">
            <span className="stat-value">{mentiCount}</span>
            <span className="stat-label">original Menti questions</span>
          </div>
        </div>
      </section>

      <section className="specials">
        <div className="card special">
          <div>
            <h2>Mixed exam</h2>
            <p>Random questions drawn from all subjects.</p>
          </div>
          <div className="row">
            <div className="segmented" role="group" aria-label="Number of questions">
              {[10, 20, 40].map((n) => (
                <button key={n} className={mixedCount === n ? 'on' : ''} onClick={() => setMixedCount(n)} aria-pressed={mixedCount === n}>
                  {n}
                </button>
              ))}
            </div>
            <button className="btn primary" onClick={() => onStartMixed(mixedCount)}>
              Start
            </button>
          </div>
        </div>
        <div className="card special">
          <div>
            <h2>My mistakes</h2>
            <p>
              {totalMissed > 0
                ? `${totalMissed} question${totalMissed === 1 ? '' : 's'} you answered wrong most recently.`
                : 'Questions you get wrong show up here. Answer them right to clear them.'}
            </p>
          </div>
          <div className="row">
            <button className="btn primary" disabled={totalMissed === 0} onClick={() => onStartMistakes()}>
              Practice mistakes
            </button>
          </div>
        </div>
      </section>

      <section>
        <div className="section-head">
          <h2>Subjects</h2>
          <label className="toggle">
            <input type="checkbox" checked={progress.shuffle} onChange={onToggleShuffle} />
            <span>Shuffle question order</span>
          </label>
        </div>
        <div className="grid">
          {subjects.map((s) => {
            const qs = questionsBySubject[s.id]
            const p = progress.subjects[s.id]
            const subjectMissed = qs.filter((q) => missed.has(q.key)).length
            const best = p ? Math.round(p.best * 100) : null
            return (
              <article key={s.id} className="card subject">
                <div className="subject-top">
                  <span className="lecture">Lecture {s.lecture}</span>
                  {best !== null && <span className={`badge ${best >= 80 ? 'good' : best >= 50 ? 'ok' : 'bad'}`}>Best {best}%</span>}
                </div>
                <h3>{s.title}</h3>
                <p className="muted">{s.subtitle}</p>
                <div className="meter" aria-hidden="true">
                  <span style={{ width: `${best ?? 0}%` }} />
                </div>
                <p className="small muted">
                  {qs.length} questions · {qs.filter((q) => q.menti).length} from Menti
                  {p ? ` · ${p.attempts} attempt${p.attempts === 1 ? '' : 's'}` : ''}
                </p>
                <div className="row">
                  <button className="btn primary" onClick={() => onStartSubject(s.id)}>
                    {p ? 'Retake' : 'Start'}
                  </button>
                  {subjectMissed > 0 && (
                    <button className="btn" onClick={() => onStartMistakes(s.id)}>
                      Mistakes ({subjectMissed})
                    </button>
                  )}
                </div>
              </article>
            )
          })}
        </div>
      </section>

      {(completed > 0 || totalMissed > 0) && (
        <div className="reset">
          <button
            className="btn ghost small"
            onClick={() => {
              if (window.confirm('Reset all scores and mistakes?')) onReset()
            }}
          >
            Reset progress
          </button>
        </div>
      )}
    </div>
  )
}
