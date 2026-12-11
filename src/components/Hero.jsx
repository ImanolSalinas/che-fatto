import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'
import { assetUrl } from '../assetUrl.js'

const TITLE_LINES = ['La vera pizza', 'napoletana']

const FLOATING_INGREDIENTS = [
  { emoji: '🍅', top: '14%', left: '6%', duration: 5, size: '2.8rem' },
  { emoji: '🌿', top: '82%', left: '8%', duration: 6, size: '2.4rem' },
  { emoji: '🧀', top: '16%', left: '92%', duration: 4.5, size: '2.6rem' },
  { emoji: '🫒', top: '86%', left: '46%', duration: 7, size: '2rem' },
]

const SPARKLES = [
  { top: '6%', left: '10%', size: '2.4rem', delay: 0 },
  { top: '28%', left: '92%', size: '1.6rem', delay: 0.7 },
  { top: '78%', left: '2%', size: '1.8rem', delay: 1.3 },
  { top: '90%', left: '84%', size: '2.2rem', delay: 0.4 },
]

export default function Hero({ onCtaClick }) {
  const heroRef = useRef(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const logoRotate = useTransform(scrollYProgress, [0, 1], [0, -14])
  const logoScale = useTransform(scrollYProgress, [0, 1], [1, 0.7])
  const textY = useTransform(scrollYProgress, [0, 1], [0, 180])
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section className="hero" ref={heroRef}>
      {FLOATING_INGREDIENTS.map((item, index) => (
        <motion.span
          key={item.emoji}
          className="floating-ingredient"
          style={{ top: item.top, left: item.left, fontSize: item.size }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1, y: [0, -24, 0], rotate: [0, 12, -8, 0] }}
          transition={{
            opacity: { delay: 1 + index * 0.12 },
            scale: { delay: 1 + index * 0.12, type: 'spring' },
            y: { duration: item.duration, repeat: Infinity, ease: 'easeInOut' },
            rotate: { duration: item.duration * 1.3, repeat: Infinity, ease: 'easeInOut' },
          }}
          aria-hidden="true"
        >
          {item.emoji}
        </motion.span>
      ))}

      <motion.div className="hero-text" style={{ y: textY, opacity: textOpacity }}>
        <motion.p
          className="script-label"
          initial={{ opacity: 0, rotate: -12, scale: 0.6 }}
          animate={{ opacity: 1, rotate: -6, scale: 1 }}
          transition={{ delay: 0.15, type: 'spring' }}
        >
          Since 2026
        </motion.p>

        <h1 className="hero-title" aria-label={TITLE_LINES.join(' ')}>
          {TITLE_LINES.map((line, lineIndex) => (
            <span className="hero-line" key={line} aria-hidden="true">
              {line.split(' ').map((word, wordIndex, words) => {
                const offset = words.slice(0, wordIndex).join(' ').length + (wordIndex > 0 ? 1 : 0)
                return (
                  <span className="hero-word" key={`${word}-${wordIndex}`}>
                    {[...word].map((char, charIndex) => (
                      <motion.span
                        key={`${char}-${charIndex}`}
                        className="hero-char"
                        initial={{ y: '110%', rotate: 10, opacity: 0 }}
                        animate={{ y: 0, rotate: 0, opacity: 1 }}
                        transition={{
                          type: 'spring',
                          damping: 14,
                          stiffness: 180,
                          delay: 0.3 + lineIndex * 0.3 + (offset + charIndex) * 0.035,
                        }}
                      >
                        {char}
                      </motion.span>
                    ))}
                  </span>
                )
              })}
            </span>
          ))}
        </h1>

        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2 }}
        >
          Masa madre de 48 horas, horno a leña y tomates San Marzano. Elegí tu pizza y mirá cómo se arma frente a tus
          ojos.
        </motion.p>

        <motion.button
          className="button button-primary"
          onClick={onCtaClick}
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.4, type: 'spring' }}
          whileHover={{ scale: 1.06, rotate: -2 }}
          whileTap={{ scale: 0.94 }}
        >
          Armá tu pizza →
        </motion.button>
      </motion.div>

      <motion.div className="hero-logo" style={{ rotate: logoRotate, scale: logoScale }}>
        <motion.div
          className="sunburst"
          animate={{ rotate: 360 }}
          transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
          aria-hidden="true"
        />

        {SPARKLES.map((sparkle) => (
          <motion.span
            key={`${sparkle.top}-${sparkle.left}`}
            className="sparkle"
            style={{ top: sparkle.top, left: sparkle.left, fontSize: sparkle.size }}
            animate={{ scale: [0, 1, 0], rotate: [0, 90], opacity: [0, 1, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, delay: sparkle.delay, repeatDelay: 0.6 }}
            aria-hidden="true"
          >
            ✦
          </motion.span>
        ))}

        <motion.div
          initial={{ scale: 0, rotate: -25 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', damping: 11, stiffness: 90, delay: 0.2 }}
        >
          <motion.img
            className="hero-logo-image"
            src={assetUrl('che-fatto-logo.webp')}
            alt="Che Fatto · Pizzeria Napoletana · Since 2026"
            animate={{ y: [0, -14, 0], rotate: [-2, 2, -2] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            whileHover={{ scale: 1.06 }}
            draggable={false}
          />
        </motion.div>
      </motion.div>

      <motion.div
        className="scroll-hint"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.6, repeat: Infinity }}
        aria-hidden="true"
      >
        ↓
      </motion.div>
    </section>
  )
}
