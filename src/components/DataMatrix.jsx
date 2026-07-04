import {
  Activity,
  ArrowDown,
  Box,
  Clock,
  Crown,
  Database,
  Flame,
  Gauge,
  Layers,
  MemoryStick,
  Microscope,
  ScanLine,
  Sparkles,
  SlidersHorizontal,
} from 'lucide-react'
import SpotlightPanel from './SpotlightPanel.jsx'
import { BRAND_STYLES } from '../data/hardware.js'

/* ── Row definitions ─────────────────────────────────────────────
 * get     → numeric value used for winner detection (omit for text rows)
 * better  → 'high' | 'low' | undefined (no winner highlight)
 */
const SPEC_ROWS = {
  cpu: [
    {
      key: 'cores',
      label: 'Cores / Threads',
      Icon: Layers,
      get: (d) => d.specs.cores,
      fmt: (d) => `${d.specs.cores}C / ${d.specs.threads}T`,
      better: 'high',
    },
    {
      key: 'base',
      label: 'Base Clock',
      Icon: Clock,
      get: (d) => d.specs.baseClock,
      fmt: (d) => `${d.specs.baseClock.toFixed(1)} GHz`,
      better: 'high',
    },
    {
      key: 'boost',
      label: 'Boost Clock',
      Icon: Gauge,
      get: (d) => d.specs.boostClock,
      fmt: (d) => `${d.specs.boostClock.toFixed(1)} GHz`,
      better: 'high',
    },
    {
      key: 'arch',
      label: 'Architecture',
      Icon: Box,
      fmt: (d) => d.specs.architecture,
    },
    {
      key: 'cache',
      label: 'L3 Cache',
      Icon: Database,
      get: (d) => d.specs.cacheMB,
      fmt: (d) => `${d.specs.cacheMB} MB`,
      better: 'high',
    },
    {
      key: 'tdp',
      label: 'TDP (max)',
      Icon: Flame,
      get: (d) => d.specs.tdp,
      fmt: (d) => `${d.specs.tdp} W`,
      better: 'low',
    },
    {
      key: 'node',
      label: 'Process Node',
      Icon: Microscope,
      get: (d) => d.specs.nodeNm,
      fmt: (d) => d.specs.node,
      better: 'low',
    },
  ],
  gpu: [
    {
      key: 'vram',
      label: 'VRAM Size / Type',
      Icon: MemoryStick,
      get: (d) => d.specs.vramGB,
      fmt: (d) => `${d.specs.vramGB} GB ${d.specs.vramType}`,
      better: 'high',
    },
    {
      key: 'boost',
      label: 'Core Clock (boost)',
      Icon: Gauge,
      get: (d) => d.specs.boostClock,
      fmt: (d) => `${d.specs.boostClock.toFixed(2)} GHz`,
      better: 'high',
    },
    {
      key: 'bus',
      label: 'Memory Bus',
      Icon: Activity,
      get: (d) => d.specs.busWidth,
      fmt: (d) => `${d.specs.busWidth}-bit`,
      better: 'high',
    },
    {
      key: 'rt',
      label: 'RT Cores / Accelerators',
      Icon: Sparkles,
      get: (d) => d.specs.rtCores,
      fmt: (d) => `${d.specs.rtCores}`,
      better: 'high',
    },
    {
      key: 'tgp',
      label: 'TGP',
      Icon: Flame,
      get: (d) => d.specs.tgp,
      fmt: (d) => `${d.specs.tgp} W`,
      better: 'low',
    },
    {
      key: 'arch',
      label: 'Architecture',
      Icon: Box,
      fmt: (d) => d.specs.architecture,
    },
  ],
}

