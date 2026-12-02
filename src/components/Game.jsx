import { useCallback, useEffect, useRef, useState } from 'react'
import Section from './Section'
import { CROWN_SRC } from './Crown'

const W = 560
const H = 420
const DURATION = 30
const KINDS = [
  { glyph: '💖', points: 1, weight: 55 },
  { glyph: 'crown', points: 3, weight: 15 },
  { glyph: '🌹', points: 2, weight: 15 },
  { glyph: '🥀', points: -2, weight: 15 }, // wilted rose
]

function pickKind() {
  let r = Math.random() * 100
  for (const k of KINDS) {
    if ((r -= k.weight) < 0) return k
  }
  return KINDS[0]
}

function endMessage(score) {
  if (score >= 45) return 'Royal perfection! You have collected the whole kingdom’s love. 💖'
  if (score >= 28) return 'Wonderful! Even Ember-Toes the dragon is impressed. 💗'
  if (score >= 12) return 'Lovely catch, Your Highness! Try once more for a crown. 💖'
  return 'A sweet start! The hearts were just shy. Play again? 🌹'
}

const crownImg = new Image()
crownImg.src = CROWN_SRC

const readBest = () => {
  try {
    return Number(localStorage.getItem('siku-best')) || 0
  } catch {
    return 0
  }
}

export default function Game() {
  const canvasRef = useRef(null)
  const game = useRef(null)
  const raf = useRef(0)
  const [status, setStatus] = useState('idle')
  const [score, setScore] = useState(0)
  const [time, setTime] = useState(DURATION)
  const [best, setBest] = useState(readBest)

  const draw = useCallback((g) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    ctx.clearRect(0, 0, W, H)
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.font = '34px serif'
    for (const it of g.items) {
      if (it.kind.glyph === 'crown') {
        if (crownImg.complete && crownImg.naturalWidth) ctx.drawImage(crownImg, it.x - 22, it.y - 22, 44, 44)
      } else ctx.fillText(it.kind.glyph, it.x, it.y)
    }
    ctx.font = '52px serif'
    ctx.fillText('👸', g.px, H - 40)
  }, [])

  const stop = useCallback(() => cancelAnimationFrame(raf.current), [])

  const start = () => {
    stop()
    game.current = {
      px: W / 2,
      items: [],
      spawn: 0,
      elapsed: 0,
      score: 0,
      last: performance.now(),
      keys: { left: false, right: false },
      lastSecond: DURATION,
    }
    setScore(0)
    setTime(DURATION)
    setStatus('playing')
    const tick = (now) => {
      const g = game.current
      const dt = Math.min(0.05, (now - g.last) / 1000)
      g.last = now
      g.elapsed += dt
      const speedUp = 1 + g.elapsed / 40

      if (g.keys.left) g.px -= 460 * dt
      if (g.keys.right) g.px += 460 * dt
      g.px = Math.max(30, Math.min(W - 30, g.px))

      g.spawn -= dt
      if (g.spawn <= 0) {
        g.items.push({ x: 24 + Math.random() * (W - 48), y: -20, v: (110 + Math.random() * 90) * speedUp, kind: pickKind() })
        g.spawn = Math.max(0.28, 0.65 - g.elapsed / 90)
      }

      let changed = false
      g.items = g.items.filter((it) => {
        it.y += it.v * dt
        if (it.y > H - 66 && it.y < H - 10 && Math.abs(it.x - g.px) < 42) {
          g.score = Math.max(0, g.score + it.kind.points)
          changed = true
          return false
        }
        return it.y < H + 30
      })
      if (changed) setScore(g.score)

      const left = Math.max(0, Math.ceil(DURATION - g.elapsed))
      if (left !== g.lastSecond) {
        g.lastSecond = left
        setTime(left)
      }
      draw(g)

      if (g.elapsed >= DURATION) {
        setStatus('over')
        setBest((b) => {
          const nb = Math.max(b, g.score)
          try {
            localStorage.setItem('siku-best', String(nb))
          } catch {
            /* storage unavailable */
          }
          return nb
        })
        return
      }
      raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
  }

  useEffect(() => stop, [stop])

  useEffect(() => {
    const set = (down) => (e) => {
      const g = game.current
      if (!g) return
      if (e.key === 'ArrowLeft' || e.key === 'a') g.keys.left = down
      if (e.key === 'ArrowRight' || e.key === 'd') g.keys.right = down
    }
    const dn = set(true)
    const up = set(false)
    window.addEventListener('keydown', dn)
    window.addEventListener('keyup', up)
    return () => {
      window.removeEventListener('keydown', dn)
      window.removeEventListener('keyup', up)
    }
  }, [])

  const onMove = (e) => {
    const g = game.current
    if (!g || status !== 'playing') return
    const rect = canvasRef.current.getBoundingClientRect()
    g.px = ((e.clientX - rect.left) / rect.width) * W
  }

  return (
    <Section id="game" eyebrow="A little royal game" title="Catch the Love">
      <div className="game glass">
        <div className="game-hud">
          <span>💖 {score}</span>
          <span>⏳ {time}s</span>
          <span>🏆 {best}</span>
        </div>
        <div className="game-stage">
          <canvas
            ref={canvasRef}
            width={W}
            height={H}
            onPointerMove={onMove}
            onPointerDown={onMove}
          />
          {status !== 'playing' && (
            <div className="game-overlay">
              {status === 'idle' ? (
                <>
                  <h3 className="script">Help the princess!</h3>
                  <p>
                    Move to catch 💖 (+1), 🌹 (+2) and crowns (+3). Dodge the wilted roses 🥀 (−2).
                    Use your finger, mouse, or ← → keys. You have 30 seconds.
                  </p>
                </>
              ) : (
                <>
                  <h3 className="script">{score} points!</h3>
                  <p>{endMessage(score)}</p>
                </>
              )}
              <button className="btn" onClick={start}>
                {status === 'idle' ? 'Start playing' : 'Play again'}
              </button>
            </div>
          )}
        </div>
      </div>
    </Section>
  )
}
