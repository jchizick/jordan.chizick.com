import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { designIndex } from '../project-data'
import { AnnotatedCapture } from './AnnotatedCapture'
import { CaseStudy } from './CaseStudy'
import { DesignIndexCatalog } from './DesignIndexCatalog'
import { DesignIndexWorkflows } from './DesignIndexWorkflows'

const liveSite = 'https://design-index-ivory.vercel.app/'
const stats = [
  { label: 'Tools', value: '28' },
  { label: 'Tool categories', value: '6' },
  { label: 'Resources', value: '115' },
  { label: 'Website', value: <a href={liveSite}>Live site</a> },
]
const catalogueMarkers = [
  { name: 'Category navigation', left: '14%', top: '38%' },
  { name: 'Tool cards', left: '34.2%', top: '35.3%' },
  { name: 'Resource library', left: '10.8%', top: '14.1%' },
]

function DesignIndexCaseStudy() {
  return <CaseStudy project={designIndex} category="Design tools" audience="Designers and developers"
    scope="New Product" stats={stats} leadFigure={
      <AnnotatedCapture className="case-capture-design" src="/jordan/projects/design-index/catalogue.webp"
        width={1440} height={1000} name="Design Index catalogue" markers={catalogueMarkers}
        alt="Design Index catalogue with category navigation on the left, illustrated tool cards on the right, and a Resources link above the categories."
        caption="Design Index tools catalogue · desktop view." />
    }>
    <DesignIndexWorkflows />
    <DesignIndexCatalog />
    <section className="case-section cd-edge" aria-labelledby="in-their-words">
      <h2 id="in-their-words" className="case-label">In their words</h2>
      <figure className="case-figure case-testimonial">
        <blockquote>
          <p>“My headline looked right on a laptop, but on my phone it pushed the first paragraph off the screen. In Type Scale Studio I could try a smaller mobile heading, see it alongside the body copy, and take the CSS straight into my layout.”</p>
        </blockquote>
        <figcaption>
          <img src="/jordan/projects/design-index/mara-ellis.webp" width="48" height="48" alt="" loading="lazy" />
          <span><strong>Mara Ellis</strong>Portland, Oregon</span>
        </figcaption>
      </figure>
    </section>
  </CaseStudy>
}

createRoot(document.getElementById('root')!).render(<StrictMode><DesignIndexCaseStudy /></StrictMode>)