const BAR_ROWS = {
  cpu: [
    {
      key: 'single',
      label: 'Single-Core',
      sub: 'Cinebench R23 · pts',
      get: (d) => d.benchmarks.singleCore,
      fmt: (v) => v.toLocaleString('en-US'),
    },
    {
      key: 'multi',
      label: 'Multi-Core',
      sub: 'Cinebench R23 · pts',
      get: (d) => d.benchmarks.multiCore,
      fmt: (v) => v.toLocaleString('en-US'),
    },
    {
      key: 'gaming',
      label: 'Gaming Index',
      sub: 'relative 1080p avg',
      get: (d) => d.benchmarks.gamingIndex,
      fmt: (v) => `${v}%`,
    },
  ],
  gpu: [
    {
      key: 'cyberpunk',
      label: 'Cyberpunk 2077',
      sub: '1440p Ultra RT · FPS',
      get: (d) => d.fps.cyberpunk,
      fmt: (v) => `${v}`,
    },
    {
      key: 'warzone',
      label: 'CoD: Warzone',
      sub: '1440p Ultra · FPS',
      get: (d) => d.fps.warzone,
      fmt: (v) => `${v}`,
    },
    {
      key: 'alanwake',
      label: 'Alan Wake 2',
      sub: '1440p High · FPS',
      get: (d) => d.fps.alanwake,
      fmt: (v) => `${v}`,
    },
  ],
}

/** Devices holding the best value for a row (empty set when no contest). */
function winnersOf(devices, get, better) {
  if (!get || !better || devices.length < 2) return new Set()
  const values = devices.map(get)
  const best = better === 'high' ? Math.max(...values) : Math.min(...values)
  if (values.every((v) => v === best)) return new Set() // dead heat — nobody glows
  return new Set(devices.filter((_, i) => values[i] === best).map((d) => d.id))
}

function SectionRow({ label, Icon, columns }) {
  return (
    <div
      className="flex items-center gap-2 border-t border-white/10 bg-white/[0.025] px-4 py-2.5 font-mono text-[10px] uppercase tracking-[0.3em] text-slate-500"
      style={{ gridColumn: `1 / span ${columns}` }}
      role="rowheader"
    >
      <Icon size={12} aria-hidden="true" />
      {label}
    </div>
  )
}

const winnerCell =
  'bg-ember/[0.07] text-ember shadow-[inset_0_0_24px_rgba(52,211,153,0.07)]'

