import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Background from './components/Background'
import Sparkles from './components/Sparkles'
import Gate from './components/Gate'
import Hero from './components/Hero'
import Stories from './components/Stories'
import Reasons from './components/Reasons'
import Game from './components/Game'
import Wish from './components/Wish'
import Letter from './components/Letter'
import Nav from './components/Nav'

export default function App() {
  const [entered, setEntered] = useState(false)

  return (
    <>
      <Background />
      <Sparkles />
      <AnimatePresence>{!entered && <Gate onOpen={() => setEntered(true)} />}</AnimatePresence>

      {entered && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.3 }}
        >
          <Nav />
          <main>
            <Hero />
            <Stories />
            <Reasons />
            <Game />
            <Wish />
            <Letter />
          </main>
          <footer className="footer">Made with love, just for you 💖</footer>
        </motion.div>
      )}
    </>
  )
}
