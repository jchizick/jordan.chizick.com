import { useId, useState } from 'react'
import { KeyboardTabs } from '../shared/Controls'
import { CaseSection } from './CaseStudy'
import './field-protocol-readiness.css'

const filterStates = [
  {
    name: 'Missing', acquired: false, packed: false,
    issue: 'Blocker', detail: 'The crew still needs a water filter.', action: 'Review gear',
  },
  {
    name: 'Acquired', acquired: true, packed: false,
    issue: 'Warning', detail: 'The crew has the filter. It still needs to go in a pack.', action: 'Pack critical gear',
  },
  {
    name: 'Packed', acquired: true, packed: true,
    issue: 'Cleared', detail: 'The filter is in a pack. Its gear issue clears.', action: 'None for this item',
  },
] as const

type FilterState = typeof filterStates[number]

function PackingCheck({ label, done }: { label: string; done: boolean }) {
  return <div>
    <span className="fp-check-mark" aria-hidden="true">{done ? '✓' : '–'}</span>
    {label}<span className="cd-visually-hidden">{done ? ', yes' : ', no'}</span>
  </div>
}

function InteractiveReadiness() {
  const group = useId()
  const [selected, setSelected] = useState<FilterState>(filterStates[0])
  return <div className="fp-readiness-board">
    <div className="fp-filter-bar">
      <h3>Water filter</h3>
      <fieldset className="fp-filter-states">
        <legend className="cd-visually-hidden">Water filter state</legend>
        {filterStates.map(state => <label key={state.name}>
          <input type="radio" name={group} checked={state === selected} onChange={() => setSelected(state)} />
          {state.name}
        </label>)}
      </fieldset>
    </div>
    <div className="fp-filter-path" aria-live="polite" aria-atomic="true">
      <div className="fp-filter-record">
        <span className="case-label">Critical gear checklist</span>
        <div className="fp-checklist">
          <PackingCheck label="Acquired" done={selected.acquired} />
          <PackingCheck label="Packed" done={selected.packed} />
        </div>
      </div>
      <span className="fp-filter-connector" aria-hidden="true" />
      <div className="fp-filter-result">
        <span className="case-label">Readiness</span>
        <strong>{selected.issue}</strong>
        <p>{selected.detail}</p>
        <dl className="fp-filter-action"><dt>Next action</dt><dd>{selected.action}</dd></dl>
      </div>
    </div>
  </div>
}

function StaticReadiness() {
  return <div className="fp-readiness-board">
    <div className="fp-filter-bar"><h3>Water filter</h3><span className="case-label">Critical gear</span></div>
    <table className="fp-filter-table" aria-label="Water filter states and their effect on trip readiness">
      <thead><tr><th scope="col">Gear state</th><th scope="col">Readiness</th><th scope="col">Next action</th></tr></thead>
      <tbody>{filterStates.map(state => <tr key={state.name}>
        <th scope="row">{state.name}</th>
        <td><strong>{state.issue}</strong><p>{state.detail}</p></td>
        <td>{state.action}</td>
      </tr>)}</tbody>
    </table>
  </div>
}

const views = [
  { id: 'interactive', label: 'Interactive', content: <InteractiveReadiness /> },
  { id: 'static', label: 'Static', content: <StaticReadiness /> },
]

export function FieldProtocolReadiness() {
  return <CaseSection label="Readiness" title="How it works" figure={
    <figure className="case-figure" aria-label="From a gear check to the next action">
      <KeyboardTabs label="Readiness diagram view" items={views} defaultValue="interactive" />
      <figcaption>Packing the filter clears this item. Any gaps in meal planning or manual preparation stay on the trip’s readiness list.</figcaption>
    </figure>
  }>
    <p>Field Protocol checks critical gear, meal coverage, and manual preparation before departure. Follow one water filter from missing to packed to see how the crew’s next action changes.</p>
  </CaseSection>
}
