import { forwardRef, useCallback, useEffect, useId, useMemo, useRef, useState } from 'react'
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, InputHTMLAttributes, KeyboardEvent, ReactNode } from 'react'
import './controls.css'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', type = 'button', className = '', ...props }, ref,
) {
  return <button {...props} ref={ref} type={type} className={`cdc-button cdc-button--${variant} ${className}`.trim()} />
})

export interface IconButtonProps extends Omit<ButtonProps, 'aria-label'> { label: string }

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { label, variant = 'secondary', className = '', ...props }, ref,
) {
  return <Button title={label} {...props} ref={ref} aria-label={label} variant={variant} className={`cdc-icon-button ${className}`.trim()} />
})

export interface ActionLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> { href: string }

export const ActionLink = forwardRef<HTMLAnchorElement, ActionLinkProps>(function ActionLink(
  { className = '', ...props }, ref,
) {
  return <a {...props} ref={ref} className={`cdc-action-link ${className}`.trim()} />
})

export interface CopyButtonProps { value: string; label?: string; className?: string }
type CopyResult = { value: string; manual: boolean }

export function CopyButton({ value, label = 'Copy', className = '' }: CopyButtonProps) {
  const [result, setResult] = useState<CopyResult | null>(null)
  const latestAttempt = useRef(0)
  const field = useRef<HTMLTextAreaElement>(null)
  const active = result?.value === value ? result : null
  useEffect(() => {
    if (!active) return
    if (active.manual) {
      field.current?.focus({ preventScroll: true })
      field.current?.select()
      return
    }
    const timeout = window.setTimeout(() => setResult(null), 2000)
    return () => window.clearTimeout(timeout)
  }, [active])

  async function copy() {
    const attempt = ++latestAttempt.current
    try {
      await navigator.clipboard.writeText(value)
      if (attempt === latestAttempt.current) setResult({ value, manual: false })
    } catch {
      if (attempt === latestAttempt.current) setResult({ value, manual: true })
    }
  }

  return (
    <div className={`cdc-copy ${className}`.trim()}>
      <Button variant="secondary" onClick={copy}>{active && !active.manual ? 'Copied' : label}</Button>
      <span role="status" className={active?.manual ? 'cdc-help' : 'cdc-sr-only'}>
        {active?.manual ? 'Text selected. Use your device’s copy command.' : active ? 'Copied to clipboard.' : ''}
      </span>
      {active?.manual && <textarea ref={field} aria-label="Text to copy" className="cdc-input" rows={2} readOnly value={value} />}
    </div>
  )
}

export interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string
  hint?: string
  error?: string
}

export const TextInput = forwardRef<HTMLInputElement, TextInputProps>(function TextInput(
  { id, label, hint, error, type = 'text', className = '', 'aria-describedby': describedBy, ...props }, ref,
) {
  const autoId = useId()
  const fieldId = id ?? autoId
  const message = error || hint
  const messageId = `${fieldId}-description`
  const description = [describedBy, message && messageId].filter(Boolean).join(' ') || undefined
  return (
    <div className="cdc-field">
      <label htmlFor={fieldId}>{label}</label>
      <input {...props} ref={ref} id={fieldId} type={type} className={`cdc-input ${className}`.trim()}
        aria-invalid={error ? true : props['aria-invalid']} aria-describedby={description} />
      {message && <span className="cdc-help" id={messageId}>{message}</span>}
    </div>
  )
})

export interface KeyboardTab { id: string; label: string; content: ReactNode }
export interface KeyboardTabsProps {
  label: string
  items: readonly KeyboardTab[]
  value?: string
  defaultValue?: string
  onValueChange?: (id: string) => void
}

