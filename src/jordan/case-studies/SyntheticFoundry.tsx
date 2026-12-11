import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { syntheticFoundry } from '../project-data'
import { AnnotatedCapture } from './AnnotatedCapture'
import { CaseStudy } from './CaseStudy'
import { SyntheticFoundryDirections } from './SyntheticFoundryDirections'
import { SyntheticFoundryWorkshop } from './SyntheticFoundryWorkshop'

const caseBrief = 'https://ybnjfz0v2gs31z0q.public.blob.vercel-storage.com/synthetic-foundry-case-brief.pdf'
const stats = [
  { label: 'Workshop steps', value: '9' },
  { label: 'Brand directions', value: '3' },
  { label: 'Brand signals', value: '4' },
  { label: 'Source', value: <a href="https://github.com/jchizick/synthetic-foundry">GitHub</a> },
]
const markers = [
  { name: 'Step navigator', left: '11.8%', top: '22.6%' },
  { name: 'Selection workspace', left: '68.5%', top: '12%' },
  { name: 'Pinned project context', left: '95.5%', top: '10.6%' },
]

function SyntheticFoundryCaseStudy() {
  return <CaseStudy project={syntheticFoundry} category="Brand strategy" audience="Brand designers and strategists"
    scope="New Product" stats={stats} leadFigure={
      <AnnotatedCapture src="/jordan/projects/synthetic-foundry/workshop.webp" width={1440} height={1000}
        name="Synthetic Foundry workshop" markers={markers} caption="Synthetic Foundry workshop · demo brief"
        alt="Spoke Street Cycles in the workshop’s Selection step. The navigator is on the left, the Open Workshop direction is in the center, and pinned project context is on the right." />
    }>
    <SyntheticFoundryDirections />
    <SyntheticFoundryWorkshop />
    <section className="case-section cd-edge" aria-labelledby="in-their-words">
      <h2 className="case-label" id="in-their-words">In their words</h2>
      <figure className="case-figure case-testimonial">
        <blockquote>
          <p>“We liked two of the moodboards. What settled it was asking how each one would explain a brake repair to someone who’d never set foot in the shop. I wrote that down when we chose Open Workshop, and our designer had it in front of her when she drafted the estimate.”</p>
        </blockquote>
        <figcaption>
          <img src="/jordan/projects/synthetic-foundry/rowan-bell.webp" width="48" height="48" alt="" loading="lazy" />
          <span><strong>Rowan Bell</strong>Montréal, Québec</span>
        </figcaption>
      </figure>
      <p className="case-brief-link"><a href={caseBrief}>Read the case brief (PDF) <span aria-hidden="true">↗</span></a></p>
    </section>
  </CaseStudy>
}

createRoot(document.getElementById('root')!).render(<StrictMode><SyntheticFoundryCaseStudy /></StrictMode>)
