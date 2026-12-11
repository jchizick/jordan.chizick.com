import { KeyboardTabs } from '../shared/Controls'
import { CaseSection } from './CaseStudy'
import './synthetic-foundry-workshop.css'

const phases = [
  {
    id: 'brief', label: 'Brief & directions', start: 1,
    steps: [
      ['Intake', 'A structured brief captures the audience, objectives, constraints and what sets the business apart.'],
      ['Universes', 'Three brand directions each get a positioning statement, tone of voice, visual language and signal profile.'],
    ],
  },
  {
    id: 'selection', label: 'Moodboards & selection', start: 3,
    steps: [
      ['Moodboards', 'A visual board for each direction makes its imagery, typography and atmosphere easier to compare.'],
      ['Selection', 'The operator records the reason for choosing a direction and locks it for the rest of the workshop.'],
    ],
  },
  {
    id: 'system', label: 'Brand system', start: 5,
    steps: [
      ['Brand DNA', 'A core belief, brand promise and experience principle give the selected direction a working definition.'],
      ['Systems Map', 'The four signals become guidance for communication, design and product decisions.'],
      ['Application Matrix', 'Each touchpoint gets a list of the assets it needs, from typography on an estimate to signage in the shop.'],
    ],
  },
  {
    id: 'handoff', label: 'Handoff', start: 8,
    steps: [
      ['Implementation Plan', 'A three-phase roadmap organizes core assets, product implementation and expansion to other touchpoints.'],
      ['Export', 'Once the operator approves all eight preceding steps, the app enables a single JSON download of the workshop outputs.'],
    ],
  },
]

const phaseTabs = phases.map(({ id, label, start, steps }) => ({
  id,
  label,
  content: <ol className="sf-step-list" start={start}>
    {steps.map(([name, output], offset) => (
      <li key={name}>
        <span className="case-label" aria-hidden="true">{String(start + offset).padStart(2, '0')}</span>
        <div><strong>{name}</strong><p>{output}</p></div>
      </li>
    ))}
  </ol>,
}))

export function SyntheticFoundryWorkshop() {
  return <>
    <CaseSection label="Features" title="What each workshop step produces" figure={
      <div className="sf-workshop-tabs">
        <KeyboardTabs label="Workshop phases" defaultValue="brief" items={phaseTabs} />
      </div>
    }>
      <p>Each approval gives the next step a starting point. The workshop keeps the chosen direction in view as the team moves from strategy to the assets it needs to make.</p>
    </CaseSection>
    <CaseSection label="In practice" title="From a brand rule to a repair estimate" figure={
      <figure className="sf-estimate-example">
        <div className="sf-estimate-rule">
          <span className="case-label">Brand DNA rule</span>
          <h3>Open Workshop</h3>
          <p>Explain every repair in words a rider would use.</p>
        </div>
        <div className="sf-estimate-preview">
          <div className="sf-estimate-sheet">
            <p className="sf-estimate-masthead">Spoke Street Cycles</p>
            <h3>Repair estimate</h3>
            <dl>
              <div><dt>What we found</dt><dd>Your front brake pads are worn.</dd></div>
              <div><dt>What we recommend</dt><dd>Replace the front brake pads.</dd></div>
              <div><dt>Why it matters</dt><dd>New pads help you stop smoothly again.</dd></div>
            </dl>
          </div>
        </div>
        <figcaption className="sf-estimate-check">
          <span className="case-label">Template check</span>
          <p>Give the estimate to a rider. Can they explain what the mechanic recommends and why?</p>
        </figcaption>
      </figure>
    }>
      <p>In this workshop example, Spoke Street Cycles chose Open Workshop. Its plain-language promise shapes the estimate a rider gets for a brake pad replacement.</p>
    </CaseSection>
  </>
}
