import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { formaFooterWordmark, jordanHeroWordmark, type FooterWordmarkArtwork } from './footer-wordmark-artwork'
import { bindFooterWordmarkMotion } from './footer-wordmark-motion'
import './footer-wordmark.css'

export interface FooterWordmarkProps {
  artwork?: FooterWordmarkArtwork
  label?: string
  className?: string
}

function Arrowhead() {
  return <svg viewBox="0 0 9 7" width="9" height="7" focusable="false">
    <path d="M.8 3.5 8.5.7v5.6z" fill="var(--cd-background, Canvas)" stroke="currentColor" />
  </svg>
}

function WidthRuler() {
  const ruler = useRef<HTMLDivElement>(null)
  const [width, setWidth] = useState<number>()

  useLayoutEffect(() => {
    const node = ruler.current
    if (!node) return
    const measure = () => setWidth(Math.round(node.getBoundingClientRect().width))
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return <div ref={ruler} className="cd-wordmark-ruler cd-wordmark-width" aria-hidden="true">
    <div className="cd-wordmark-dimension">
      <i><Arrowhead /></i>
      <span>{width}</span>
      <i><Arrowhead /></i>
    </div>
  </div>
}

function WordmarkStage({ artwork, label, topLit = false }: {
  artwork: FooterWordmarkArtwork
  label: string
  topLit?: boolean
}) {
  const id = useId()
  const stage = useRef<HTMLDivElement>(null)
  const gradient = useRef<SVGLinearGradientElement>(null)
  const [left, top, width, height] = artwork.viewBox
  const middle = left + width / 2
  const unit = height / 258
  // The solid top stop sits at the visible cut, so the resting light survives the crop.
  const crop = .375
  const startY = topLit ? top + height - unit : top + unit
  const endY = topLit ? top + height * crop + unit : top + height - unit
  const glyphId = id + '-glyphs'
  const outlineId = id + '-outline'
  const hatchId = id + '-hatch'
  const gradientId = id + '-gradient'

  useEffect(() => {
    if (stage.current && gradient.current) {
      return bindFooterWordmarkMotion(stage.current, gradient.current, [left, top, width, height])
    }
  }, [left, top, width, height])

  return <div className="cd-wordmark-stage" ref={stage}>
    <svg className="cd-wordmark-art cd-wordmark-width" viewBox={artwork.viewBox.join(' ')}
      role="img" aria-label={label}
      style={{ transform: `translateY(${(topLit ? -1 : 1) * crop * 100}%)` }}
      focusable="false" fill="none">
      <defs>
        <path id={glyphId} d={artwork.path} fillRule="evenodd" />
        <path id={outlineId} d={artwork.outlinePath ?? artwork.path} strokeWidth={2 * unit} />
        <pattern id={hatchId} patternUnits="userSpaceOnUse" viewBox="0 0 8 8"
          x={left + unit} y={top + unit} width={8 * unit} height={8 * unit}>
          <path className="cd-wordmark-hatch" d="m-1 1 2-2 M0 8 8 0 m-1 9 2-2" />
        </pattern>
        <linearGradient id={gradientId} ref={gradient} gradientUnits="userSpaceOnUse"
          x1={middle} y1={startY} x2={middle} y2={endY}>
          <stop offset=".625" stopColor="currentColor" stopOpacity="0" />
          <stop offset="1" stopColor="currentColor" />
        </linearGradient>
      </defs>
      <use href={'#' + glyphId} fill={'url(#' + hatchId + ')'} />
      <use href={'#' + outlineId} className="cd-wordmark-edge-paper" />
      <use href={'#' + glyphId} fill={'url(#' + gradientId + ')'} />
      <use href={'#' + outlineId} className="cd-wordmark-outline" stroke="currentColor" strokeOpacity=".1" />
    </svg>
  </div>
}

export function HeroWordmark() {
  return <div className="cd-wordmark cd-wordmark-hero">
    <WordmarkStage artwork={jordanHeroWordmark} label="Jordan" topLit />
  </div>
}

export function FooterWordmark({ artwork = formaFooterWordmark, label, className }: FooterWordmarkProps) {
  return <div className={className ? 'cd-wordmark ' + className : 'cd-wordmark'}>
    <WordmarkStage artwork={artwork} label={label ?? (artwork === formaFooterWordmark ? 'Forma Studio' : 'Footer wordmark')} />
    <WidthRuler />
  </div>
}
