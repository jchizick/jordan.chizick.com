import { Testimonials } from './Portfolio'

const reviews = [
  { name: 'Noor Ellis', role: 'Design director', quote: 'The grid gave us enough structure to keep our smallest screens as considered as our largest.' },
  { name: 'Alex Kim', role: 'Product lead', quote: 'We could test the working interface with our team before committing to the final layout.' },
  { name: 'Kit Morgan', role: 'Engineer', quote: 'Every state we needed was in the handoff.' },
  { name: 'Sam Ibarra', role: 'Editor', quote: 'The hierarchy still works with a long headline.' },
  { name: 'Maya Orr', role: 'Researcher', quote: 'Our interviews shaped the next iteration.' },
  { name: 'Toni Park', role: 'Art director', quote: 'The identity holds together at every scale.' },
]

export default function TestimonialsExample() {
  return <Testimonials items={reviews} label="Sample client testimonials" />
}
