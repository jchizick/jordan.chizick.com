import { Disclosure } from './shared/Controls'
import { RuledPanel } from './shared/Portfolio'

const questions = [
  {
    question: 'What kinds of projects are a good fit?',
    answer: 'I work on brand systems, websites, product interfaces, and tools that fit into a team’s existing workflow.',
  },
  {
    question: 'Can you work with our existing team?',
    answer: 'Yes. I can work alongside your designers and engineers to build a prototype, ship an interface, or connect tools your team already uses.',
  },
  {
    question: 'What should we cover in a first conversation?',
    answer: 'I’d like to hear who you’re building for, what you want to change, and where things stand today. For a role, I’d like to hear what the team owns.',
  },
  {
    question: 'What should I send when I reach out?',
    answer: 'A few sentences and a link to a brief, prototype, or job description are enough to start. Include timing if you know it.',
  },
]

export function Questions() {
  return <RuledPanel id="questions" title="Questions">
    {questions.map(({ question, answer }, index) => (
      <Disclosure key={question} summary={question} defaultOpen={index === 0}>
        <p>{answer}</p>
      </Disclosure>
    ))}
  </RuledPanel>
}
