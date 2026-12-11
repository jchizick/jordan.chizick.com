import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { fieldProtocol } from '../project-data'
import { AnnotatedCapture } from './AnnotatedCapture'
import { CaseStudy } from './CaseStudy'
import { FieldProtocolReadiness } from './FieldProtocolReadiness'
import { FieldProtocolWorkspace } from './FieldProtocolWorkspace'

const stats = [
  { label: 'Workspace sections', value: '5' },
  { label: 'Readiness inputs', value: '3' },
  { label: 'Manual prep checks', value: '6' },
  { label: 'Website', value: <a href="https://www.fieldprotocol.online/">Live site</a> },
]

const markers = [
  { name: 'Trip navigation', left: '12.3%', top: '29%' },
  { name: 'Campsite map', left: '44%', top: '39%' },
  { name: 'Readiness panel', left: '84%', top: '8.5%' },
]

function FieldProtocolCaseStudy() {
  return <CaseStudy project={fieldProtocol} category={fieldProtocol.tags[0]} audience="Backcountry campers and trip organizers"
    scope="New Product" stats={stats} leadFigure={
      <AnnotatedCapture className="case-capture-field" src="/jordan/projects/field-protocol/desktop-workspace-preview.webp"
        width={2560} height={1594} name="Field Protocol trip workspace" markers={markers}
        alt="Pine Lake Weekend workspace with trip navigation on the left, a campsite map in the center, and an 88% Nearly Ready score on the right. Trip essentials shows 12 of 15 gear items ready, all four days of meals planned, and three of four people assigned."
        caption="Field Protocol trip workspace · fictional demo trip." />
    }>
    <FieldProtocolReadiness />
    <FieldProtocolWorkspace />
    <section className="case-section cd-edge" aria-labelledby="in-their-words">
      <h2 id="in-their-words" className="case-label">In their words</h2>
      <figure className="case-figure case-testimonial">
        <blockquote>
          <p>“I’d put the water filter on our list, so we all assumed someone had it. When I opened the trip, it was still marked as missing. We worked out whose pack it was going in before we left the driveway.”</p>
        </blockquote>
        <figcaption>
          <img src="/jordan/projects/field-protocol/linden-shaw.webp" width="48" height="48" alt="" loading="lazy" />
          <span><strong>Linden Shaw</strong>Ottawa, Ontario</span>
        </figcaption>
      </figure>
    </section>
  </CaseStudy>
}

createRoot(document.getElementById('root')!).render(<StrictMode><FieldProtocolCaseStudy /></StrictMode>)
