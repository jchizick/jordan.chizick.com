import { KeyboardTabs } from '../shared/Controls'
import { CaseSection } from './CaseStudy'
import './daniels-brand-kit.css'

const media = '/jordan/projects/daniels-massage-therapy/'

const colors = [
  { name: 'Ink', value: '#0D0F10', use: 'Site canvas' },
  { name: 'Orange', value: '#E96232', use: 'Booking buttons' },
  { name: 'Blue', value: '#32B2E9', use: 'Icon rings' },
  { name: 'Cream', value: '#EEF0E6', use: 'Banner lettering' },
]

const benefits = [
  { name: 'Stronger', image: 'strong.svg' },
  { name: 'Healthier', image: 'heart.svg' },
  { name: 'Happier', image: 'happy.svg' },
]

function VoiceSpecimen() {
  return <div className="dmt-voice">
    <div className="dmt-voice-opener dmt-texture">
      <span className="dmt-spec-label">Opening line</span>
      <blockquote>“Show me where it burns and I’ll guide you through the fire.”</blockquote>
      <p>A first-person invitation to talk to Daniel.</p>
    </div>
    <dl className="dmt-voice-details">
      <div>
        <dt className="case-label">Patient letter</dt>
        <dd><q>So don't give up, the road to recovery starts here!</q>
          <p>The letter ends with encouragement for the reader.</p></dd>
      </div>
      <div>
        <dt className="case-label">Booking label</dt>
        <dd><q>Schedule Now</q>
          <p>Two words tell patients how to make an appointment.</p></dd>
      </div>
    </dl>
  </div>
}

function MarksSpecimen() {
  return <div className="dmt-marks">
    <div className="dmt-mark-pair dmt-texture">
      <figure>
        <div><img className="dmt-banner" src={media + 'logo.svg'} alt="Daniel’s distressed orange banner with cream lettering" /></div>
        <figcaption>Banner wordmark</figcaption>
      </figure>
      <figure>
        <div><img className="dmt-flame" src={media + 'compact.png'} alt="Orange flame mark" /></div>
        <figcaption>Compact mark</figcaption>
      </figure>
    </div>
    <ul className="dmt-palette" aria-label="Clinic brand colors">
      {colors.map(color => <li key={color.name}>
        <span className="dmt-chip" style={{ backgroundColor: color.value }} aria-hidden="true" />
        <strong>{color.name}</strong><code>{color.value}</code><span>{color.use}</span>
      </li>)}
    </ul>
  </div>
}

function TypeSpecimen() {
  return <div className="dmt-type">
    <figure className="dmt-type-display dmt-texture">
      <figcaption className="dmt-spec-label">Bebas Neue · Headlines</figcaption>
      <p>This ain't your regular massage therapy clinic</p>
    </figure>
    <figure className="dmt-type-body">
      <figcaption className="case-label">Inter · Patient copy</figcaption>
      <p>Up to 90-minutes tailored just for you.</p>
      <p>New patients are always welcome!</p>
    </figure>
  </div>
}

function ImagerySpecimen() {
  return <div className="dmt-imagery">
    <div className="dmt-photos">
      <figure>
        <img className="dmt-kit-portrait" src={media + 'portrait.webp'} alt="Daniel Chizick with his arms crossed" loading="lazy" />
        <figcaption>Practitioner portrait</figcaption>
      </figure>
      <figure>
        <img src={media + 'treatment.webp'} alt="Hands-on massage treatment at Daniel’s clinic" loading="lazy" />
        <figcaption>Treatment photography</figcaption>
      </figure>
    </div>
    <ul className="dmt-benefits dmt-texture" aria-label="Clinic benefit icons">
      {benefits.map(benefit => <li key={benefit.name}>
        <span><img src={media + benefit.image} alt="" loading="lazy" /></span>
        <strong>{benefit.name}</strong>
      </li>)}
    </ul>
  </div>
}

const kitTabs = [
  { id: 'voice', label: 'Voice', content: <VoiceSpecimen /> },
  { id: 'marks', label: 'Marks & color', content: <MarksSpecimen /> },
  { id: 'type', label: 'Typography', content: <TypeSpecimen /> },
  { id: 'imagery', label: 'Imagery & icons', content: <ImagerySpecimen /> },
]

export function DanielsBrandKit() {
  return <CaseSection label="Identity" title="Inside the brand kit" figure={
    <div className="dmt-kit">
      <KeyboardTabs label="Daniel’s brand kit" items={kitTabs} defaultValue="voice" />
    </div>
  }>
    <p>I wrote the patient-facing copy for Daniel. The same voice runs from the homepage to the booking prompt, alongside a flame mark, condensed headlines, and photographs of Daniel at work.</p>
  </CaseSection>
}
