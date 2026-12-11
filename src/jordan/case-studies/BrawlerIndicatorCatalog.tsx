import { KeyboardTabs } from '../shared/Controls'
import { CaseSection } from './CaseStudy'
import './brawler-indicator-catalog.css'

const categories: {
  id: string
  label: string
  cards: [name: string, description: string][]
  note?: string
}[] = [
  {
    id: 'order-flow',
    label: 'Order flow',
    cards: [
      ['Trade Tape', 'Lists completed trades with their exchange, spot or perpetual market, native price, and size.'],
      ['Depth of Market', 'Combines resting bids and asks on a price ladder and shows each venue’s share at a level.'],
      ['Liquidity Tracker', 'Plots bid and ask depth over time, giving orders closer to each venue’s best price more weight.'],
      ['Venue Flow', 'Compares aggressive buying and selling by exchange, with separate spot and perpetual series.'],
      ['Cumulative Volume Delta (CVD)', 'Accumulates buyer-initiated volume minus seller-initiated volume to show how the balance changes over time.'],
      ['VPIN', 'Measures buy/sell imbalance in equal-volume buckets and flags unusually one-sided flow.'],
      ['Trade Bubbles', 'Marks large executions on the price chart by side and size.'],
    ],
  },
  {
    id: 'chart-studies',
    label: 'Chart studies',
    cards: [
      ['Weekly VWAP', 'Tracks volume-weighted price from Monday’s UTC open, with optional one- and two-standard-deviation bands.'],
      ['EMA 50/200 and cloud', 'Overlays the 50- and 200-period exponential moving averages and shades the space between them.'],
      ['Daily, weekly, and monthly opens', 'Marks the current UTC day, week, and month opening prices as reference levels.'],
      ['Volume histogram and MA', 'Plots each candle’s traded volume alongside its 21-period simple moving average.'],
      ['Volume Profile', 'Groups executed volume by price and marks the value-area high and low (VAH/VAL), point of control (POC), and developing POC.'],
    ],
  },
  {
    id: 'drawing-tools',
    label: 'Drawing tools',
    cards: [
      ['Lines & zones', 'Mark trends, individual price levels, and trading ranges with trendlines, horizontal lines, and rectangles.'],
      ['Fibonacci & measurement', 'Plot retracement levels between two anchors or measure a move’s price change and elapsed time.'],
      ['Position planning', 'Set entry, stop, and target levels for a long or short setup and see its reward-to-risk ratio.'],
      ['Elliott Waves', 'Label impulse waves, ABC corrections, triangles, and double or triple combinations.'],
    ],
    note: 'Magnet Mode snaps anchors to candle prices. Drawings are saved in the browser by instrument and timeframe.',
  },
  {
    id: 'positioning-risk',
    label: 'Positioning & risk',
    cards: [
      ['Long/Short Ratio', 'Compares the shares of accounts positioned long and short on Binance and Bybit.'],
      ['Open Interest', 'Shows the outstanding quantity reported by the exchange and how it changes from one interval to the next.'],
      ['Estimated Net Positioning', 'Uses changes in open interest and the dominant trade side to estimate shifts in long and short exposure.'],
      ['Hyperliquid Liquidation Levels', 'Groups the value of open Hyperliquid positions by liquidation price in a selected snapshot.'],
      ['Depth Map', 'Tracks that Hyperliquid exposure over time in distance bands above and below the reference price.'],
      ['Cohort Bias Trend', 'Compares the long share of position value over time across 16 Hyperliquid trader cohorts.'],
    ],
  },
  {
    id: 'market-context',
    label: 'Market context',
    cards: [
      ['Deribit Options & Implied Volatility', 'Compares call and put open interest by strike and mark implied volatility across expirations.'],
      ['Fear & Greed Index', 'Places CoinMarketCap’s current market-wide sentiment score on a 0–100 scale alongside a year of history.'],
      ['Crypto market capitalization', 'Shows total crypto market value in USD, its daily history, and the latest 24-hour trading volume.'],
      ['24-hour derivatives liquidation totals', 'Breaks down completed long and short liquidations across tracked assets and exchanges over the past 24 hours.'],
      ['Market session clock', 'Shows the New York, Tokyo, and pre-market windows in Toronto time, with NYSE holiday and early-close details and a countdown to 00:00 UTC.'],
    ],
  },
  {
    id: 'trading-journal',
    label: 'Trading journal',
    cards: [
      ['Fill imports', 'Preview a CSV, confirm its account label and timestamp timezone, then import the fills.'],
      ['Realized P&L', 'Plot the cumulative result of closing fills over the selected period.'],
      ['Performance metrics', 'Compare closing-fill win rate, average closing-fill P&L, and profit factor.'],
      ['Review calendar', 'Select a day to inspect its fills while the P&L chart keeps the full period in view.'],
      ['Daily check-in', 'Record mood, rate execution quality from 1 to 5, and add a short note.'],
      ['Trade snapshot', 'Save a recent chart image locally with an optional caption and review date.'],
    ],
  },
]

const catalogTabs = categories.map(({ id, label, cards, note }) => ({
  id,
  label,
  content: <>
    <dl className="brawler-indicator-cards">
      {cards.map(([name, description]) =>
        <div key={name}>
          <dt>{name}</dt>
          <dd>{description}</dd>
        </div>
      )}
    </dl>
    {note && <p className="brawler-catalog-note">{note}</p>}
  </>,
}))

export function BrawlerIndicatorCatalog() {
  return <CaseSection label="Features" title="Everything serious traders use" figure={
    <div className="brawler-indicator-catalog">
      <KeyboardTabs label="Feature categories" defaultValue="order-flow" items={catalogTabs} />
    </div>
  }>
    <p>Purpose-built for orderflow, structure, and quantitative analysis across multiple exchanges.</p>
  </CaseSection>
}
