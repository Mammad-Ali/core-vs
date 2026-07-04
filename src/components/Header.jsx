import { CircuitBoard, Cpu, Github, Zap } from 'lucide-react'

function CategoryToggle({ category, onChange }) {
  const isGpu = category === 'gpu'
  return (
    <div
      role="tablist"
      aria-label="Component category"
      className="relative flex items-center rounded-full border border-white/10 bg-white/[0.04] p-1"
    >
      {/* Sliding neon indicator */}
      <span
        aria-hidden="true"
        className={`absolute bottom-1 left-1 top-1 w-20 rounded-full bg-gradient-to-r from-volt to-cyber shadow-[0_0_18px_rgba(56,189,248,0.35)] transition-transform duration-300 ease-out sm:w-24 ${
          isGpu ? 'translate-x-full' : 'translate-x-0'
        }`}
      />
      {[
        { key: 'cpu', label: 'CPUs', Icon: Cpu },
        { key: 'gpu', label: 'GPUs', Icon: CircuitBoard },
      ].map(({ key, label, Icon }) => {
        const active = category === key
        return (
          <button
            key={key}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(key)}
            className={`relative z-10 flex w-20 cursor-pointer items-center justify-center gap-1.5 rounded-full py-1.5 font-display text-sm transition-colors duration-300 sm:w-24 ${
              active
                ? 'font-semibold text-slate-950'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Icon size={15} strokeWidth={2.2} aria-hidden="true" />
            {label}
          </button>
        )
      })}
    </div>
  )
}

export default function Header({ category, onChange }) {
  return (
    <header className="fixed inset-x-0 top-0 z-30 px-4 pt-4 sm:px-6">
      <div className="glass mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-2xl px-4 py-3">
        {/* Brand */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-volt"
          aria-label="CORE//VS home"
        >
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-volt to-cyber shadow-[0_0_20px_rgba(168,85,247,0.4)] transition-shadow duration-300 group-hover:shadow-[0_0_28px_rgba(56,189,248,0.55)]">
            <Zap size={18} className="text-slate-950" aria-hidden="true" />
          </span>
          <span className="hidden flex-col leading-none sm:flex">
            <span className="font-display text-lg font-bold tracking-widest text-white">
              CORE
              <span className="bg-gradient-to-r from-volt to-cyber bg-clip-text text-transparent">
                //VS
              </span>
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-slate-500">
              silicon duel lab
            </span>
          </span>
        </a>

        {/* Category toggle */}
        <CategoryToggle category={category} onChange={onChange} />

        {/* Docs / GitHub */}
        <a
          href="https://github.com"
          target="_blank"
          rel="noreferrer"
          aria-label="View source on GitHub"
          className="flex cursor-pointer items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-slate-400 transition-all duration-300 hover:border-volt/40 hover:text-white hover:shadow-[0_0_16px_rgba(56,189,248,0.25)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-volt"
        >
          <Github size={16} aria-hidden="true" />
          <span className="hidden font-mono text-xs md:inline">docs</span>
        </a>
      </div>
    </header>
  )
}
