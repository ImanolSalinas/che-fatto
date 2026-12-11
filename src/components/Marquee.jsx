import { motion } from 'motion/react'

const WORDS = ['Che Fatto', '✦', 'Pizzeria Napoletana', '✦', 'Horno a leña', '✦', 'Masa madre 48 h', '✦', 'Since 2026', '✦']

export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      <div className="checkerboard" />
      <motion.div
        className="marquee-track"
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
      >
        {[...WORDS, ...WORDS, ...WORDS, ...WORDS].map((word, index) => (
          <span key={index}>{word}</span>
        ))}
      </motion.div>
      <div className="checkerboard" />
    </div>
  )
}
