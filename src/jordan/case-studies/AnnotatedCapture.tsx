import './case-media.css'

interface AnnotatedCaptureProps {
  src: string
  fullSizeSrc?: string
  width: number
  height: number
  alt: string
  caption: string
  name: string
  markers: { name: string; left: string; top: string }[]
  className?: string
}

export function AnnotatedCapture({ src, fullSizeSrc = src, width, height, alt, caption, name, markers, className = '' }: AnnotatedCaptureProps) {
  return <figure className={`case-figure case-capture ${className}`}>
    <div className="case-screen">
      <div className="case-screen-image">
        <img src={src} width={width} height={height} alt={alt} />
        {markers.map((marker, i) =>
          <span key={marker.name} className="case-pin" style={{ left: marker.left, top: marker.top }} aria-hidden="true">{i + 1}</span>
        )}
      </div>
    </div>
    <figcaption>
      <ol className="case-screen-key" aria-label={name + ' screenshot key'}>
        {markers.map((marker, i) =>
          <li key={marker.name}><span aria-hidden="true">{i + 1}</span>{marker.name}</li>
        )}
      </ol>
      <div className="case-screen-caption">
        <span>{caption}</span>
        <a href={fullSizeSrc} target="_blank" rel="noreferrer" aria-label={`Open full-size ${name} screenshot in a new tab`}>
          Full size <span aria-hidden="true">↗</span>
        </a>
      </div>
    </figcaption>
  </figure>
}
