import { useSyncExternalStore } from 'react'

export type Theme = 'light' | 'dark'
export type ThemePreference = Theme | 'system'
export const themeStorageKey = 'theme'
type ThemeState = { preference: ThemePreference; theme: Theme }
const serverTheme: ThemeState = { preference: 'system', theme: 'light' }
let currentTheme = serverTheme
const themeListeners = new Set<() => void>()

function readPreference(): ThemePreference {
  try {
    const stored = window.localStorage.getItem(themeStorageKey)
    return stored === 'dark' || stored === 'light' ? stored : 'system'
  } catch {
    return currentTheme.preference
  }
}

function applyPreference(preference: ThemePreference) {
  const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches
  const theme = preference === 'system' ? (prefersDark ? 'dark' : 'light') : preference
  document.documentElement.dataset.theme = theme
  if (currentTheme.theme === theme && currentTheme.preference === preference) return
  currentTheme = { theme, preference }
  themeListeners.forEach(listener => listener())
}

// Resolve the first client render before theme-specific images are requested.
if (typeof window !== 'undefined') applyPreference(readPreference())

function setPreference(preference: ThemePreference) {
  try {
    if (preference === 'system') window.localStorage.removeItem(themeStorageKey)
    else window.localStorage.setItem(themeStorageKey, preference)
  } catch {
    // The selection still applies for this page when browser storage is restricted.
  }
  applyPreference(preference)
}

let removeThemeListeners: (() => void) | undefined

function subscribeTheme(listener: () => void) {
  themeListeners.add(listener)
  if (themeListeners.size === 1) {
    const media = window.matchMedia?.('(prefers-color-scheme: dark)')
    const onSystemChange = () => applyPreference(currentTheme.preference)
    const onStorageChange = (event: StorageEvent) => {
      if (event.key === themeStorageKey || event.key === null) applyPreference(readPreference())
    }
    media?.addEventListener('change', onSystemChange)
    window.addEventListener('storage', onStorageChange)
    removeThemeListeners = () => {
      media?.removeEventListener('change', onSystemChange)
      window.removeEventListener('storage', onStorageChange)
    }
    applyPreference(readPreference())
  }
  return () => {
    themeListeners.delete(listener)
    if (!themeListeners.size) removeThemeListeners?.()
  }
}

function toggleTheme() {
  setPreference(currentTheme.theme === 'dark' ? 'light' : 'dark')
}

export function useTheme() {
  const state = useSyncExternalStore(subscribeTheme, () => currentTheme, () => serverTheme)
  return { ...state, setPreference, toggleTheme }
}
