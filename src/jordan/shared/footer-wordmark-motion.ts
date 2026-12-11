import { advance, motionPreferences, settled, snap, spring } from './svg-motion'

export function bindFooterWordmarkMotion(
  stage: HTMLElement,
  gradient: SVGLinearGradientElement,
  viewBox: readonly [number, number, number, number],
): () => void {
  const doc = stage.ownerDocument
  const ownerWindow = doc.defaultView
  const [minX, , width] = viewBox
  if (!ownerWindow || !Number.isFinite(minX) || !Number.isFinite(width) || width <= 0) return () => {}
  const view = ownerWindow

  const { reduce, hover } = motionPreferences(view)
  const x = spring(.5)
  let visible = false
  let tracking = false
  let disposed = false
  let frame: number | null = null
  let lastTime = 0

  function paint() {
    const value = String(minX + width * x.position)
    if (gradient.getAttribute('x1') !== value) gradient.setAttribute('x1', value)
  }

  function rest() {
    if (frame !== null) view.cancelAnimationFrame(frame)
    frame = null
    snap(x, .5)
    paint()
  }

  function tick(time: number) {
    frame = null
    if (!tracking || reduce.matches || !hover.matches || doc.hidden) { rest(); return }
    const elapsed = Math.max(0, Math.min((time - lastTime) / 1000, .064))
    lastTime = time
    advance(x, elapsed, 150, 25, 1)
    paint()
    if (!settled(x)) frame = view.requestAnimationFrame(tick)
  }

  function aim(position: number) {
    x.target = position
    if (frame !== null || settled(x)) return
    lastTime = view.performance.now()
    frame = view.requestAnimationFrame(tick)
  }

  function follow(event: PointerEvent) {
    if (event.pointerType === 'touch') { rest(); return }
    const rect = stage.getBoundingClientRect()
    if (rect.width > 0) aim(Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width)))
  }

  function center() { aim(.5) }

  function sync() {
    const enabled = !disposed && visible && !doc.hidden && !reduce.matches && hover.matches
    if (enabled === tracking) return
    tracking = enabled
    if (enabled) {
      stage.addEventListener('pointerenter', follow, { passive: true })
      stage.addEventListener('pointermove', follow, { passive: true })
      stage.addEventListener('pointerleave', center)
      stage.addEventListener('pointercancel', center)
    } else {
      stage.removeEventListener('pointerenter', follow)
      stage.removeEventListener('pointermove', follow)
      stage.removeEventListener('pointerleave', center)
      stage.removeEventListener('pointercancel', center)
      rest()
    }
  }

  function checkBounds() {
    const r = stage.getBoundingClientRect()
    visible = r.width > 0 && r.height > 0 && r.bottom > 0 && r.right > 0 && r.top < view.innerHeight && r.left < view.innerWidth
    sync()
  }

  paint()
  checkBounds()
  const observer = typeof view.IntersectionObserver === 'function' ? new view.IntersectionObserver(entries => {
    const entry = entries[entries.length - 1]
    visible = entry.isIntersecting && entry.intersectionRect.width > 0 && entry.intersectionRect.height > 0
    sync()
  }) : undefined
  if (observer) observer.observe(stage)
  else {
    view.addEventListener('scroll', checkBounds, { capture: true, passive: true })
    view.addEventListener('resize', checkBounds)
  }
  reduce.addEventListener('change', sync)
  hover.addEventListener('change', sync)
  doc.addEventListener('visibilitychange', sync)
  return () => {
    disposed = true
    sync()
    observer?.disconnect()
    if (!observer) {
      view.removeEventListener('scroll', checkBounds, true)
      view.removeEventListener('resize', checkBounds)
    }
    reduce.removeEventListener('change', sync)
    hover.removeEventListener('change', sync)
    doc.removeEventListener('visibilitychange', sync)
  }
}
