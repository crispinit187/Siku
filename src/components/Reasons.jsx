import { useState } from 'react'
import { motion } from 'framer-motion'
import { reasons } from '../data'
import Section from './Section'

export default function Reasons() {
  const [revealed, setRevealed] = useState(() => new Set())
  const toggle = (i) =>
    setRevealed((prev) => {
      const next = new Set(prev)
      next.has(i) ? next.delete(i) : next.add(i)
      return next
    })
  const all = revealed.size === reasons.length

  return (
    <Section id="reasons" eyebrow="Tap each heart" title="20 Reasons I Love You">
      <div className="reasons-actions">
        <button
          className="btn ghost"
          onClick={() => setRevealed(all ? new Set() : new Set(reasons.map((_, i) => i)))}
        >
          {all ? 'Hide them all' : 'Reveal them all'}
        </button>
        <span className="count">{revealed.size} / 20 found</span>
      </div>
      <div className="reason-grid">
        {reasons.map((text, i) => {
          const on = revealed.has(i)
          return (
            <motion.button
              key={i}
              className={`reason ${on ? 'on' : ''}`}
              onClick={() => toggle(i)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, delay: (i % 4) * 0.07 }}
            >
              <motion.div
                className="reason-inner"
                animate={{ rotateY: on ? 180 : 0 }}
                transition={{ duration: 0.7, ease: 'easeInOut' }}
              >
                <div className="reason-face front glass">
                  <span className="reason-num">{i + 1}</span>
                  <span className="reason-heart">💖</span>
                </div>
                <div className="reason-face back glass">
                  <span className="reason-text">{text}</span>
                </div>
              </motion.div>
            </motion.button>
          )
        })}
      </div>
    </Section>
  )
}
