import { useState } from 'react'
import './brawler-sources.css'

// The SVG viewBoxes all have a height of 100.
const sources = [
  { name: 'Binance', file: 'Binanace.svg', width: 499.69 },
  { name: 'Bitget', file: 'Bitget.svg', width: 331.32 },
  { name: 'Bybit', file: 'Bybit.svg', width: 288.82 },
  { name: 'Coinalyze', file: 'Coinalyze.svg', width: 456.59 },
  { name: 'Coinbase', file: 'Coinbase.svg', width: 558.16 },
  { name: 'CoinMarketCap', file: 'Coinmarketcap.svg', width: 581.76 },
  { name: 'Deribit', file: 'Deribit.svg', width: 337.52 },
  { name: 'Hyperliquid', file: 'Hyperliquid.svg', width: 636.63 },
  { name: 'HyperTracker', file: 'Hypertracker.svg', width: 757.07 },
  { name: 'OKX', file: 'OKX.svg', width: 355.55 },
  { name: 'OpenMarket', file: 'Openmarket.svg', width: 598.65 },
  { name: 'TradingView', file: 'Tradingview.svg', width: 753.76 },
]

function SourceList({ duplicate = false }: { duplicate?: boolean }) {
  return <ul className="brawler-sources-list" role="list" aria-hidden={duplicate || undefined}>
    {sources.map(({ name, file, width }) => (
      <li key={file}>
        <span className="brawler-source-logo" role="img" aria-label={name}
          style={{ aspectRatio: width / 100, maskImage: `url("/Crypto Logos/${file}")` }} />
      </li>
    ))}
  </ul>
}

export function BrawlerSources() {
  const [paused, setPaused] = useState(false)

  return <section className="case-section cd-edge brawler-sources" aria-labelledby="brawler-sources-heading">
    <div className="brawler-sources-header">
      <h2 className="case-label" id="brawler-sources-heading">Sources &amp; tools</h2>
      <button className="brawler-sources-control" type="button" aria-controls="brawler-source-logos"
        onClick={() => setPaused(value => !value)}>
        {paused ? 'Resume scrolling' : 'Pause scrolling'}
      </button>
    </div>
    <div className="brawler-sources-viewport" id="brawler-source-logos" role="group" aria-label="Source logos" tabIndex={0}>
      <div className="brawler-sources-track" data-paused={paused}>
        <SourceList />
        <SourceList duplicate />
      </div>
    </div>
  </section>
}
