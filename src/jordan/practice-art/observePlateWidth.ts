/** Report the plate's width in physical pixels, including browser zoom and display scaling. */
export function observePlateWidth(plate: HTMLElement, onWidth: (pixels: number) => void) {
  const measure = () => onWidth(plate.getBoundingClientRect().width * window.devicePixelRatio)
  measure()

  // A display change can alter pixel density while the plate keeps its CSS width.
  let resolution: MediaQueryList
  function watchDensity() {
    resolution = window.matchMedia(`(resolution: ${window.devicePixelRatio}dppx)`)
    resolution.addEventListener('change', onDensityChange, { once: true })
  }
  function onDensityChange() {
    measure()
    watchDensity()
  }
  watchDensity()
  const observer = typeof ResizeObserver === 'function' ? new ResizeObserver(measure) : undefined
  observer?.observe(plate)
  window.addEventListener('resize', measure)

  return () => {
    observer?.disconnect()
    resolution.removeEventListener('change', onDensityChange)
    window.removeEventListener('resize', measure)
  }
}
