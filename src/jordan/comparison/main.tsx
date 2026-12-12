import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { JordanHeader } from '../JordanHeader'
import { DraftingPlate, type PlateTreatment } from '../practice-art/DraftingPlate'
import { practicePlates } from '../practice-art/plates'
import { homeUrl } from '../site'
import '../shared/fonts.css'
import '../shared/tokens.css'
import '../shared/site-shell.css'
import './comparison.css'

const samples: { label: string; treatment: PlateTreatment; large?: boolean }[] = [
  { label: 'Fine hatch', treatment: 'current' },
  { label: 'Wider hatch', treatment: 'wide-hatch' },
  { label: 'Tonal fill', treatment: 'tonal' },
  { label: 'Larger original', treatment: 'current', large: true },
]

function IllustrationComparison() {
  return <div className="cd-gallery plate-comparison" id="top" tabIndex={-1}>
    <a className="cd-skip" href="#main">Skip to illustrations</a>
    <JordanHeader />
    <main className="comparison-sheet" id="main" tabIndex={-1}>
      <header className="comparison-intro">
        <a href={`${homeUrl}#what-i-do`}><span aria-hidden="true">← </span>What I do</a>
        <h1>Illustration comparison</h1>
        <p>The first three samples are 222 px wide. The larger original is up to 384 px wide.</p>
      </header>
      {Object.entries(practicePlates).map(([id, { title, plate: Plate, projections }]) => (
        <section key={id} className="comparison-row" aria-labelledby={id}>
          <h2 id={id}>{title}</h2>
          <div className="comparison-samples">
            {samples.map(({ label, treatment, large }) => (
              <figure key={label} className={large ? 'comparison-large' : undefined}>
                <figcaption>{label}</figcaption>
                <DraftingPlate projections={projections} treatment={treatment}><Plate /></DraftingPlate>
              </figure>
            ))}
          </div>
        </section>
      ))}
    </main>
  </div>
}

createRoot(document.getElementById('root')!).render(<StrictMode><IllustrationComparison /></StrictMode>)
