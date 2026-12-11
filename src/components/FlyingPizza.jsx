import { motion } from 'motion/react'
import Pizza from './Pizza.jsx'

export default function FlyingPizza({ flight, onComplete }) {
  const { fromRect, toRect, item } = flight
  const deltaX = toRect.left + toRect.width / 2 - (fromRect.left + fromRect.width / 2)
  const deltaY = toRect.top + toRect.height / 2 - (fromRect.top + fromRect.height / 2)

  return (
    <motion.div
      className="flying-pizza"
      style={{ left: fromRect.left, top: fromRect.top, width: fromRect.width, height: fromRect.height }}
      initial={{ x: 0, y: 0, scale: 0.9, rotate: 0 }}
      animate={{
        x: [0, deltaX * 0.35, deltaX],
        y: [0, deltaY * 0.5 - 160, deltaY],
        scale: [0.9, 0.55, 0.06],
        rotate: 720,
      }}
      transition={{ duration: 1, ease: [0.45, 0, 0.25, 1] }}
      onAnimationComplete={onComplete}
    >
      <Pizza toppings={item.toppings} animated={false} label="" />
    </motion.div>
  )
}
