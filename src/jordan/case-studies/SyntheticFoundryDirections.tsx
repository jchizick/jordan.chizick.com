import { useId, useState } from 'react'
import { KeyboardTabs } from '../shared/Controls'
import { CaseSection } from './CaseStudy'
import './synthetic-foundry-directions.css'

const levels = ['Very Low', 'Low', 'Medium', 'High', 'Very High'] as const
const signals = ['Authority', 'Warmth', 'Energy', 'Precision'] as const
type Signal = typeof signals[number]
type Level = typeof levels[number]

interface Direction {
  name: string
  rationale: string
  profile: Record<Signal, Level>
  estimate: string
}

const directions: Direction[] = [
  {
    name: 'Open Workshop',
    rationale: 'A rider booking a first repair wants to understand the work. A welcoming voice explains what the mechanic found and why it matters.',
    profile: { Authority: 'Medium', Warmth: 'Very High', Energy: 'Low', Precision: 'High' },
    estimate: 'Your front brake pads are worn. We’ll replace them so you can stop smoothly again.',
  },
  {
    name: 'Pit Crew',
    rationale: 'A commuter needs their bike for the ride home. Lead with the repair, the pickup time and the next step.',
    profile: { Authority: 'High', Warmth: 'Medium', Energy: 'Very High', Precision: 'Medium' },
    estimate: 'Front brake pads today. Give us the go-ahead by noon and pick up your bike at four.',
  },
  {
    name: 'Precision Bench',
    rationale: 'A rider who maintains their own bike wants the diagnosis. Show the evidence and describe how the mechanic will check the result.',
    profile: { Authority: 'Very High', Warmth: 'Low', Energy: 'Low', Precision: 'Very High' },
    estimate: 'Front pad grooves are worn away. Replace both pads, align them to the rim and test braking under load.',
  },
]

function DirectionDetail({ direction }: { direction: Direction }) {
  return <div className="sf-direction-detail">
    <div className="sf-direction-rationale">
      <h3>{direction.name}</h3>
      <p>{direction.rationale}</p>
    </div>
    <dl className="sf-signal-profile" aria-label="Brand signals">
      {signals.map(signal => {
        const level = direction.profile[signal]
        return <div key={signal}>
          <dt>{signal}</dt>
          <dd>
            <span className="sf-signal-scale" aria-hidden="true">
              {levels.map((tier, i) => <i key={tier} data-filled={i <= levels.indexOf(level)} />)}
            </span>
            {level}
          </dd>
        </div>
      })}
    </dl>
    <div className="sf-direction-example">
      <span className="case-label">Repair estimate</span>
      <p>“{direction.estimate}”</p>
    </div>
  </div>
}

function DirectionPicker() {
  const group = useId()
  const [selected, setSelected] = useState(directions[0])
  return <div className="sf-direction-board">
    <fieldset className="sf-direction-choices">
      <legend className="cd-visually-hidden">Preview a brand direction</legend>
      {directions.map(direction => (
        <label key={direction.name}>
          <input type="radio" name={group} checked={direction === selected} onChange={() => setSelected(direction)} />
          {direction.name}
        </label>
      ))}
    </fieldset>
    <div aria-live="polite" aria-atomic="true"><DirectionDetail direction={selected} /></div>
  </div>
}

const views = [
  { id: 'interactive', label: 'Interactive', content: <DirectionPicker /> },
  {
    id: 'static', label: 'Static',
    content: <div className="sf-direction-board sf-direction-comparison">
      {directions.map(direction => <DirectionDetail key={direction.name} direction={direction} />)}
    </div>,
  },
]

export function SyntheticFoundryDirections() {
  return <CaseSection label="Workshop" title="How it works" figure={
    <figure className="case-figure sf-directions" aria-label="Compare three brand directions">
      <KeyboardTabs label="Direction diagram view" items={views} defaultValue="interactive" />
      <figcaption>Illustrative workshop for Spoke Street Cycles. Preview all three directions here. In the app, the operator approves one to guide the brand system.</figcaption>
    </figure>
  }>
    <p>Spoke Street Cycles, a fictional neighbourhood repair studio, needs to explain a brake repair to a rider. Each direction starts with the same brief. See how its four signals change the language on the estimate.</p>
  </CaseSection>
}
