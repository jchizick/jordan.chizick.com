import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { brawlerTerminal } from '../project-data'
import { BrawlerArchitecture } from './BrawlerArchitecture'
import { BrawlerIndicatorCatalog } from './BrawlerIndicatorCatalog'
import { BrawlerSources } from './BrawlerSources'
import { CaseStudy } from './CaseStudy'
import { AnnotatedCapture } from './AnnotatedCapture'

const workspaceImage = '/jordan/projects/brawler-terminal/order-flow.png'
const productStats = [
  { label: 'Connections', value: '7+' },
  { label: 'Indicators', value: '15+' },
  { label: 'Coins', value: '2+' },
  { label: 'Source', value: <a href="https://github.com/jchizick/brawler-terminal">GitHub</a> },
]
const workspacePanels = [
  { name: 'Tape', left: '96%', top: '7.5%' },
  { name: 'DOM', left: '83%', top: '7.5%' },
  { name: 'Liquidity Tracker', left: '83%', top: '57.5%' },
]

function WorkspaceCapture() {
  return <AnnotatedCapture src={workspaceImage} width={1777} height={1101} name="Order Flow"
    alt="XRP/USDT Order Flow workspace. The candlestick chart and indicators are on the left, the DOM and Liquidity Tracker are in the next column, and the Tape is on the far right."
    caption="XRP Order Flow workspace." markers={workspacePanels} />
}

function BrawlerTerminalCaseStudy() {
  return <CaseStudy project={brawlerTerminal} category="Market data" audience="Crypto derivatives traders"
    scope="New Product" stats={productStats} leadFigure={<WorkspaceCapture />}>
    <BrawlerSources />
    <BrawlerArchitecture />
    <BrawlerIndicatorCatalog />
    <section className="case-section cd-edge" aria-labelledby="in-their-words">
      <h2 id="in-their-words" className="case-label">In their words</h2>
      <figure className="case-figure case-testimonial">
        <blockquote>
          <p>“When bids build up at one price, I want to know which exchange they’re on. The ladder shows me each venue’s share, and I can glance at the tape beside it to see what actually traded.”</p>
        </blockquote>
        <figcaption>
          <img src="/jordan/projects/brawler-terminal/alex-moreno.webp" width="48" height="48" alt="" loading="lazy" />
          <span><strong>Alex Moreno</strong>Chicago, Illinois</span>
        </figcaption>
      </figure>
    </section>
  </CaseStudy>
}

createRoot(document.getElementById('root')!).render(<StrictMode><BrawlerTerminalCaseStudy /></StrictMode>)
