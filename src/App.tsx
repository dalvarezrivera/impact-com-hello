import { useEffect, useMemo, useState } from 'react'
import './App.css'

const EMAIL = 'dalvarezrivera@uvic.ca'

const REASONS = [
  {
    title: 'You build the rails of the creator economy',
    body:
      "Affiliates, ambassadors, B2B partners, creators — impact.com sits where attribution, payments, and AI-driven discovery actually meet. That's a rare combination, and the kind of product I'd be proud to ship.",
  },
  {
    title: 'You measure impact, not vanity',
    body:
      "A platform that closes the loop between a click and a payout has to take engineering seriously. Strong typing, observable systems, careful migrations — that's the kind of work I enjoy.",
  },
  {
    title: 'You read the bonus section',
    body:
      "Your job ad asks applicants to build something small and personal. That tells me you optimize for signal over polish. I respect that, so here's mine.",
  },
] as const

const TICKER = ['impact.com', 'partnerships', 'attribution', 'creators', 'B2B', 'AI discovery']

function useTypewriter(words: readonly string[], speed = 90, hold = 1400) {
  const [wordIdx, setWordIdx] = useState(0)
  const [charIdx, setCharIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    const current = words[wordIdx]
    const isDoneTyping = !deleting && charIdx === current.length
    const isDoneDeleting = deleting && charIdx === 0

    if (isDoneTyping) {
      const t = setTimeout(() => setDeleting(true), hold)
      return () => clearTimeout(t)
    }
    if (isDoneDeleting) {
      setDeleting(false)
      setWordIdx((i) => (i + 1) % words.length)
      return
    }

    const t = setTimeout(
      () => setCharIdx((c) => c + (deleting ? -1 : 1)),
      deleting ? speed / 2 : speed,
    )
    return () => clearTimeout(t)
  }, [charIdx, deleting, wordIdx, words, speed, hold])

  return words[wordIdx].slice(0, charIdx)
}

export default function App() {
  const typed = useTypewriter(TICKER)
  const year = useMemo(() => new Date().getFullYear(), [])

  return (
    <main className="page">
      <header className="hero">
        <p className="kicker">A note for the impact.com hiring team</p>
        <h1>
          Hi <span className="grad">impact.com</span> —
          <br />
          I'm applying, and I read the bonus section.
        </h1>
        <p className="lede">
          This site is the bonus. I made it just for you. The typewriter
          below cycles through a few words that I think describe what you do:{' '}
          <span className="typed" aria-live="polite">
            {typed}
            <span className="caret" aria-hidden="true" />
          </span>
        </p>
      </header>

      <section className="card">
        <h2>Why I'd like to work on this</h2>
        <ul className="reasons">
          {REASONS.map((r) => (
            <li key={r.title}>
              <h3>{r.title}</h3>
              <p>{r.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <footer>
        <p>
          Daniel Alvarez · <a href={`mailto:${EMAIL}`}>{EMAIL}</a> · {year}
        </p>
      </footer>
    </main>
  )
}
