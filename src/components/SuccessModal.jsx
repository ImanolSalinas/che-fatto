import { AnimatePresence, motion } from 'motion/react'

const CONFETTI_COLORS = ['#c4120c', '#fef3e0', '#e8a33d', '#2f7d32', '#ffffff']

const CONFETTI = Array.from({ length: 48 }, (_, index) => ({
  id: index,
  x: (Math.random() - 0.5) * 900,
  y: (Math.random() - 0.5) * 600 - 80,
  rotate: Math.random() * 900,
  delay: Math.random() * 0.15,
  color: CONFETTI_COLORS[index % CONFETTI_COLORS.length],
  isRound: index % 3 === 0,
}))

export default function SuccessModal({ isOpen, onClose }) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="success-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          {CONFETTI.map((piece) => (
            <motion.span
              key={piece.id}
              className="confetti"
              style={{ background: piece.color, borderRadius: piece.isRound ? '50%' : '2px' }}
              initial={{ x: 0, y: 0, scale: 0, rotate: 0 }}
              animate={{ x: piece.x, y: [0, piece.y, piece.y + 400], scale: 1, rotate: piece.rotate, opacity: [1, 1, 0] }}
              transition={{ duration: 2.2, delay: piece.delay, ease: 'easeOut' }}
            />
          ))}

          <motion.div
            className="success-card"
            role="dialog"
            aria-modal="true"
            onClick={(event) => event.stopPropagation()}
            initial={{ scale: 0.4, y: 80, rotate: -8 }}
            animate={{ scale: 1, y: 0, rotate: 0 }}
            exit={{ scale: 0.6, opacity: 0 }}
            transition={{ type: 'spring', damping: 14, stiffness: 180 }}
          >
            <motion.div
              className="success-scooter"
              initial={{ x: 260 }}
              animate={{ x: [260, 0, 0, -10, 0] }}
              transition={{ duration: 1.4, times: [0, 0.5, 0.7, 0.85, 1], delay: 0.2 }}
            >
              🛵💨
            </motion.div>
            <h2>Che fatto!</h2>
            <p>Tu pedido está confirmado y la pizza ya entró al horno. Llega en unos 30 minutos.</p>
            <motion.button
              className="button button-primary"
              onClick={onClose}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              ¡Genial!
            </motion.button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
