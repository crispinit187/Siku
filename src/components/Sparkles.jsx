import { useMemo } from 'react'

import { CROWN_SRC } from './Crown'

const GLYPHS = ['🌸', '💖', '🤍', '🌹', 'crown', '🦋']

// Gentle floating glyphs drifting up the screen.
export default function Sparkles({ count = 14 }) {
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        glyph: GLYPHS[i % GLYPHS.length],
        left: Math.random() * 100,
        size: 14 + Math.random() * 18,
        delay: -Math.random() * 20,
        duration: 16 + Math.random() * 14,
      })),
    [count],
  )
  return (
    <div className="sparkles" aria-hidden="true">
      {items.map((s) => (
        <span
          key={s.id}
          style={{
            left: `${s.left}%`,
            fontSize: s.size,
            animationDelay: `${s.delay}s`,
            animationDuration: `${s.duration}s`,
          }}
        >
          {s.glyph === 'crown' ? <img src={CROWN_SRC} width={s.size + 6} height={s.size + 6} alt="" /> : s.glyph}
        </span>
      ))}
    </div>
  )
}
