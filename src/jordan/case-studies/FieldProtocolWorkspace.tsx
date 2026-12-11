import { KeyboardTabs } from '../shared/Controls'
import { CaseSection } from './CaseStudy'
import './field-protocol-workspace.css'

const sections = [
  {
    label: 'Overview',
    features: [
      ['Needs attention', 'See which critical items, meal slots, or preparation checks are outstanding and open the section where the crew can act.'],
      ['Campsite and conditions', 'Locate the campsite on the map and check the forecast alongside the trip plan. Weather gives the crew context for its own decisions.'],
    ],
  },
  {
    label: 'Plan',
    features: [
      ['Daily itinerary', 'Put the trailhead meetup, arrival at camp, and other stops on a schedule for each day.'],
      ['Meal coverage', 'Plan breakfast, lunch, and dinner by day. An empty meal slot shows up in the readiness review.'],
    ],
  },
  {
    label: 'Gear',
    features: [
      ['Critical equipment', 'Flag the items the crew depends on and track whether each has been acquired and packed.'],
      ['Packing assignments', 'Give a shared item an owner so the group can see who is bringing the tent or the camp stove.'],
    ],
  },
  {
    label: 'Crew',
    features: [
      ['Responsibilities', 'See which camper owns each gear or meal-prep assignment before the crew divides up the work.'],
      ['Trip access', 'Add crew members while planning. Those who need the shared workspace can accept an invitation with their Google account.'],
    ],
  },
  {
    label: 'Field',
    features: [
      ['Preparation checklist', 'Confirm six field preparations, including saved permits, downloaded route information, and an emergency contact.'],
      ['Offline reference', 'Open the trip online before leaving. The same device can then show the most recently opened trip in read-only mode for up to 30 days.'],
    ],
  },
]

const workspaceTabs = sections.map(({ label, features }) => ({
  id: label.toLowerCase(),
  label,
  content: <dl className="fp-workspace-features">
    {features.map(([title, description]) => (
      <div key={title}><dt>{title}</dt><dd>{description}</dd></div>
    ))}
  </dl>,
}))

export function FieldProtocolWorkspace() {
  return <>
    <CaseSection label="Features" title="Inside the workspace" figure={
      <div className="fp-workspace-tabs">
        <KeyboardTabs label="Trip workspace sections" defaultValue="overview" items={workspaceTabs} />
      </div>
    }>
      <p>The crew works across five sections. Critical gear, meal coverage, and manual preparation checks feed back into the readiness view on Overview.</p>
    </CaseSection>
    <CaseSection label="In practice" title="What’s left on Pine Lake Weekend?" figure={
      <figure className="fp-trip-note">
        <figcaption>Pine Lake Weekend <span>Demo trip</span></figcaption>
        <dl className="fp-trip-note-readings">
          <div className="fp-trip-score">
            <dt className="case-label">Trip readiness</dt>
            <dd><strong>88%</strong> Nearly Ready</dd>
          </div>
          <div className="fp-trip-preparation">
            <dt className="case-label">Manual preparation</dt>
            <dd>4 of 6 manual checks complete</dd>
            <dd className="fp-prep-tally" aria-hidden="true">
              {Array.from({ length: 6 }, (_, index) =>
                <span key={index} data-complete={index < 4} />
              )}
            </dd>
          </div>
        </dl>
        <div className="fp-trip-next">
          <span className="case-label">Next action</span>
          <strong>Review field preparation</strong>
        </div>
      </figure>
    }>
      <p>The demo trip in the opening screenshot is nearly ready. Two preparation checks are still open. The crew can go straight to the Field checklist to see which ones need attention.</p>
    </CaseSection>
  </>
}
