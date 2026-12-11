import { AnimatePresence, motion } from 'motion/react'
import { formatPrice } from '../data.js'
import AnimatedPrice from './AnimatedPrice.jsx'
import Pizza from './Pizza.jsx'

export function CartButton({ count, onClick, ref }) {
  return (
    <motion.button
      ref={ref}
      className="cart-button"
      onClick={onClick}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.9 }}
      aria-label={`Abrir pedido (${count} pizzas)`}
    >
      <motion.span
        key={count}
        className="cart-icon"
        animate={count > 0 ? { rotate: [0, -18, 18, -10, 0], scale: [1, 1.25, 1] } : {}}
        transition={{ duration: 0.5 }}
      >
        🛒
      </motion.span>
      <AnimatePresence>
        {count > 0 && (
          <motion.span
            key={count}
            className="cart-badge"
            initial={{ scale: 2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 15 }}
          >
            {count}
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  )
}

export function CartDrawer({ isOpen, items, onClose, onRemove, onCheckout }) {
  const total = items.reduce((sum, item) => sum + item.price, 0)

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="backdrop"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />
          <motion.aside
            className="drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 280 }}
            aria-label="Tu pedido"
          >
            <header className="drawer-header">
              <h2>Tu pedido</h2>
              <motion.button
                className="icon-button"
                onClick={onClose}
                whileHover={{ rotate: 90 }}
                aria-label="Cerrar"
              >
                ✕
              </motion.button>
            </header>

            {items.length === 0 ? (
              <div className="drawer-empty">
                <motion.span
                  animate={{ y: [0, -16, 0], rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  🍕
                </motion.span>
                <p>Todavía no agregaste pizzas.</p>
              </div>
            ) : (
              <ul className="drawer-list">
                <AnimatePresence initial={false}>
                  {items.map((item) => (
                    <motion.li
                      key={item.id}
                      layout
                      className="drawer-item"
                      initial={{ opacity: 0, x: 60 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: 120, transition: { duration: 0.25 } }}
                      transition={{ type: 'spring', damping: 22, stiffness: 260 }}
                    >
                      <Pizza className="drawer-pizza" toppings={item.toppings} animated={false} label="" />
                      <div className="drawer-item-info">
                        <strong>{item.name}</strong>
                        <small>
                          {item.size}
                          {item.extras.length > 0 && ` · + ${item.extras.join(', ')}`}
                        </small>
                        <span>{formatPrice(item.price)}</span>
                      </div>
                      <motion.button
                        className="icon-button"
                        onClick={() => onRemove(item.id)}
                        whileHover={{ scale: 1.15 }}
                        whileTap={{ scale: 0.85 }}
                        aria-label={`Quitar ${item.name}`}
                      >
                        🗑
                      </motion.button>
                    </motion.li>
                  ))}
                </AnimatePresence>
              </ul>
            )}

            <footer className="drawer-footer">
              <div className="drawer-total">
                <span>Total</span>
                <AnimatedPrice value={total} />
              </div>
              <motion.button
                className="button button-primary"
                disabled={items.length === 0}
                onClick={onCheckout}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.95 }}
              >
                Confirmar pedido
              </motion.button>
            </footer>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  )
}
