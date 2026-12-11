export interface Project {
  slug: string
  title: string
  period: string
  icon: string | { src: string; monochrome?: boolean }
  description: string
  features: string[]
  tags: string[]
  caseStudyUrl?: string
}

export const fieldProtocol = {
  slug: 'field-protocol', title: 'Field Protocol', period: 'March–October 2026',
  icon: { src: '/jordan/projects/field-protocol/crest.svg' },
  description: 'Field Protocol brings gear, meals, and preparation checks into one shared trip workspace so backcountry crews can see what still needs attention before departure.',
  caseStudyUrl: '/projects/field-protocol/',
  features: [
    'See which critical items are missing, which meals need a plan, and which field checks are still open.',
    'Assign shared gear and meal prep to the crew, then track what makes it into the pack.',
    'Keep the itinerary, campsite map, and field references together for the trip.',
  ],
  tags: ['Backcountry planning', 'Next.js', 'TypeScript'],
} satisfies Project

export const brawlerTerminal = {
  slug: 'brawler-terminal', title: 'Orderflow Terminal', period: 'Sep 2026–present',
  icon: { src: '/jordan/projects/brawler-terminal/brawler-logo.png' },
  description: 'Professional multi-exchange crypto orderflow terminal that combines spot and perpetual market data from multiple exchanges into a live view of trades and liquidity.',
  caseStudyUrl: '/projects/brawler-terminal/',
  features: [
    'Follow executed trades across eleven selectable markets with the exchange, price, and size attached to each print.',
    'Compare resting size at each price in the depth ladder and track nearby bid and ask liquidity over time.',
  ],
  tags: ['Market data', 'React', 'TypeScript'],
} satisfies Project

export const designIndex = {
  slug: 'design-index', title: 'Design Index', period: 'Oct 2026–present',
  icon: { src: '/jordan/projects/design-index/design-index-mark-small.svg' },
  description: 'Design Index brings browser-based design tools and a curated reference library into one place for designers and developers.',
  caseStudyUrl: '/projects/design-index/',
  features: [
    'Choose from 28 tools for images and assets, colour, typography, layout, motion, and planning.',
    'Filter 115 curated resources, read why each was selected, and bookmark useful finds.',
  ],
  tags: ['Design tools', 'Reference library', 'Next.js'],
} satisfies Project

export const syntheticFoundry = {
  slug: 'synthetic-foundry', title: 'Synthetic Foundry', period: 'April 2026',
  icon: { src: '/jordan/projects/synthetic-foundry/sf-monogram.png' },
  description: 'Synthetic Foundry is an AI-assisted brand workshop that turns a client brief into three creative directions, then carries the operator’s chosen direction through strategy, applications, and handoff.',
  caseStudyUrl: '/projects/synthetic-foundry/',
  features: [
    'Compare three creative directions and their moodboards, then record why one was chosen.',
    'Translate that direction into brand rules, touchpoint applications, and a phased implementation plan.',
    'Export the workshop as JSON once all eight stages have been approved.',
  ],
  tags: ['Brand strategy', 'Design tools', 'Next.js'],
} satisfies Project

export const danielsMassageTherapy = {
  slug: 'daniels-massage-therapy', title: 'Daniel’s Massage Therapy', period: '2021–2022',
  icon: { src: '/jordan/projects/daniels-massage-therapy/compact.png', monochrome: true },
  description: 'An identity and website for Toronto massage therapist Daniel Chizick, pairing direct, empathetic writing with a fire-inspired visual identity.',
  caseStudyUrl: '/projects/daniels-massage-therapy/',
  features: [
    'Read the opening line and patient letter that Jordan wrote in the voice of the clinic.',
    'Explore the distressed banner, condensed type, treatment photography, and three illustrated benefit icons.',
    'Compare the orange booking button with the banner on Daniel’s gift-certificate proof.',
  ],
  tags: ['Brand identity', 'Copywriting', 'Web design'],
} satisfies Project

export const projects: Project[] = [
  designIndex,
  brawlerTerminal,
  syntheticFoundry,
  fieldProtocol,
  danielsMassageTherapy,
]
