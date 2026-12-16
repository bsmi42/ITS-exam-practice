import { useCallback, useState } from 'react'
import { allQuestions, questionsBySubject, subjects } from './data/index.js'
import { loadProgress, saveProgress } from './storage.js'
import Home from './components/Home.jsx'
import Quiz from './components/Quiz.jsx'
import Results from './components/Results.jsx'

function shuffle(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Turn data questions into quiz items with shuffled options.
function prepare(questions, shuffleOrder) {
  const ordered = shuffleOrder ? shuffle(questions) : questions
  return ordered.map((q) => ({
    ...q,
    options: shuffle([q.correct, ...q.wrong]),
  }))
}

export default function App() {
  const [progress, setProgress] = useState(loadProgress)
  // view: { name: 'home' } | { name: 'quiz', session } | { name: 'results', session, answers }
  const [view, setView] = useState({ name: 'home' })

  const update = useCallback((fn) => {
    setProgress((prev) => {
      const next = fn(prev)
      saveProgress(next)
      return next
    })
  }, [])

  const start = useCallback(
    ({ title, questions, subjectId = null, kind = 'subject' }) => {
      const items = prepare(questions, progress.shuffle)
      if (items.length === 0) return
      setView({ name: 'quiz', session: { id: Math.random(), title, subjectId, kind, items, source: questions } })
      window.scrollTo(0, 0)
    },
    [progress.shuffle],
  )

  const startSubject = (id) => {
    const s = subjects.find((x) => x.id === id)
    start({ title: s.title, questions: questionsBySubject[id], subjectId: id })
  }

  const startMistakes = (id = null) => {
    const missed = new Set(progress.missed)
    const pool = (id ? questionsBySubject[id] : allQuestions).filter((q) => missed.has(q.key))
    const s = id && subjects.find((x) => x.id === id)
    start({ title: s ? `${s.title} · mistakes` : 'All my mistakes', questions: pool, subjectId: id, kind: 'mistakes' })
  }

  const startMixed = (count) => {
    start({ title: `Mixed exam · ${count} questions`, questions: shuffle(allQuestions).slice(0, count), kind: 'mixed' })
  }

  const finish = (answers) => {
    const { session } = view
    const correctKeys = answers.filter((a) => a.correct).map((a) => a.key)
    const wrongKeys = answers.filter((a) => !a.correct).map((a) => a.key)
    const score = answers.length ? correctKeys.length / answers.length : 0

    update((prev) => {
      const missed = new Set(prev.missed)
      correctKeys.forEach((k) => missed.delete(k))
      wrongKeys.forEach((k) => missed.add(k))
      const subjectsProgress = { ...prev.subjects }
      // Best score only counts full runs through a subject.
      if (session.kind === 'subject' && session.subjectId && answers.length === session.items.length) {
        const old = subjectsProgress[session.subjectId] || { best: 0, attempts: 0 }
        subjectsProgress[session.subjectId] = {
          best: Math.max(old.best, score),
          attempts: old.attempts + 1,
        }
      }
      return { ...prev, missed: [...missed], subjects: subjectsProgress }
    })
    setView({ name: 'results', session, answers })
    window.scrollTo(0, 0)
  }

  const goHome = () => {
    setView({ name: 'home' })
    window.scrollTo(0, 0)
  }

  return (
    <div className="app">
      <header className="topbar">
        <button className="brand" onClick={goHome} aria-label="Back to subjects">
          <span className="brand-mark" aria-hidden="true">🔐</span>
          <span>
            <strong>SEC26 Quiz</strong>
            <small>Introduction to Security · ITU</small>
          </span>
        </button>
        {view.name !== 'home' && (
          <button className="btn ghost" onClick={goHome}>
            ← Subjects
          </button>
        )}
      </header>

      <main>
        {view.name === 'home' && (
          <Home
            progress={progress}
            onStartSubject={startSubject}
            onStartMistakes={startMistakes}
            onStartMixed={startMixed}
            onToggleShuffle={() => update((p) => ({ ...p, shuffle: !p.shuffle }))}
            onReset={() => update(() => ({ subjects: {}, missed: [], shuffle: progress.shuffle }))}
          />
        )}
        {view.name === 'quiz' && (
          <Quiz key={view.session.id} session={view.session} onFinish={finish} onQuit={goHome} />
        )}
        {view.name === 'results' && (
          <Results
            session={view.session}
            answers={view.answers}
            onRetry={() => start({ ...view.session, questions: view.session.source })}
            onRetryWrong={() => {
              const wrong = new Set(view.answers.filter((a) => !a.correct).map((a) => a.key))
              start({
                title: `${view.session.title.replace(/ · retry$/, '')} · retry`,
                questions: view.session.source.filter((q) => wrong.has(q.key)),
                subjectId: view.session.subjectId,
                kind: 'mistakes',
              })
            }}
            onHome={goHome}
          />
        )}
      </main>

      <footer className="footer">
        Questions are based on the course slides and the in-lecture Menti quizzes. Progress is stored only in this browser.
      </footer>
    </div>
  )
}