export default function DataMatrix({ devices, category }) {
  const specRows = SPEC_ROWS[category]
  const barRows = BAR_ROWS[category]
  const cols = devices.length + 1

  if (devices.length === 0) {
    return (
      <SpotlightPanel className="glass flex flex-col items-center gap-3 rounded-2xl px-6 py-16 text-center">
        <ScanLine size={28} className="text-slate-600" aria-hidden="true" />
        <p className="font-display text-lg text-slate-300">The arena is empty</p>
        <p className="max-w-sm text-sm text-slate-500">
          Search above or hit a quick-add chip to drop your first
          {category === 'cpu' ? ' processor ' : ' graphics card '}
          into the matrix.
        </p>
      </SpotlightPanel>
    )
  }

  return (
    <SpotlightPanel className="glass overflow-hidden rounded-2xl">
      {devices.length === 1 && (
        <div className="flex items-center gap-2 border-b border-white/5 bg-cyber/[0.06] px-5 py-3 text-sm text-slate-400">
          <SlidersHorizontal size={14} className="text-cyber" aria-hidden="true" />
          Add one more contender to unlock emerald winner highlights.
        </div>
      )}

      <div className="neo-scroll overflow-x-auto">
        <div
          role="table"
          aria-label={`${category === 'cpu' ? 'CPU' : 'GPU'} specification comparison`}
          className="grid"
          style={{
            gridTemplateColumns: `minmax(158px, 210px) repeat(${devices.length}, minmax(158px, 1fr))`,
            minWidth: `${170 + devices.length * 165}px`,
          }}
        >
          {/* ── Column headers ── */}
          <div className="sticky left-0 z-10 bg-panel/95 px-4 py-4 font-mono text-[10px] uppercase tracking-[0.25em] text-slate-500 backdrop-blur-md">
            spec
            <span className="mt-0.5 block text-slate-600">
              {devices.length} unit{devices.length > 1 ? 's' : ''} docked
            </span>
          </div>
          {devices.map((d) => (
            <div key={d.id} className="px-4 py-4">
              <div className="flex items-center gap-2">
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{
                    backgroundColor: BRAND_STYLES[d.brand].dot,
                    boxShadow: `0 0 8px ${BRAND_STYLES[d.brand].dot}`,
                  }}
                  aria-hidden="true"
                />
                <span className="truncate font-display text-sm font-semibold text-white">
                  {d.name}
                </span>
              </div>
              <span className="mt-0.5 block font-mono text-[10px] uppercase tracking-wider text-slate-600">
                {d.brand}
              </span>
            </div>
          ))}

          {/* ── Spec rows ── */}
          <SectionRow label="core specs" Icon={Box} columns={cols} />
          {specRows.map((row) => {
            const winners = winnersOf(devices, row.get, row.better)
            return (
              <div key={row.key} role="row" className="contents">
                <div className="sticky left-0 z-10 flex items-center gap-2.5 border-t border-white/5 bg-panel/95 px-4 py-3.5 backdrop-blur-md">
                  <row.Icon size={14} className="shrink-0 text-slate-500" aria-hidden="true" />
                  <span className="text-sm text-slate-400">{row.label}</span>
                  {row.better === 'low' && (
                    <span
                      className="ml-auto flex items-center gap-0.5 rounded border border-white/10 px-1 py-0.5 font-mono text-[9px] uppercase text-slate-600"
                      title="Lower value wins this row"
                    >
                      <ArrowDown size={9} aria-hidden="true" />
                      wins
                    </span>
                  )}
                </div>
                {devices.map((d) => {
                  const won = winners.has(d.id)
                  return (
                    <div
                      key={d.id}
                      className={`flex items-center gap-1.5 border-t border-white/5 px-4 py-3.5 font-mono text-sm transition-colors duration-300 ${
                        won ? winnerCell + ' font-semibold' : 'text-slate-300'
                      }`}
                    >
                      {row.fmt(d)}
                      {won && (
                        <Crown
                          size={12}
                          className="shrink-0 text-ember drop-shadow-[0_0_6px_rgba(52,211,153,0.8)]"
                          aria-label="Best in row"
                        />
                      )}
                    </div>
                  )
                })}
              </div>
            )
          })}

          {/* ── Benchmark bars ── */}
          <SectionRow
            label={category === 'cpu' ? 'benchmark performance' : 'estimated in-game fps'}
            Icon={Activity}
            columns={cols}
          />
          {barRows.map((row) => {
            const values = devices.map(row.get)
            const max = Math.max(...values)
            const winners = winnersOf(devices, row.get, 'high')
            return (
              <div key={row.key} role="row" className="contents">
                <div className="sticky left-0 z-10 flex flex-col justify-center border-t border-white/5 bg-panel/95 px-4 py-3.5 backdrop-blur-md">
                  <span className="text-sm text-slate-400">{row.label}</span>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-slate-600">
                    {row.sub}
                  </span>
                </div>
                {devices.map((d, i) => {
                  const won = winners.has(d.id)
                  const pct = Math.max(6, Math.round((values[i] / max) * 100))
                  return (
                    <div
                      key={d.id}
                      className={`flex flex-col justify-center gap-2 border-t border-white/5 px-4 py-3.5 transition-colors duration-300 ${
                        won ? winnerCell : ''
                      }`}
                    >
                      <div className="flex items-center gap-1.5 font-mono text-sm">
                        <span className={won ? 'font-semibold text-ember' : 'text-slate-300'}>
                          {row.fmt(values[i])}
                        </span>
                        {won && (
                          <Crown
                            size={12}
                            className="shrink-0 text-ember drop-shadow-[0_0_6px_rgba(52,211,153,0.8)]"
                            aria-label="Best in row"
                          />
                        )}
                      </div>
                      <div
                        className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]"
                        role="meter"
                        aria-valuemin={0}
                        aria-valuemax={max}
                        aria-valuenow={values[i]}
                        aria-label={`${d.name} — ${row.label}`}
                      >
                        <div
                          className={`h-full rounded-full transition-all duration-700 ease-out ${
                            won
                              ? 'bg-gradient-to-r from-ember to-teal-300 shadow-[0_0_10px_rgba(52,211,153,0.7)]'
                              : 'bg-gradient-to-r from-volt to-cyber'
                          }`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  )
                })}
              </div>
            )
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-white/10 bg-white/[0.02] px-5 py-3.5 font-mono text-[11px] text-slate-500">
        <span className="flex items-center gap-1.5">
          <Crown size={12} className="text-ember" aria-hidden="true" />
          category winner
        </span>
        <span className="flex items-center gap-1.5">
          <ArrowDown size={12} aria-hidden="true" />
          TDP / TGP / node — lower wins
        </span>
        <span className="ml-auto hidden text-slate-600 sm:block">
          mock data · representative launch specs
        </span>
      </div>
    </SpotlightPanel>
  )
}
