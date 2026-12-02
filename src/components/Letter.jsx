import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { FROM, HER_NAME } from '../data'
import Section from './Section'

export default function Letter() {
  const [open, setOpen] = useState(false)
  return (
    <Section id="letter" eyebrow="One last surprise" title="A Letter For You">
      <div className="letter-wrap">
        <AnimatePresence mode="wait">
          {!open ? (
            <motion.button
              key="env"
              className="envelope glass"
              onClick={() => setOpen(true)}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9, y: -20 }}
              transition={{ duration: 0.5 }}
              whileHover={{ y: -4 }}
            >
              <span className="env-icon">💌</span>
              <span>Tap to open</span>
            </motion.button>
          ) : (
            <motion.div
              key="letter"
              className="letter glass"
              initial={{ opacity: 0, y: 40, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
            >
              <h3 className="script">My dearest {HER_NAME},</h3>
              <p>
                If I could write you a thousand stories, you would be the princess in every one,
                because no one else could ever fit the crown the way you do.
              </p>
              <p>
                Thank you for your kindness, your laughter, and for being you. You make my world
                brighter, softer, and so much happier. I do not need a fairytale, because I already
                have you.
              </p>
              <p>I love you today, tomorrow, and every ordinary day after.</p>
              <p className="sign script">Forever yours,<br />{FROM} 💖</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Section>
  )
}
