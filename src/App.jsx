import { useMemo, useRef, useState } from 'react'
import { Github, RotateCcw, Swords } from 'lucide-react'
import CursorGlow from './components/CursorGlow.jsx'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import CompareCard, { AddSlotCard } from './components/CompareCard.jsx'
import DataMatrix from './components/DataMatrix.jsx'
import { DB, MAX_SLOTS } from './data/hardware.js'

const DEFAULT_PICKS = {
  cpu: ['cpu-14900k', 'cpu-7800x3d'],
  gpu: ['gpu-4090', 'gpu-7900xtx'],
}

export default function App() {
  const [category, setCategory] = useState('cpu')
  const [picks, setPicks] = useState(DEFAULT_PICKS)
  const searchInputRef = useRef(null)

  const devices = useMemo(
    () =>
      picks[category]
        .map((id) => DB[category].find((d) => d.id === id))
        .filter(Boolean),
    [picks, category],
  )

  const pool = useMemo(
    () => DB[category].filter((d) => !picks[category].includes(d.id)),
    [picks, category],
  )

  const addDevice = (id) =>
    setPicks((p) =>
      p[category].includes(id) || p[category].length >= MAX_SLOTS
        ? p
        : { ...p, [category]: [...p[category], id] },
    )

  const removeDevice = (id) =>
    setPicks((p) => ({ ...p, [category]: p[category].filter((x) => x !== id) }))

  const clearAll = () => setPicks((p) => ({ ...p, [category]: [] }))

  const focusSearch = () => {
    searchInputRef.current?.focus()
    searchInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  const slotsLeft = MAX_SLOTS - devices.length

  return (
    <div
      id="top"
      className="relative min-h-screen overflow-x-clip bg-void font-body text-slate-200"
    >
      <CursorGlow />

      {/* ── Fixed backdrop: grid + aurora blobs ── */}
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <div className="bg-grid absolute inset-0" />
        <div className="animate-drift absolute -left-40 -top-40 h-[30rem] w-[30rem] rounded-full bg-cyber/15 blur-[140px]" />
        <div className="animate-drift-slow absolute -right-40 top-1/3 h-[26rem] w-[26rem] rounded-full bg-volt/10 blur-[130px]" />
        <div className="absolute -bottom-32 left-1/3 h-[24rem] w-[24rem] rounded-full bg-ember/[0.07] blur-[120px]" />
      </div>

      <Header category={category} onChange={setCategory} />

      <main className="relative z-10 mx-auto max-w-7xl px-4 pb-10 pt-28 sm:px-6 sm:pt-32">
        <Hero
          category={category}
          pool={pool}
          onAdd={addDevice}
          slotsUsed={devices.length}
          inputRef={searchInputRef}
        />

        {/* ── Loadout: selected contenders ── */}
        <section aria-labelledby="loadout-title" className="mb-6">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2
              id="loadout-title"
              className="flex items-center gap-2.5 font-display text-sm font-semibold uppercase tracking-[0.25em] text-slate-400"
            >
              <Swords size={16} className="text-cyber" aria-hidden="true" />
              current loadout
              <span className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[11px] tracking-normal text-slate-500">
                {devices.length}/{MAX_SLOTS}
              </span>
            </h2>
            {devices.length > 0 && (
              <button
                type="button"
                onClick={clearAll}
                className="flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-500 transition-all duration-300 hover:bg-white/5 hover:text-slate-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt"
              >
                <RotateCcw size={12} aria-hidden="true" />
                reset
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {devices.map((device, i) => (
              <CompareCard
                key={device.id}
                device={device}
                category={category}
                onRemove={removeDevice}
                index={i}
              />
            ))}
            {slotsLeft > 0 && (
              <AddSlotCard
                category={category}
                slotsLeft={slotsLeft}
                onClick={focusSearch}
                index={devices.length}
              />
            )}
          </div>
        </section>

        {/* ── Comparison matrix ── */}
        <section aria-label="Specification comparison matrix">
          <DataMatrix devices={devices} category={category} />
        </section>

        {/* ── Footer ── */}
        <footer className="mt-16 flex flex-col items-center justify-between gap-3 border-t border-white/5 pt-6 font-mono text-[11px] text-slate-600 sm:flex-row">
          <span>
            CORE<span className="text-volt">//</span>VS · 2026 — silicon duel lab
          </span>
          <span className="flex items-center gap-4">
            <span>react + tailwind · mock data</span>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub repository"
              className="cursor-pointer text-slate-500 transition-colors duration-300 hover:text-white"
            >
              <Github size={14} aria-hidden="true" />
            </a>
          </span>
        </footer>
      </main>
    </div>
  )
}
