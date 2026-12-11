/** Position the edge light in the drawing's own coordinates, at any rendered size. */
export function bindAxonometricLight(stage: HTMLElement, light: SVGRadialGradientElement): () => void {
  const doc = stage.ownerDocument
  const view = doc.defaultView
  const svg = light.ownerSVGElement
  if (!view || !svg) return () => {}

  const enabled = view.matchMedia('(any-hover: hover) and (any-pointer: fine) and (prefers-reduced-motion: no-preference)')
  const listeners = new AbortController()
  const options = { passive: true, signal: listeners.signal }
  const point = svg.createSVGPoint()
  const rest = () => stage.removeAttribute('data-lit')

  const follow = (event: PointerEvent) => {
    if (!enabled.matches || doc.hidden || event.pointerType === 'touch') {
      rest()
      return
    }
    const transform = svg.getScreenCTM()
    if (!transform) return
    point.x = event.clientX
    point.y = event.clientY
    const local = point.matrixTransform(transform.inverse())
    light.setAttribute('cx', String(local.x))
    light.setAttribute('cy', String(local.y))
    stage.toggleAttribute('data-lit', true)
  }

  stage.addEventListener('pointerenter', follow, options)
  stage.addEventListener('pointermove', follow, options)
  stage.addEventListener('pointerleave', rest, options)
  stage.addEventListener('pointercancel', rest, options)
  enabled.addEventListener('change', rest, options)
  doc.addEventListener('visibilitychange', rest, options)
  view.addEventListener('blur', rest, options)
  return () => {
    listeners.abort()
    rest()
  }
}
