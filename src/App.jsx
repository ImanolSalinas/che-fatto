import { MotionConfig, motion, useScroll } from 'motion/react'
import { useRef, useState } from 'react'
import Builder from './components/Builder.jsx'
import { CartButton, CartDrawer } from './components/Cart.jsx'
import FlyingPizza from './components/FlyingPizza.jsx'
import Hero from './components/Hero.jsx'
import Marquee from './components/Marquee.jsx'
import Menu from './components/Menu.jsx'
import SuccessModal from './components/SuccessModal.jsx'
import { PIZZAS } from './data.js'

const scrollToBuilder = () => document.getElementById('arma-tu-pizza')?.scrollIntoView({ behavior: 'smooth' })

export default function App() {
  const [selectedPizzaId, setSelectedPizzaId] = useState(PIZZAS[0].id)
  const [cart, setCart] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)
  const [flight, setFlight] = useState(null)
  const [isOrderPlaced, setIsOrderPlaced] = useState(false)
  const cartButtonRef = useRef(null)
  const { scrollYProgress } = useScroll()

  const choosePizza = (pizzaId) => {
    setSelectedPizzaId(pizzaId)
    scrollToBuilder()
  }

  const startFlight = (item, fromRect) => {
    setFlight({ item, fromRect, toRect: cartButtonRef.current.getBoundingClientRect() })
  }

  const finishFlight = () => {
    setCart((current) => [...current, flight.item])
    setFlight(null)
  }

  const checkout = () => {
    setIsCartOpen(false)
    setCart([])
    setIsOrderPlaced(true)
  }

  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} />

      <motion.nav
        className="navbar"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: 'spring', damping: 20, delay: 0.1 }}
      >
        <a href="#" className="logo" aria-label="Che Fatto, inicio">
          <motion.span
            className="logo-mascot"
            animate={{ rotate: [0, 12, -12, 0] }}
            transition={{ duration: 1.2, repeat: Infinity, repeatDelay: 2.5 }}
            aria-hidden="true"
          />
          Che Fatto
        </a>
        <div className="nav-links">
          <a href="#menu">Menú</a>
          <a href="#arma-tu-pizza">Armá tu pizza</a>
          <CartButton ref={cartButtonRef} count={cart.length} onClick={() => setIsCartOpen(true)} />
        </div>
      </motion.nav>

      <main>
        <Hero onCtaClick={scrollToBuilder} />
        <Marquee />
        <Menu onSelectPizza={choosePizza} />
        <Builder
          pizzaId={selectedPizzaId}
          onSelectPizza={setSelectedPizzaId}
          onAddToCart={startFlight}
          isAdding={flight !== null}
        />
      </main>

      <footer className="footer">
        <div className="checkerboard" aria-hidden="true" />
        <p className="footer-brand">Che Fatto</p>
        <p>Pizzeria Napoletana · Since 2026</p>
      </footer>

      {flight && <FlyingPizza flight={flight} onComplete={finishFlight} />}

      <CartDrawer
        isOpen={isCartOpen}
        items={cart}
        onClose={() => setIsCartOpen(false)}
        onRemove={(id) => setCart((current) => current.filter((item) => item.id !== id))}
        onCheckout={checkout}
      />

      <SuccessModal isOpen={isOrderPlaced} onClose={() => setIsOrderPlaced(false)} />
    </MotionConfig>
  )
}