export function KeyboardTabs({ label, items, value, defaultValue, onValueChange }: KeyboardTabsProps) {
  const prefix = useId()
  const [local, setLocal] = useState(defaultValue)
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const selected = Math.max(0, items.findIndex(item => item.id === (value ?? local)))

  function select(next: number) {
    if (next === selected) return
    if (value === undefined) setLocal(items[next].id)
    onValueChange?.(items[next].id)
  }

  function onKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    let next: number
    switch (event.key) {
      case 'ArrowLeft': next = (index + items.length - 1) % items.length; break
      case 'ArrowRight': next = (index + 1) % items.length; break
      case 'Home': next = 0; break
      case 'End': next = items.length - 1; break
      default: return
    }
    event.preventDefault()
    select(next)
    refs.current[next]?.focus()
  }

  if (!items.length) return null
  return (
    <div className="cdc-tabs">
      <div role="tablist" aria-label={label} className="cdc-tablist">
        {items.map((item, index) => (
          <button key={item.id} ref={el => { refs.current[index] = el }} type="button" role="tab" id={`${prefix}-tab-${index}`}
            aria-controls={`${prefix}-panel-${index}`} aria-selected={selected === index} tabIndex={selected === index ? 0 : -1}
            onKeyDown={event => onKey(event, index)} onClick={() => select(index)}>{item.label}</button>
        ))}
      </div>
      {items.map((item, index) => (
        <div key={item.id} id={`${prefix}-panel-${index}`} role="tabpanel" tabIndex={0} aria-labelledby={`${prefix}-tab-${index}`}
          hidden={selected !== index} className="cdc-tabpanel">{item.content}</div>
      ))}
    </div>
  )
}

export interface DisclosureProps {
  summary: ReactNode
  children: ReactNode
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
}

export function Disclosure({ summary, children, open, defaultOpen = false, onOpenChange }: DisclosureProps) {
  const [local, setLocal] = useState(defaultOpen)
  const id = useId()
  const expanded = open ?? local
  return (
    <div className="cdc-disclosure">
      <button type="button" aria-expanded={expanded} aria-controls={id} onClick={() => {
        if (open === undefined) setLocal(!expanded)
        onOpenChange?.(!expanded)
      }}>
        {summary}<span className="cdc-chevron" aria-hidden="true" />
      </button>
      <div id={id} hidden={!expanded} className="cdc-disclosure-content">{children}</div>
    </div>
  )
}

export interface ThemeSelectorProps {
  value: 'system' | 'light' | 'dark'
  onValueChange: (value: ThemeSelectorProps['value']) => void
  label?: string
}

export function ThemeSelector({ value, onValueChange, label = 'Color theme' }: ThemeSelectorProps) {
  return (
    <label className="cdc-theme">
      <span className="cdc-theme-icon" aria-hidden="true" />
      <span className="cdc-sr-only">{label}</span>
      <select value={value} onChange={event => onValueChange(event.target.value as ThemeSelectorProps['value'])}>
        <option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option>
      </select>
    </label>
  )
}

export interface CommandItem {
  id: string
  label: string
  group: string
  keywords?: readonly string[]
  href?: string
  onSelect?: () => void
}
export interface CommandPaletteProps {
  items: readonly CommandItem[]
  label?: string
  triggerLabel?: string
  globalShortcut?: boolean
}

function SearchIcon() {
  return <svg aria-hidden="true" width="15" height="15" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
    <circle cx="8.5" cy="8.5" r="5.5" /><path d="m13 13 4 4" strokeLinecap="round" />
  </svg>
}

