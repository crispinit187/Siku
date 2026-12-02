import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { stories } from '../data'
import Section from './Section'
import Crown from './Crown'

const Emoji = ({ e, size }) => (e === 'crown' ? <Crown size={size} /> : <>{e}</>)

export default function Stories() {
  const [open, setOpen] = useState(null)
  const story = stories.find((s) => s.id === open)

  return (
    <Section id="stories" eyebrow="Tales for a princess" title="Fairytales About You">
      <div className="story-grid">
        {stories.map((s, i) => (
          <motion.button
            key={s.id}
            layoutId={`card-${s.id}`}
            className="story-card glass"
            onClick={() => setOpen(s.id)}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: i * 0.08 }}
            whileHover={{ y: -6 }}
            whileTap={{ scale: 0.98 }}
          >
            <span className="story-emoji"><Emoji e={s.emoji} size={46} /></span>
            <h3>{s.title}</h3>
            <p>{s.teaser}</p>
            <span className="story-read">Read the tale →</span>
          </motion.button>
        ))}
      </div>

      <AnimatePresence>
        {story && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={() => setOpen(null)}
          >
            <motion.article
              layoutId={`card-${story.id}`}
              className="modal glass"
              onClick={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={() => setOpen(null)} aria-label="Close story">
                ✕
              </button>
              <div className="story-emoji big"><Emoji e={story.emoji} size={64} /></div>
              <h3 className="script modal-title">{story.title}</h3>
              {story.paragraphs.map((p, i) => (
                <motion.p
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.25 + i * 0.18, duration: 0.6 }}
                >
                  {p}
                </motion.p>
              ))}
              <p className="the-end">The End… or maybe just the beginning. 💖</p>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </Section>
  )
}
