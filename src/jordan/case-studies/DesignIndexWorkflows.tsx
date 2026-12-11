import { useId, useState } from 'react'
import { KeyboardTabs } from '../shared/Controls'
import { CaseSection } from './CaseStudy'
import './design-index-workflows.css'

const workflows = [
  {
    name: 'Image Converter',
    steps: [
      ['Choose an image', 'Open a local PNG, JPEG or WebP file.'],
      ['Set format and size', 'Choose the output format and dimensions.'],
      ['Download the file', 'Compare the result with the original, then save it.'],
    ],
  },
  {
    name: 'Type Scale Studio',
    steps: [
      ['Set a type scale', 'Choose base sizes for two viewport widths and a scale ratio.'],
      ['Preview the page', 'See how headings and body text read at different widths.'],
      ['Copy the CSS', 'Take seven responsive size tokens into a stylesheet.'],
    ],
  },
  {
    name: 'Flowchart & User Flow Builder',
    steps: [
      ['Place the steps', 'Add the actions and decisions in a process.'],
      ['Connect the flow', 'Link each step to what happens next.'],
      ['Export the diagram', 'Share the connected flow with the team.'],
    ],
  },
] as const

type Workflow = typeof workflows[number]
const stages = ['Input', 'Workspace', 'Output']

function WorkflowPath({ workflow }: { workflow: Workflow }) {
  return <ol className="di-workflow-path" aria-label={workflow.name + ' workflow'}>
    {workflow.steps.map(([action, detail], index) => (
      <li key={action}>
        <span className="di-workflow-stage">{stages[index]}</span>
        <strong>{action}</strong>
        <p>{detail}</p>
      </li>
    ))}
  </ol>
}

function InteractiveWorkflow() {
  const group = useId()
  const [selected, setSelected] = useState<Workflow>(workflows[0])
  return <div className="di-workflow-board">
    <fieldset className="di-workflow-select">
      <legend className="cd-visually-hidden">Choose a tool workflow</legend>
      {workflows.map(workflow => (
        <label key={workflow.name}>
          <input type="radio" name={group} checked={selected === workflow}
            onChange={() => setSelected(workflow)} />
          {workflow.name}
        </label>
      ))}
    </fieldset>
    <div className="di-workflow-map" aria-live="polite" aria-atomic="true">
      <WorkflowPath workflow={selected} />
    </div>
  </div>
}

const diagramViews = [
  { id: 'interactive', label: 'Interactive', content: <InteractiveWorkflow /> },
  {
    id: 'static', label: 'Static',
    content: <div className="di-workflow-board">{workflows.map(workflow => (
      <div className="di-workflow-map" key={workflow.name}>
        <h3>{workflow.name}</h3>
        <WorkflowPath workflow={workflow} />
      </div>
    ))}</div>,
  },
]

export function DesignIndexWorkflows() {
  return <CaseSection label="Workflows" title="How it works" figure={
    <figure className="case-figure di-workflows" aria-label="Design Index tool workflows">
      <KeyboardTabs label="Workflow diagram view" items={diagramViews} defaultValue="interactive" />
    </figure>
  }>
    <p>Each tool starts with a specific task and produces something a designer can use elsewhere. Follow an image, a type scale or a flowchart from its starting point to its export.</p>
  </CaseSection>
}
