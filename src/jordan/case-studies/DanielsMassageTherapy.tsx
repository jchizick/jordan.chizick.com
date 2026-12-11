import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { danielsMassageTherapy } from '../project-data'
import { AnnotatedCapture } from './AnnotatedCapture'
import { CaseStudy } from './CaseStudy'
import { DanielsApplications, DanielsPositioning } from './DanielsBrandApplications'
import { DanielsBrandKit } from './DanielsBrandKit'

const media = '/jordan/projects/daniels-massage-therapy'
const clinicSite = 'https://www.danielchizickmassage.com/'
const markers = [
  { name: 'Distressed wordmark', left: '22.3%', top: '11.3%' },
  { name: 'Opening line', left: '47%', top: '60.9%' },
  { name: 'Booking action', left: '24.5%', top: '74.5%' },
]

function DanielsMassageTherapyCaseStudy() {
  return <CaseStudy project={danielsMassageTherapy} category="Brand identity" audience="Toronto massage therapy patients"
    scope="Brand identity, copywriting, and website" leadFigure={
      <AnnotatedCapture className="case-capture-daniels" src={media + '/hero.webp'} fullSizeSrc={media + '/homepage.jpg'}
        width={2880} height={1620} name="clinic homepage" markers={markers}
        alt="An orange banner wordmark, large white headline, first-person introduction, and Schedule Now button sit beside a shadowed face in profile."
        caption="Daniel’s Massage Therapy · original website, desktop view." />
    }>
    <DanielsPositioning />
    <DanielsBrandKit />
    <DanielsApplications />
    <section className="case-section cd-edge" aria-labelledby="in-their-words">
      <h2 id="in-their-words" className="case-label">In their words</h2>
      <figure className="case-figure case-testimonial">
        <blockquote><p>“My favourite part is ‘I’ll guide you.’ The flames feel like me, and Jordan found the words I’d want someone to hear if they were sore and a little nervous about their first visit.”</p></blockquote>
        <figcaption>
          <img src={media + '/portrait.webp'} width="48" height="48" alt="" loading="lazy" style={{ objectPosition: 'center top' }} />
          <span><strong>Daniel Chizick</strong>Toronto, Ontario</span>
        </figcaption>
      </figure>
      <p className="case-brief-link"><a href={clinicSite}>Visit the clinic website <span aria-hidden="true">↗</span></a></p>
    </section>
  </CaseStudy>
}

createRoot(document.getElementById('root')!).render(<StrictMode><DanielsMassageTherapyCaseStudy /></StrictMode>)
