import { motion } from 'motion/react'
import { PIZZAS, formatPrice } from '../data.js'
import Pizza from './Pizza.jsx'

const gridVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}

const cardVariants = {
  hidden: { opacity: 0, y: 80, rotate: -4 },
  show: { opacity: 1, y: 0, rotate: 0, transition: { type: 'spring', damping: 16, stiffness: 120 } },
  hover: { y: -12 },
}

const pizzaVariants = {
  hover: { rotate: 35, scale: 1.08, transition: { type: 'spring', stiffness: 200, damping: 12 } },
}

export default function Menu({ onSelectPizza }) {
  return (
    <section className="section" id="menu">
      <SectionTitle eyebrow="Nuestro menú" title="Elegí tu favorita" />

      <motion.div
        className="menu-grid"
        variants={gridVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
      >
        {PIZZAS.map((pizza) => (
          <motion.article key={pizza.id} className="menu-card" variants={cardVariants} whileHover="hover">
            <span className="menu-tag">{pizza.tag}</span>
            <motion.div className="menu-pizza" variants={pizzaVariants}>
              <Pizza toppings={pizza.toppings} animated={false} label={`Pizza ${pizza.name}`} />
            </motion.div>
            <h3>{pizza.name}</h3>
            <p>{pizza.description}</p>
            <div className="menu-card-footer">
              <strong>{formatPrice(pizza.price)}</strong>
              <motion.button
                className="button button-small"
                onClick={() => onSelectPizza(pizza.id)}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.9 }}
              >
                Elegir
              </motion.button>
            </div>
          </motion.article>
        ))}
      </motion.div>
    </section>
  )
}

export function SectionTitle({ eyebrow, title }) {
  return (
    <motion.header
      className="section-title"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ type: 'spring', damping: 18 }}
    >
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
    </motion.header>
  )
}
