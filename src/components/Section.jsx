import { motion } from 'framer-motion'

export default function Section({ id, eyebrow, title, children }) {
  return (
    <section className="section" id={id}>
      <motion.header
        className="section-head"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8 }}
      >
        <p className="eyebrow">{eyebrow}</p>
        <h2 className="script section-title">{title}</h2>
      </motion.header>
      {children}
    </section>
  )
}
