import { motion } from 'framer-motion'
import { HER_NAME } from '../data'
import Crown from './Crown'

export default function Gate({ onOpen }) {
  return (
    <motion.div
      className="gate"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.9, ease: 'easeInOut' }}
    >
      <motion.div
        className="gate-card glass"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 1 }}
      >
        <div className="gate-crown"><Crown size={96} /></div>
        <p className="eyebrow">A royal scroll has arrived for</p>
        <h1 className="script gate-name">Princess {HER_NAME}</h1>
        <button className="btn" onClick={onOpen}>
          Break the royal seal 💌
        </button>
      </motion.div>
    </motion.div>
  )
}
