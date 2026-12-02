import { motion } from 'framer-motion'
import { FULL_NAME } from '../data'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <motion.p
        className="eyebrow"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.9 }}
      >
        Once upon a time, in a world made just for you
      </motion.p>
      <motion.h1
        className="script hero-title"
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4, duration: 1.1 }}
      >
        My Princess
      </motion.h1>
      <motion.h2
        className="hero-name"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 1 }}
      >
        {FULL_NAME}
      </motion.h2>
      <motion.p
        className="hero-sub"
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2, duration: 1 }}
      >
        Stories, reasons, a little game, and a few surprises. All of it made to make you smile.
      </motion.p>
      <motion.a
        href="#stories"
        className="btn"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
      >
        Begin the fairytale ✨
      </motion.a>
    </section>
  )
}
