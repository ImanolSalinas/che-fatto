import { AnimatePresence, motion } from 'motion/react'
import { formatPrice } from '../data.js'

export default function AnimatedPrice({ value, className }) {
  return (
    <span className={`animated-price ${className ?? ''}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: 24, opacity: 0, filter: 'blur(4px)' }}
          animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
          exit={{ y: -24, opacity: 0, filter: 'blur(4px)' }}
          transition={{ type: 'spring', damping: 18, stiffness: 260 }}
        >
          {formatPrice(value)}
        </motion.span>
      </AnimatePresence>
    </span>
  )
}
