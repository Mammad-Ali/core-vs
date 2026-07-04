import { useEffect, useMemo, useRef, useState } from 'react'
import { CornerDownLeft, Plus, Search, SearchX } from 'lucide-react'
import { BRAND_STYLES, MAX_SLOTS } from '../data/hardware.js'

function quickSpec(device, category) {
  if (category === 'cpu') {
    return `${device.specs.cores}C/${device.specs.threads}T · ${device.specs.boostClock.toFixed(1)} GHz`
  }
  return `${device.specs.vramGB} GB ${device.specs.vramType} · ${device.specs.tgp} W`
}

/**
 * Autocomplete search over the current category. Supports mouse and
 * full keyboard control (arrows / enter / escape), and quick-add chips.
 */
export default function SearchBar({ category, pool, onAdd, slotsUsed, inputRef }) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [highlight, setHighlight] = useState(0)
  const boxRef = useRef(null)
  const full = slotsUsed >= MAX_SLOTS

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase()
    return pool
      .filter((d) => !q || `${d.brand} ${d.name}`.toLowerCase().includes(q))
      .slice(0, 6)
  }, [query, pool])

  useEffect(() => setHighlight(0), [query, category])
  useEffect(() => setQuery(''), [category])

  useEffect(() => {
    const close = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  const add = (device) => {
    onAdd(device.id)
    setQuery('')
    setOpen(false)
    inputRef.current?.focus()
  }

  const onKeyDown = (e) => {
    if (e.key === 'Escape') {
      setOpen(false)
      return
    }
    if (!open && (e.key === 'ArrowDown' || e.key === 'Enter')) setOpen(true)
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setHighlight((h) => Math.min(h + 1, matches.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setHighlight((h) => Math.max(h - 1, 0))
    } else if (e.key === 'Enter' && open && matches[highlight]) {
      e.preventDefault()
      add(matches[highlight])
    }
  }

  const label = category === 'cpu' ? 'processor' : 'graphics card'

  return (
    <div ref={boxRef} className="mx-auto w-full max-w-xl">
      <label htmlFor="component-search" className="sr-only">
        Search for a {label} to add to the comparison
      </label>

      {/* Relative wrapper anchors the dropdown directly under the input */}
      <div className="relative">
        <div
          className={`glass flex items-center gap-3 rounded-2xl px-4 py-3.5 transition-all duration-300 focus-within:border-volt/50 focus-within:shadow-[0_0_30px_rgba(56,189,248,0.18)] ${
            full ? 'opacity-60' : ''
          }`}
        >
          <Search size={18} className="shrink-0 text-slate-500" aria-hidden="true" />
          <input
            id="component-search"
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded={open}
            aria-controls="component-search-list"
            aria-autocomplete="list"
            autoComplete="off"
            disabled={full}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setOpen(true)
            }}
            onFocus={() => setOpen(true)}
            onKeyDown={onKeyDown}
            placeholder={
              full
                ? `All ${MAX_SLOTS} slots deployed — remove one to swap`
                : `Search ${category === 'cpu' ? 'CPUs — try “Ryzen” or “i9”' : 'GPUs — try “RTX” or “XTX”'}`
            }
            className="w-full bg-transparent font-body text-base text-white placeholder:text-slate-500 focus:outline-none disabled:cursor-not-allowed"
          />
          <kbd className="hidden shrink-0 items-center gap-1 rounded-md border border-white/10 bg-white/5 px-2 py-1 font-mono text-[10px] text-slate-500 sm:flex">
            <CornerDownLeft size={10} aria-hidden="true" /> add
          </kbd>
        </div>

        {/* Dropdown */}
        {open && !full && (
          <ul
            id="component-search-list"
            role="listbox"
            aria-label={`Matching ${label}s`}
            className="glass-heavy absolute inset-x-0 top-full z-20 mt-2 overflow-hidden rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.55)]"
          >
            {matches.length === 0 && (
              <li className="flex items-center gap-3 px-4 py-4 text-sm text-slate-500">
                <SearchX size={16} aria-hidden="true" />
                {pool.length === 0
                  ? `Every ${label} is already in the arena.`
                  : `No ${label} matches “${query}”.`}
              </li>
            )}
            {matches.map((device, i) => {
              const brand = BRAND_STYLES[device.brand]
              return (
                <li key={device.id} role="option" aria-selected={i === highlight}>
                  <button
                    type="button"
                    onClick={() => add(device)}
                    onMouseEnter={() => setHighlight(i)}
                    className={`flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors duration-200 ${
                      i === highlight ? 'bg-white/[0.07]' : ''
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-3">
                      <span
                        className={`shrink-0 rounded-md border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${brand.chip}`}
                      >
                        {device.brand}
                      </span>
                      <span className="truncate font-display text-sm font-medium text-white">
                        {device.name}
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-2 font-mono text-xs text-slate-500">
                      {quickSpec(device, category)}
                      <Plus
                        size={14}
                        className={`transition-colors duration-200 ${
                          i === highlight ? 'text-ember' : 'text-slate-600'
                        }`}
                        aria-hidden="true"
                      />
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        )}
      </div>

      {/* Quick-add chips */}
      {!full && pool.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-600">
            quick add
          </span>
          {pool.slice(0, 3).map((device) => (
            <button
              key={device.id}
              type="button"
              onClick={() => add(device)}
              className="flex cursor-pointer items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300 transition-all duration-300 hover:border-cyber/50 hover:bg-cyber/10 hover:text-white hover:shadow-[0_0_14px_rgba(168,85,247,0.25)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt"
            >
              <Plus size={12} aria-hidden="true" />
              {device.name}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
