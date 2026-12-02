import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { wishes } from '../data'
import Section from './Section'

export default function Wish() {
  const [wish, setWish] = useState(null)
  const [n, setN] = useState(0)

  const make = () => {
    let next
    do {
      next = wishes[Math.floor(Math.random() * wishes.length)]
    } while (next === wish && wishes.length > 1)
    setWish(next)
    setN((v) => v + 1)
  }

  return (
    <Section id="wish" eyebrow="Make a wish" title="The Wishing Star">
      <div className="wish glass">
        <motion.button
          className="star"
          onClick={make}
          whileHover={{ scale: 1.08, rotate: 8 }}
          whileTap={{ scale: 0.92 }}
          animate={{ y: [0, -8, 0] }}
          transition={{ y: { repeat: Infinity, duration: 3.2, ease: 'easeInOut' } }}
          aria-label="Make a wish"
        >
          <svg viewBox="0 0 24 24" width="84" height="84" aria-hidden="true"><path d="M12 2.5l2.9 6.2 6.7.8-5 4.6 1.4 6.7L12 17.3 6 20.8l1.4-6.7-5-4.6 6.7-.8z" fill="#ffd0fa" stroke="#ff52eb" strokeWidth="1" strokeLinejoin="round" /></svg>
        </motion.button>
        <div className="wish-text">
          <AnimatePresence mode="wait">
            <motion.p
              key={wish ? n : 'idle'}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45 }}
            >
              {wish ?? 'Tap the star and let it grant you a wish.'}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>
    </Section>
  )
}
