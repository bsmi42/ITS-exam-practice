export default function Results({ session, answers, onRetry, onRetryWrong, onHome }) {
  const correct = answers.filter((a) => a.correct).length
  const total = answers.length
  const pct = total ? Math.round((correct / total) * 100) : 0
  const wrong = answers.filter((a) => !a.correct)
  const verdict =
    pct === 100 ? 'Perfect score!' : pct >= 80 ? 'Great job!' : pct >= 50 ? 'Getting there. Review the mistakes below.' : 'Worth another round. Read the explanations below.'

  return (
    <div className="results">
      <section className="card score-card">
        <div className={`score-ring ${pct >= 80 ? 'good' : pct >= 50 ? 'ok' : 'bad'}`} style={{ '--p': pct }}>
          <span>{pct}%</span>
        </div>
        <div>
          <p className="muted small">{session.title}</p>
          <h1>
            {correct} / {total} correct
          </h1>
          <p>{verdict}</p>
          <div className="row">
            <button className="btn primary" onClick={onRetry}>
              Retry all
            </button>
            {wrong.length > 0 && (
              <button className="btn" onClick={onRetryWrong}>
                Retry the {wrong.length} wrong
              </button>
            )}
            <button className="btn ghost" onClick={onHome}>
              Back to subjects
            </button>
          </div>
        </div>
      </section>

      {wrong.length > 0 && (
        <section>
          <h2>Review your mistakes</h2>
          <ul className="review">
            {wrong.map((a) => (
              <li key={a.key} className="card">
                {session.kind !== 'subject' && <span className="tag">{a.subjectTitle}</span>}
                <p className="q-text">{a.q}</p>
                <p className="your">
                  <span className="label">Your answer</span> {a.chosen}
                </p>
                <p className="right">
                  <span className="label">Correct</span> {a.correctOption}
                </p>
                {a.explain && <p className="muted">{a.explain}</p>}
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  )
}