export function CommandPalette({ items, label = 'Search components', triggerLabel, globalShortcut = false }: CommandPaletteProps) {
  const prefix = useId()
  const trigger = useRef<HTMLButtonElement>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const input = useRef<HTMLInputElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const opener = useRef<HTMLElement | null>(null)
  const backdropDown = useRef(false)
  const [isOpen, setIsOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [cursor, setCursor] = useState(0)
  const [shortcut, setShortcut] = useState('Ctrl K')
  const { groups, results } = useMemo(() => {
    const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean)
    const matches = new Map<string, CommandItem[]>()
    for (const item of items) {
      const searchable = [item.label, item.group, ...(item.keywords ?? [])].join(' ').toLowerCase()
      if (!terms.every(term => searchable.includes(term))) continue
      const group = matches.get(item.group)
      if (group) group.push(item)
      else matches.set(item.group, [item])
    }
    const results: CommandItem[] = []
    const groups = Array.from(matches, ([name, entries]) => {
      const start = results.length
      results.push(...entries)
      return { name, entries, start }
    })
    return { groups, results }
  }, [items, query])
  const active = Math.min(cursor, results.length - 1)
  const listId = `${prefix}-list`
  const optionId = (index: number) => `${prefix}-option-${index}`

  const show = useCallback((source?: HTMLElement) => {
    if (!dialog.current || document.querySelector('dialog[open]')) return
    const focused = document.activeElement
    opener.current = source ?? (focused instanceof HTMLElement && focused !== document.body ? focused : trigger.current)
    setQuery('')
    setCursor(0)
    dialog.current.showModal()
    setIsOpen(true)
    input.current?.focus()
  }, [])

  useEffect(() => {
    if (!globalShortcut) return
    if (/Mac|iPhone|iPad/.test(navigator.platform)) setShortcut('⌘ K')
    function shortcutKey(event: globalThis.KeyboardEvent) {
      if (event.defaultPrevented || event.altKey || event.shiftKey || !(event.metaKey || event.ctrlKey) || event.key.toLowerCase() !== 'k') return
      const openDialog = document.querySelector('dialog[open]')
      if (openDialog && openDialog !== dialog.current) return
      event.preventDefault()
      if (event.repeat) return
      if (dialog.current?.open) dialog.current.close()
      else show()
    }
    document.addEventListener('keydown', shortcutKey)
    return () => document.removeEventListener('keydown', shortcutKey)
  }, [globalShortcut, show])

  useEffect(() => {
    if (isOpen && active >= 0) document.getElementById(`${prefix}-option-${active}`)?.scrollIntoView({ block: 'nearest' })
  }, [active, prefix, isOpen, query])

  function choose(item: CommandItem) {
    dialog.current?.close()
    if (item.onSelect) item.onSelect()
    else if (item.href) window.location.assign(item.href)
  }

  function onSearchKey(event: KeyboardEvent<HTMLInputElement>) {
    if (event.nativeEvent.isComposing || !results.length) return
    let next: number
    switch (event.key) {
      case 'ArrowDown': next = (active + 1) % results.length; break
      case 'ArrowUp': next = (active + results.length - 1) % results.length; break
      case 'Enter': event.preventDefault(); choose(results[active]); return
      default: return
    }
    event.preventDefault()
    setCursor(next)
  }

  return (
    <>
      <button ref={trigger} type="button" className="cdc-palette-trigger" aria-haspopup="dialog"
        aria-expanded={isOpen} aria-controls={`${prefix}-dialog`} onClick={event => show(event.currentTarget)}>
        <SearchIcon /><span>{triggerLabel ?? (globalShortcut ? 'Search' : 'Open command palette')}</span>
        {globalShortcut && <kbd aria-hidden="true">{shortcut}</kbd>}
      </button>
      <dialog ref={dialog} id={`${prefix}-dialog`} className="cdc-palette" aria-label={label}
        onKeyDown={event => {
          if (event.key !== 'Tab') return
          const first = input.current
          const last = closeButton.current
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault()
            last?.focus()
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault()
            first?.focus()
          }
        }}
        onClose={() => {
          setIsOpen(false)
          const previous = opener.current
          if (previous?.isConnected) previous.focus({ preventScroll: true })
          else trigger.current?.focus({ preventScroll: true })
        }}
        onPointerDown={event => {
          const box = event.currentTarget.getBoundingClientRect()
          backdropDown.current = event.target === event.currentTarget &&
            (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)
        }}
        onClick={event => { if (backdropDown.current && event.target === event.currentTarget) dialog.current?.close() }}>
        <div className="cdc-palette-search">
          <SearchIcon />
          <input ref={input} type="text" role="combobox" aria-label={label} placeholder="Search components…"
            autoComplete="off" spellCheck={false} aria-autocomplete="list" aria-expanded={isOpen}
            aria-controls={listId} aria-activedescendant={active >= 0 ? optionId(active) : undefined} value={query}
            onChange={event => { setQuery(event.target.value); setCursor(0) }} onKeyDown={onSearchKey} />
          <button ref={closeButton} type="button" className="cdc-palette-close" aria-label="Close search" onClick={() => dialog.current?.close()}>Esc</button>
        </div>
        <div className="cdc-palette-results" id={listId} role="listbox" aria-label="Commands">
          {groups.map(({ name, entries, start }, groupIndex) => (
            <div key={name} role="group" aria-labelledby={`${prefix}-group-${groupIndex}`}>
              <div className="cdc-palette-group" id={`${prefix}-group-${groupIndex}`}>{name}</div>
              {entries.map((item, offset) => {
                const index = start + offset
                return <div key={item.id} role="option" id={optionId(index)} aria-selected={index === active}
                  className="cdc-palette-option" onPointerMove={event => { if (event.pointerType === 'mouse') setCursor(index) }}
                  onMouseDown={event => event.preventDefault()} onClick={() => choose(item)}>
                  {item.label}<span aria-hidden="true">↵</span>
                </div>
              })}
            </div>
          ))}
        </div>
        {!results.length && <p className="cdc-palette-empty" role="status">No matching commands.</p>}
      </dialog>
    </>
  )
}
