import { useEffect, useRef } from 'react'

/**
 * Custom cursor follower: a large radial glow that drifts behind the
 * pointer and illuminates the UI, plus a crisp neon dot + trailing ring.
 * Runs entirely off React state (refs + rAF) so it never re-renders,
 * and disables itself on coarse pointers / reduced motion.
 */
export default function CursorGlow() {
  const glowRef = useRef(null)
  const ringRef = useRef(null)
  const dotRef = useRef(null)

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    if (!finePointer) return undefined

    const target = { x: window.innerWidth / 2, y: window.innerHeight / 3 }
    const glow = { ...target }
    const ring = { ...target }
    let visible = false
    let rafId

    const onMove = (e) => {
      target.x = e.clientX
      target.y = e.clientY
      if (!visible) {
        visible = true
        if (glowRef.current) glowRef.current.style.opacity = '1'
        if (ringRef.current) ringRef.current.style.opacity = '1'
        if (dotRef.current) dotRef.current.style.opacity = '1'
      }
      // The dot snaps to the cursor instantly for a responsive feel.
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${target.x}px, ${target.y}px, 0)`
      }
    }

    const tick = () => {
      const glowEase = reducedMotion ? 1 : 0.07
      const ringEase = reducedMotion ? 1 : 0.22
      glow.x += (target.x - glow.x) * glowEase
      glow.y += (target.y - glow.y) * glowEase
      ring.x += (target.x - ring.x) * ringEase
      ring.y += (target.y - ring.y) * ringEase
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${glow.x}px, ${glow.y}px, 0)`
      }
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0)`
      }
      rafId = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    rafId = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 hidden overflow-hidden [@media(pointer:fine)]:block"
    >
      {/* Ambient radial glow that lights up nearby panels */}
      <div
        ref={glowRef}
        className="absolute left-0 top-0 h-[42rem] w-[42rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 transition-opacity duration-500"
        style={{
          marginLeft: '-21rem',
          marginTop: '-21rem',
          background:
            'radial-gradient(circle, rgba(56,189,248,0.10) 0%, rgba(168,85,247,0.07) 38%, transparent 70%)',
        }}
      />
      {/* Trailing ring */}
      <div
        ref={ringRef}
        className="absolute left-0 top-0 h-7 w-7 rounded-full border border-volt/40 opacity-0 transition-opacity duration-500"
        style={{ marginLeft: '-0.875rem', marginTop: '-0.875rem' }}
      />
      {/* Neon core dot */}
      <div
        ref={dotRef}
        className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-volt opacity-0 shadow-[0_0_12px_rgba(56,189,248,0.9)] transition-opacity duration-500"
        style={{ marginLeft: '-3px', marginTop: '-3px' }}
      />
    </div>
  )
}
