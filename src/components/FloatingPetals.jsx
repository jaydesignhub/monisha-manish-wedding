import React, { useMemo } from 'react'

/**
 * Lightweight, GPU-accelerated floating flower petals & gold dust animation.
 */
export function FloatingPetals({ enabled = true, count = 16 }) {
  const petals = useMemo(() => {
    return Array.from({ length: count }).map((_, idx) => {
      const left = ((idx * 37) % 98) + 1
      const size = 10 + ((idx * 7) % 10)
      const dur = 12 + ((idx * 5) % 10)
      const delay = -((idx * 2.3) % 14)
      const drift = (idx % 2 === 0 ? 1 : -1) * (35 + ((idx * 13) % 55))
      const variant = idx % 3 === 0 ? 'petal--gold' : idx % 3 === 1 ? 'petal--rose' : ''
      return { idx, left, size, dur, delay, drift, variant }
    })
  }, [count])

  if (!enabled) return null

  return (
    <div className="petals-layer" aria-hidden="true">
      {petals.map((p) => (
        <span
          key={p.idx}
          className={`petal ${p.variant}`}
          style={{
            left: `${p.left}%`,
            '--petal-size': `${p.size}px`,
            '--petal-dur': `${p.dur}s`,
            '--petal-delay': `${p.delay}s`,
            '--petal-drift': `${p.drift}px`,
          }}
        />
      ))}
    </div>
  )
}
