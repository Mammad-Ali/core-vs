import SearchBar from './SearchBar.jsx'
import { DB } from '../data/hardware.js'

export default function Hero({ category, pool, onAdd, slotsUsed, inputRef }) {
  return (
    <section className="relative pb-14 pt-10 text-center sm:pt-16" aria-labelledby="hero-title">
      {/* Status badge */}
      <div className="animate-rise mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 font-mono text-[11px] uppercase tracking-[0.24em] text-slate-400">
        <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-ember shadow-[0_0_8px_rgba(52,211,153,0.9)]" />
        next-gen comparison engine
      </div>

      <h1
        id="hero-title"
        className="animate-rise mx-auto max-w-4xl font-display text-4xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-7xl"
        style={{ animationDelay: '80ms' }}
      >
        Choose your
        <span className="mt-1 block animate-gradient-x bg-gradient-to-r from-volt via-cyber to-ember bg-[length:200%_auto] bg-clip-text pb-2 text-transparent">
          silicon champion
        </span>
      </h1>

      <p
        className="animate-rise mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg"
        style={{ animationDelay: '160ms' }}
      >
        Pit flagship {category === 'cpu' ? 'processors' : 'graphics cards'} against
        each other in a live spec matrix. Winning stats light up in emerald —
        no benchmarks tab-hopping required.
      </p>

      {/* z-20 keeps the autocomplete dropdown above later animated siblings */}
      <div className="animate-rise relative z-20 mt-9" style={{ animationDelay: '240ms' }}>
        <SearchBar
          category={category}
          pool={pool}
          onAdd={onAdd}
          slotsUsed={slotsUsed}
          inputRef={inputRef}
        />
      </div>

      {/* Data footprint strip */}
      <div
        className="animate-rise mt-8 flex items-center justify-center gap-6 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-600"
        style={{ animationDelay: '320ms' }}
      >
        <span>
          <span className="text-volt">{DB.cpu.length}</span> cpus
        </span>
        <span className="h-3 w-px bg-white/10" aria-hidden="true" />
        <span>
          <span className="text-cyber">{DB.gpu.length}</span> gpus
        </span>
        <span className="h-3 w-px bg-white/10" aria-hidden="true" />
        <span>
          <span className="text-ember">30+</span> data points
        </span>
      </div>
    </section>
  )
}
