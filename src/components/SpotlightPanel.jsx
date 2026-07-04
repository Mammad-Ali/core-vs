import { useCallback, useRef } from 'react'

/**
 * Glass panel whose inner glow follows the mouse (see .spotlight in
 * index.css). Position is written straight to CSS variables — no
 * re-renders on mousemove.
 */
export default function SpotlightPanel({ as: Tag = 'div', className = '', children, ...rest }) {
  const ref = useRef(null)

  const onMouseMove = useCallback((e) => {
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    el.style.setProperty('--sx', `${e.clientX - rect.left}px`)
    el.style.setProperty('--sy', `${e.clientY - rect.top}px`)
  }, [])

  return (
    <Tag
      ref={ref}
      onMouseMove={onMouseMove}
      className={`spotlight ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  )
}
