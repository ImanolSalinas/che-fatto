import { AnimatePresence, motion } from 'motion/react'
import { useRef, useState } from 'react'
import { assetUrl } from '../assetUrl.js'
import { PIZZAS, SIZES, TOPPINGS } from '../data.js'
import AnimatedPrice from './AnimatedPrice.jsx'
import { SectionTitle } from './Menu.jsx'
import Pizza from './Pizza.jsx'

const pillTransition = { type: 'spring', stiffness: 400, damping: 30 }

function calculatePrice(pizza, size, toppings) {
  const extrasPrice = TOPPINGS.filter(
    (topping) => toppings.includes(topping.id) && !pizza.toppings.includes(topping.id),
  ).reduce((total, topping) => total + topping.price, 0)

  return Math.round(pizza.price * size.multiplier + extrasPrice)
}

export default function Builder({ pizzaId, onSelectPizza, onAddToCart, isAdding }) {
  const pizza = PIZZAS.find((item) => item.id === pizzaId)
  const [sizeId, setSizeId] = useState('mediana')
  const [toppings, setToppings] = useState(pizza.toppings)
  const [previousPizzaId, setPreviousPizzaId] = useState(pizzaId)
  const pizzaRef = useRef(null)

  if (pizzaId !== previousPizzaId) {
    setPreviousPizzaId(pizzaId)
    setToppings(pizza.toppings)
  }

  const size = SIZES.find((item) => item.id === sizeId)
  const price = calculatePrice(pizza, size, toppings)

  const toggleTopping = (toppingId) => {
    setToppings((current) =>
      current.includes(toppingId) ? current.filter((id) => id !== toppingId) : [...current, toppingId],
    )
  }

  const handleAdd = () => {
    const extras = TOPPINGS.filter((t) => toppings.includes(t.id) && !pizza.toppings.includes(t.id))
    onAddToCart(
      {
        id: crypto.randomUUID(),
        name: pizza.name,
        size: size.name,
        toppings,
        extras: extras.map((t) => t.name),
        price,
      },
      pizzaRef.current.getBoundingClientRect(),
    )
  }

  return (
    <section className="section builder-section" id="arma-tu-pizza">
      <SectionTitle eyebrow="Hecha a tu medida" title="Armá tu pizza" />

      <div className="builder">
        <div className="builder-stage">
          <div className="builder-board" />
          <Steam />
          <div className="builder-pizza" ref={pizzaRef}>
            <AnimatePresence mode="wait">
              <motion.div
                key={pizza.id}
                initial={{ rotate: -200, scale: 0.2, opacity: 0 }}
                animate={{ rotate: 0, scale: size.scale, opacity: 1 }}
                exit={{ rotate: 200, scale: 0.2, opacity: 0 }}
                transition={{ type: 'spring', damping: 16, stiffness: 110 }}
              >
                <Pizza toppings={toppings} label={`Pizza ${pizza.name} ${size.name}`} />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <div className="builder-controls">
          <ControlGroup title="1. Elegí la pizza">
            <div className="pill-group">
              {PIZZAS.map((item) => (
                <button
                  key={item.id}
                  className={`pill ${item.id === pizza.id ? 'is-active' : ''}`}
                  onClick={() => onSelectPizza(item.id)}
                >
                  {item.id === pizza.id && (
                    <motion.span layoutId="pizza-pill" className="pill-background" transition={pillTransition} />
                  )}
                  <span className="pill-label">{item.name}</span>
                </button>
              ))}
            </div>
          </ControlGroup>

          <ControlGroup title="2. Tamaño">
            <div className="size-group">
              {SIZES.map((item) => (
                <button
                  key={item.id}
                  className={`size-option ${item.id === sizeId ? 'is-active' : ''}`}
                  onClick={() => setSizeId(item.id)}
                >
                  {item.id === sizeId && (
                    <motion.span layoutId="size-pill" className="pill-background" transition={pillTransition} />
                  )}
                  <span className="pill-label">
                    <strong>{item.name}</strong>
                    <small>{item.detail}</small>
                  </span>
                </button>
              ))}
            </div>
          </ControlGroup>

          <ControlGroup title="3. Ingredientes">
            <div className="topping-grid">
              {TOPPINGS.map((topping) => {
                const isActive = toppings.includes(topping.id)
                return (
                  <motion.button
                    key={topping.id}
                    className={`topping ${isActive ? 'is-active' : ''}`}
                    onClick={() => toggleTopping(topping.id)}
                    whileHover={{ y: -4 }}
                    whileTap={{ scale: 0.88 }}
                    aria-pressed={isActive}
                  >
                    <motion.img
                      className="topping-thumb"
                      src={assetUrl(`pizza/${topping.id}.webp`)}
                      alt=""
                      draggable={false}
                      animate={isActive ? { rotate: [0, -20, 20, 0], scale: [1, 1.3, 1] } : { rotate: 0, scale: 1 }}
                      transition={{ duration: 0.45 }}
                    />
                    <span>{topping.name}</span>
                    <AnimatePresence>
                      {isActive && (
                        <motion.span
                          className="topping-check"
                          initial={{ scale: 0, rotate: -90 }}
                          animate={{ scale: 1, rotate: 0 }}
                          exit={{ scale: 0, rotate: 90 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 20 }}
                        >
                          ✓
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </motion.button>
                )
              })}
            </div>
          </ControlGroup>

          <div className="builder-total">
            <div>
              <small>Total</small>
              <AnimatedPrice value={price} className="builder-price" />
            </div>
            <motion.button
              className="button button-primary"
              onClick={handleAdd}
              disabled={isAdding}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.92 }}
            >
              {isAdding ? 'Volando… 🛵' : 'Agregar al pedido'}
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  )
}

function ControlGroup({ title, children }) {
  return (
    <motion.div
      className="control-group"
      initial={{ opacity: 0, x: 40 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ type: 'spring', damping: 20 }}
    >
      <h3>{title}</h3>
      {children}
    </motion.div>
  )
}

function Steam() {
  return (
    <div className="steam" aria-hidden="true">
      {[0, 1, 2].map((index) => (
        <motion.span
          key={index}
          animate={{ y: [0, -70], opacity: [0, 0.6, 0], scaleX: [1, 1.6] }}
          transition={{ duration: 2.6, repeat: Infinity, delay: index * 0.8, ease: 'easeOut' }}
        />
      ))}
    </div>
  )
}
