type Spring = { position: number; target: number; velocity: number }

export const spring = (position: number): Spring => ({ position, target: position, velocity: 0 })
export const settled = (s: Spring) => s.position === s.target && s.velocity === 0

const mediaByWindow = new WeakMap<Window, { reduce: MediaQueryList; hover: MediaQueryList }>()

export function motionPreferences(view: Window) {
  let media = mediaByWindow.get(view)
  if (!media) {
    media = { reduce: view.matchMedia('(prefers-reduced-motion: reduce)'), hover: view.matchMedia('(hover: hover)') }
    mediaByWindow.set(view, media)
  }
  return media
}

// Small integration steps keep stiff springs stable across display refresh rates.
export function advance(s: Spring, elapsed: number, stiffness: number, damping: number, mass: number) {
  if (settled(s)) return false
  const steps = Math.max(1, Math.ceil(elapsed * 600))
  const dt = elapsed / steps
  for (let i = 0; i < steps; i++) {
    s.velocity += (stiffness * (s.target - s.position) - damping * s.velocity) / mass * dt
    s.position += s.velocity * dt
  }
  if (Math.abs(s.target - s.position) < .0001 && Math.abs(s.velocity) < .001) {
    s.position = s.target
    s.velocity = 0
  }
  return true
}

export function snap(s: Spring, position: number) {
  s.position = s.target = position
  s.velocity = 0
}
