import { Flame, Gauge, Layers, MemoryStick, Plus, X } from 'lucide-react'
import SpotlightPanel from './SpotlightPanel.jsx'
import { BRAND_STYLES, MAX_SLOTS } from '../data/hardware.js'

function MiniStat({ Icon, value, label }) {
  return (
    <div className="flex items-center gap-2">
      <Icon size={14} className="shrink-0 text-slate-500" aria-hidden="true" />
      <div className="min-w-0 leading-tight">
        <div className="truncate font-mono text-sm font-medium text-slate-200">{value}</div>
        <div className="font-mono text-[10px] uppercase tracking-wider text-slate-600">
          {label}
        </div>
      </div>
    </div>
  )
}

export default function CompareCard({ device, category, onRemove, index }) {
  const brand = BRAND_STYLES[device.brand]
  const stats =
    category === 'cpu'
      ? [
          {
            Icon: Layers,
            value: `${device.specs.cores}C / ${device.specs.threads}T`,
            label: device.specs.coreLayout,
          },
          {
            Icon: Gauge,
            value: `${device.specs.boostClock.toFixed(1)} GHz`,
            label: 'max boost',
          },
        ]
      : [
          {
            Icon: MemoryStick,
            value: `${device.specs.vramGB} GB`,
            label: device.specs.vramType,
          },
          {
            Icon: Flame,
            value: `${device.specs.tgp} W`,
            label: 'total power',
          },
        ]

  return (
    <SpotlightPanel
      as="article"
      className="glass animate-rise group relative overflow-hidden rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-white/25 hover:shadow-[0_16px_40px_rgba(0,0,0,0.45)]"
      style={{ animationDelay: `${index * 70}ms` }}
      aria-label={`${device.name} comparison slot`}
    >
      {/* Brand-tinted top edge */}
      <span
        aria-hidden="true"
        className={`absolute inset-x-4 top-0 h-px bg-gradient-to-r from-transparent to-transparent ${brand.line}`}
      />

      <button
        type="button"
        onClick={() => onRemove(device.id)}
        aria-label={`Remove ${device.name} from comparison`}
        className="absolute right-3 top-3 grid h-8 w-8 cursor-pointer place-items-center rounded-full text-slate-500 opacity-70 transition-all duration-300 hover:bg-red-400/10 hover:text-red-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-400 group-hover:opacity-100"
      >
        <X size={15} aria-hidden="true" />
      </button>

      <span
        className={`inline-block rounded-md border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${brand.chip}`}
      >
        {device.brand}
      </span>

      <h3 className="mt-3 pr-8 font-display text-lg font-semibold leading-snug text-white">
        {device.name}
      </h3>
      <p className="mt-1 font-mono text-[11px] text-slate-500">{device.tier}</p>

      <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/5 pt-4">
        {stats.map((s) => (
          <MiniStat key={s.label} {...s} />
        ))}
      </div>
    </SpotlightPanel>
  )
}

export function AddSlotCard({ category, slotsLeft, onClick, index }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Add a ${category === 'cpu' ? 'CPU' : 'GPU'} — focuses the search bar`}
      className="animate-rise group flex min-h-44 cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-white/15 bg-white/[0.015] p-5 text-slate-500 transition-all duration-300 hover:border-volt/50 hover:bg-volt/[0.04] hover:text-slate-300 hover:shadow-[0_0_24px_rgba(56,189,248,0.12)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt"
      style={{ animationDelay: `${index * 70}ms` }}
    >
      <span className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/[0.04] transition-all duration-300 group-hover:border-volt/50 group-hover:shadow-[0_0_16px_rgba(56,189,248,0.35)]">
        <Plus size={18} aria-hidden="true" />
      </span>
      <span className="font-display text-sm font-medium">
        Add {category === 'cpu' ? 'CPU' : 'GPU'}
      </span>
      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-600">
        {slotsLeft} of {MAX_SLOTS} slots free
      </span>
    </button>
  )
}
