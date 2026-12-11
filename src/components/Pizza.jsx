import { AnimatePresence, motion } from 'motion/react'
import { assetUrl } from '../assetUrl.js'

const SAUCE_RADIUS = 30

// Tamaño de cada pieza (en % del ancho de la pizza) y cuántas se reparten
const TOPPING_LAYOUT = {
  pepperoni: { size: 13, count: 9 },
  jamon: { size: 15, count: 6 },
  champinones: { size: 10, count: 8 },
  aceitunas: { size: 6, count: 10 },
  tomate: { size: 14, count: 7 },
  pimiento: { size: 15, count: 7 },
  cebolla: { size: 11, count: 7 },
  albahaca: { size: 10, count: 7 },
}

function seededRandom(seed) {
  let state = seed
  return () => {
    state = (state + 0x6d2b79f5) | 0
    let r = Math.imul(state ^ (state >>> 15), 1 | state)
    r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296
  }
}

const hash = (text) => [...text].reduce((acc, char) => (acc * 31 + char.charCodeAt(0)) | 0, 7)

const positionsCache = new Map()

function piecePositions(toppingId) {
  if (positionsCache.has(toppingId)) return positionsCache.get(toppingId)

  const { size, count } = TOPPING_LAYOUT[toppingId]
  const random = seededRandom(hash(toppingId))
  const maxRadius = SAUCE_RADIUS - size / 2
  const minDistance = size * 0.95
  const positions = []

  for (let attempt = 0; positions.length < count && attempt < 400; attempt++) {
    const radius = maxRadius * Math.sqrt(random())
    const angle = random() * Math.PI * 2
    const candidate = { x: 50 + radius * Math.cos(angle), y: 50 + radius * Math.sin(angle) }
    const isFarEnough = positions.every((p) => Math.hypot(p.x - candidate.x, p.y - candidate.y) >= minDistance)
    if (isFarEnough || attempt > 300) {
      positions.push({ ...candidate, rotation: random() * 360 })
    }
  }

  positionsCache.set(toppingId, positions)
  return positions
}

/**
 * Pizza hecha con fotos reales: base napoletana + ingredientes recortados.
 * Cada ingrediente nuevo cae girando sobre la pizza. Con animated={false}
 * los ingredientes iniciales aparecen ya colocados.
 */
export default function Pizza({ toppings = [], animated = true, className = '', label = 'Pizza' }) {
  return (
    <div className={`pizza ${className}`} role="img" aria-label={label}>
      <img className="pizza-base" src={assetUrl('pizza/pizza-base.webp')} alt="" draggable={false} />

      <AnimatePresence initial={animated}>
        {toppings.flatMap((toppingId) => {
          const { size } = TOPPING_LAYOUT[toppingId]
          return piecePositions(toppingId).map((piece, index) => (
            <motion.img
              key={`${toppingId}-${index}`}
              className="pizza-topping"
              src={assetUrl(`pizza/${toppingId}.webp`)}
              alt=""
              draggable={false}
              style={{ left: `${piece.x - size / 2}%`, top: `${piece.y - size / 2}%`, width: `${size}%` }}
              initial={{ opacity: 0, y: -220, scale: 1.8, rotate: piece.rotation - 140 }}
              animate={{ opacity: 1, y: 0, scale: 1, rotate: piece.rotation }}
              exit={{ opacity: 0, scale: 0, transition: { duration: 0.2 } }}
              transition={{ type: 'spring', damping: 13, stiffness: 150, delay: index * 0.045 }}
            />
          ))
        })}
      </AnimatePresence>
    </div>
  )
}
