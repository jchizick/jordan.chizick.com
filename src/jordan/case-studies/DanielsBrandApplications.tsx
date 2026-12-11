import { CaseSection } from './CaseStudy'
import './daniels-brand-applications.css'

const artwork = '/jordan/projects/daniels-massage-therapy'

export function DanielsPositioning() {
  return <CaseSection label="Positioning" title="Why fire?" figure={
    <div className="dmt-positioning">
      <img className="dmt-positioning-portrait" src={artwork + '/portrait.webp'} width="638" height="1130"
        alt="Daniel Chizick standing with his arms crossed." loading="lazy" />
      <dl className="dmt-positioning-lines">
        <div>
          <dt>“Show me where it burns”</dt>
          <dd>A patient can point to where it hurts. The word “burns” puts a familiar sensation into the first line on the page.</dd>
        </div>
        <div>
          <dt>“I’ll guide you”</dt>
          <dd>The “I” is Daniel. Placing his portrait beside the copy gives the reader a face to put to that promise.</dd>
        </div>
      </dl>
    </div>
  }>
    <p>Daniel knows firsthand what it’s like to live with pain. I wrote the homepage in his voice and opened with the sensation a patient brings into the room. Fire gave the writing and the orange banner a common starting point.</p>
  </CaseSection>
}

export function DanielsApplications() {
  return <CaseSection label="In practice" title="From a booking button to a gift certificate" figure={
    <div className="dmt-applications">
      <figure>
        <figcaption>
          <span className="case-label">Website · 2021–2022</span>
          <h3>The booking invitation</h3>
          <p>Against the dark photograph, the orange button draws the eye straight to “Schedule Now.”</p>
        </figcaption>
        <img src={artwork + '/booking.webp'} width="1268" height="336"
          alt="The clinic’s booking banner with a bright orange Schedule Now button." loading="lazy" />
      </figure>
      <figure>
        <figcaption>
          <span className="case-label">Print proof · December 2026</span>
          <h3>Daniel’s side of the certificate</h3>
          <p>The orange banner and portrait share one side of the layout. The other has three writable fields for the recipient, gift, and certificate number.</p>
          <a href={artwork + '/gift-certificate.webp'} target="_blank" rel="noreferrer">View full-size proof <span aria-hidden="true">↗</span></a>
        </figcaption>
        <img src={artwork + '/gift-certificate.webp'} width="2475" height="1200"
          alt="Gift certificate proof with Daniel and the orange clinic banner on the left and three white writing fields on the right." loading="lazy" />
      </figure>
    </div>
  }>
    <p>The original website uses orange to invite a booking. Four years later, the same identity had to work on an 8 × 3.75 inch certificate that someone could fill in by hand.</p>
  </CaseSection>
}
