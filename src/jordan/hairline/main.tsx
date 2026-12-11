import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { JordanHeader } from '../JordanHeader'
import { useTheme } from '../shared/theme'
import '../shared/fonts.css'
import '../shared/tokens.css'
import '../shared/site-shell.css'
import './gallery.css'

const practices = [
  {
    title: 'Brand engineering',
    studies: [
      { slug: 'swatch-fan', title: 'Swatch fan', gesture: 'Spread five swatches around a shared pin.' },
      { slug: 'registration-plates', title: 'Registration plates', gesture: 'Bring three stencils into register.' },
      { slug: 'pantograph', title: 'Pantograph', gesture: 'Trace a path and watch the pencil copy it at scale.' },
    ],
  },
  {
    title: 'Product engineering',
    studies: [
      { slug: 'interface-assembly', title: 'Interface assembly', gesture: 'Seat the controls and content inside the frame.' },
      { slug: 'focusing-lens', title: 'Focusing lens', gesture: 'Turn the focus ring to shift the internal optics.' },
      { slug: 'marble-track', title: 'Marble track', gesture: 'Guide one marble through three lengths of track.' },
    ],
  },
  {
    title: 'Forward-deployed engineering',
    studies: [
      { slug: 'folding-bridge', title: 'Folding bridge', gesture: 'Unfold a span until it reaches the far bank.' },
      { slug: 'patch-bay', title: 'Patch bay', gesture: 'Route a patch cord between three sockets.' },
      { slug: 'survey-instrument', title: 'Survey instrument', gesture: 'Sight three field targets through a tripod-mounted scope.' },
    ],
  },
]

function HairlineGallery() {
  const { theme } = useTheme()

  return <div className="cd-gallery" id="top" tabIndex={-1}>
    <a className="cd-skip" href="#main">Skip to drawings</a>
    <JordanHeader />
    <main className="hl-gallery" id="main" tabIndex={-1}>
      <header className="hl-intro cd-edge">
        <h1>Hairline studies</h1>
        <p>Open a drawing to move its parts or play a guided tour.</p>
        <nav aria-label="Earlier illustration runs">
          <a href="/?art=xray#what-i-do">First x-ray run</a>
          <a href="/?art=original#what-i-do">Original shaded illustrations</a>
        </nav>
      </header>
      {practices.map(({ title, studies }) => <section className="hl-practice" key={title} aria-label={title}>
        <h2 className="cd-edge">{title}</h2>
        <ul>
          {studies.map(({ slug, title, gesture }) => <li key={slug}>
            <a className="hl-study" href={`/jordan/hairline/studies/hairline-${slug}.html?theme=${theme}`}>
              <img src={`/jordan/hairline/previews/${slug}-${theme}.png`}
                alt="" width={400} height={320} loading="lazy" />
              <span className="hl-caption">
                <strong>{title}<span aria-hidden="true">↗</span></strong>
                <span className="hl-gesture">{gesture}</span>
              </span>
            </a>
          </li>)}
        </ul>
      </section>)}
    </main>
  </div>
}

createRoot(document.getElementById('root')!).render(<StrictMode><HairlineGallery /></StrictMode>)
