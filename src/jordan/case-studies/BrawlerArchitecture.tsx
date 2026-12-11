import { useId, useState } from 'react'
import { CaseSection } from './CaseStudy'
import './brawler-architecture.css'

const venues = [
  { name: 'Binance', spot: true, perp: true },
  { name: 'Bybit', spot: true, perp: true },
  { name: 'OKX', spot: true, perp: true },
  { name: 'Bitget', spot: true, perp: true },
  { name: 'Hyperliquid', spot: false, perp: true },
  { name: 'Deribit', spot: false, perp: true },
  { name: 'Coinbase', spot: true, perp: false },
]

const streams = [
  { id: 'trades', name: 'Trade executions', operation: 'Normalize prints' },
  { id: 'books', name: 'Order-book updates', operation: 'Synchronize books' },
] as const

const outputs = [
  { id: 'tape', stream: 'trades', name: 'Tape', operation: 'Merge trades by time',
    explanation: 'The tape brings executions from selected venues into one time-and-sales list, retaining the source and native price of each trade.' },
  { id: 'dom', stream: 'books', name: 'DOM', operation: 'Group size by price',
    explanation: 'The depth-of-market ladder groups resting bids and asks by price while preserving each venue’s share of the displayed size.' },
  { id: 'tracker', stream: 'books', name: 'Liquidity Tracker', operation: 'Weight depth by distance',
    explanation: 'The tracker weights resting size by distance from each venue’s best bid or ask and plots the two totals over time.' },
] as const

type OutputId = typeof outputs[number]['id']

function ExchangeCoverage() {
  const spots = venues.filter(venue => venue.spot).length
  const perps = venues.filter(venue => venue.perp).length
  return <div className="ba-sources">
    <table>
      <caption>Exchange feeds</caption>
      <thead><tr><th scope="col">Exchange</th><th scope="col">Spot</th><th scope="col">Perp</th></tr></thead>
      <tbody>{venues.map(venue => <tr key={venue.name}>
        <th scope="row">{venue.name}</th>
        {[venue.spot, venue.perp].map((available, index) =>
          <td key={index}>
            <span className="ba-listing" data-available={available} aria-hidden="true" />
            <span className="cd-visually-hidden">{available ? 'Available' : 'Unavailable'}</span>
          </td>)}
      </tr>)}</tbody>
    </table>
    <p className="ba-coverage"><strong>{spots + perps} listings</strong> · <span>{spots} spot / {perps} perpetual</span></p>
  </div>
}

function Fork({ className, branches }: {
  className: string
  branches: { id: string; y: number; active: boolean }[]
}) {
  return <svg className={'ba-wires ' + className} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
    <path data-active={branches.some(b => b.active)} d="M0 50H46" />
    {branches.map(b => <path key={b.id} data-active={b.active} d={`M46 50 V${b.y} H100`} />)}
  </svg>
}

function MarketDataDiagram() {
  const group = useId()
  const [selectedId, setSelectedId] = useState<OutputId>('tape')
  const selected = outputs.find(output => output.id === selectedId)!
  return <figure className="case-figure ba-architecture" data-stream={selected.stream} aria-label="Exchange data paths">
    <div className="ba-map">
      <ExchangeCoverage />
      <Fork className="ba-input-wires" branches={streams.map((stream, index) => ({
        id: stream.id, y: index === 0 ? 100 / 6 : 200 / 3, active: selected.stream === stream.id,
      }))} />
      <div className="ba-lanes" role="radiogroup" aria-label="Order flow output">
        {streams.map(stream => {
          const matches = outputs.filter(output => output.stream === stream.id)
          const activeStream = selected.stream === stream.id
          return <div className={'ba-lane ba-' + stream.id} key={stream.id} data-active={activeStream}>
            <div className="ba-stream ba-node" data-active={activeStream}>
              <span className="ba-node-title">{stream.name}</span>
              <span className="ba-operation">{stream.operation}</span>
            </div>
            <Fork className="ba-output-wires" branches={matches.map((output, index) => ({
              id: output.id, y: (index + .5) / matches.length * 100, active: selectedId === output.id,
            }))} />
            {matches.map((output, index) => {
              const active = selectedId === output.id
              return <label key={output.id} className={'ba-output ba-node ba-' + output.id} data-active={active}>
                <input type="radio" name={group} value={output.id} checked={active}
                  aria-label={output.name} aria-describedby={group + '-' + output.id}
                  onChange={() => setSelectedId(output.id)} />
                <span className="ba-node-title">{output.name}</span>
                <span className="ba-operation" id={group + '-' + output.id}>{output.operation}</span>
                {index < matches.length - 1 && <span className="ba-branch-tail" aria-hidden="true"
                  data-active={matches.slice(index + 1).some(item => item.id === selectedId)} />}
              </label>
            })}
          </div>
        })}
      </div>
    </div>
    <p className="ba-readout" aria-live="polite" aria-atomic="true">
      <strong>{selected.name}</strong><span>{selected.explanation}</span>
    </p>
  </figure>
}

export function BrawlerArchitecture() {
  return <CaseSection label="Architecture" title="How it works" figure={<MarketDataDiagram />}>
    <p>This app processes trades and order-book updates from the selected exchanges in the browser. Executed trades feed the tape, while synchronized books supply the depth ladder and Liquidity Tracker.</p>
  </CaseSection>
}
