import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { NICKNAME } from '../data'
import Crown from './Crown'

const items = [
  ['top', null],
  ['stories', 'Stories'],
  ['reasons', 'Reasons'],
  ['game', 'Game'],
  ['wish', 'Wish'],
  ['letter', 'Letter'],
]

// Frosted glass pill with a glass highlight that glides to the section you are in.
export default function Nav() {
  const [active, setActive] = useState('top')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 40)
      const line = window.innerHeight * 0.4
      let current = 'top'
      for (const [id] of items) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      // Bottom of the page always means the last section.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = items[items.length - 1][0]
      }
      setActive(current)
    }
    const onScroll = update
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <nav className={`nav glass ${scrolled ? 'scrolled' : ''}`} aria-label="Sections">
      {items.map(([id, label]) => (
        <a
          key={id}
          href={`#${id}`}
          className={`nav-link ${id === 'top' ? 'nav-brand script' : ''} ${active === id ? 'active' : ''}`}
          aria-current={active === id ? 'true' : undefined}
        >
          {active === id && (
            <motion.span
              layoutId="nav-glass"
              className="nav-glass"
              transition={{ type: 'spring', stiffness: 380, damping: 32 }}
            />
          )}
          <span className="nav-text">
            {id === 'top' ? (
              <>
                {NICKNAME} <Crown size={22} className="inline" />
              </>
            ) : (
              label
            )}
          </span>
        </a>
      ))}
    </nav>
  )
}
