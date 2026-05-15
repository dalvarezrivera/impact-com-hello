import './App.css'

const EMAIL = 'dalvarezrivera@uvic.ca'

export default function App() {
  const year = new Date().getFullYear()

  return (
    <main className="page">
      <header className="hero">
        <p className="kicker">A note for the impact.com hiring team</p>
        <h1>
          Hi <span className="grad">impact.com</span> —
          <br />
          I'm applying, and I read the bonus section.
        </h1>
      </header>

      <footer>
        <p>
          Daniel Alvarez · <a href={`mailto:${EMAIL}`}>{EMAIL}</a> · {year}
        </p>
      </footer>
    </main>
  )
}
