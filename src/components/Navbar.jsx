import { useState, useEffect, useRef, useCallback } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menü' },
  { to: '/drinks', label: 'La Cantina' },
  { to: '/about', label: 'Über uns' },
  { to: '/galerie', label: 'Galerie' },
]

const mobileLinkVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 + i * 0.08, duration: 0.5, ease: 'easeOut' },
  }),
}

function useScrollDirection() {
  const [hidden, setHidden] = useState(false)
  const lastScrollY = useRef(0)

  useEffect(() => {
    const handleScroll = () => {
      const current = window.scrollY
      if (current > lastScrollY.current && current > 80) {
        setHidden(true)
      } else if (current < lastScrollY.current) {
        setHidden(false)
      }
      lastScrollY.current = current
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return hidden
}

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const [pendingNav, setPendingNav] = useState(null)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const menuRef = useRef(null)
  const closeBtnRef = useRef(null)
  const hidden = useScrollDirection()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const activeIndex = links.findIndex((link) => link.to === pathname)

  const handleMouseLeave = useCallback(() => {
    setHoveredIndex(null)
  }, [])

  // Mobile focus trap + escape
  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden'
      const menu = menuRef.current
      if (!menu) return
      setTimeout(() => closeBtnRef.current?.focus(), 100)

      const focusable = menu.querySelectorAll(
        'a[href], button, input, textarea, select, details, [tabindex]:not([tabindex="-1"])'
      )
      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      const handleKeyDown = (e) => {
        if (e.key !== 'Tab') return
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
      const handleEscape = (e) => { if (e.key === 'Escape') setMobileOpen(false) }

      menu.addEventListener('keydown', handleKeyDown)
      document.addEventListener('keydown', handleEscape)

      return () => {
        menu.removeEventListener('keydown', handleKeyDown)
        document.removeEventListener('keydown', handleEscape)
        document.body.style.overflow = ''
      }
    } else {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  // Navigate after mobile menu exit animation completes
  useEffect(() => {
    if (!mobileOpen && pendingNav) {
      const timer = setTimeout(() => {
        navigate(pendingNav)
        setPendingNav(null)
      }, 500)
      return () => clearTimeout(timer)
    }
  }, [mobileOpen, pendingNav, navigate])

  return (
    <>
      {/* Desktop + Mobile Floating Pill */}
      <motion.nav
        animate={{
          y: hidden ? '-150%' : 0,
        }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className={`fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-6xl transition-all duration-500 z-[100] flex justify-between items-center px-5 md:px-6 rounded-2xl border ${
          scrolled
            ? 'py-2 bg-background/90 border-charcoal/10 shadow-lg shadow-black/5 backdrop-blur-xl'
            : 'py-3.5 bg-background/80 border-charcoal/5 backdrop-blur-md'
        }`}
      >
        <Link
          to="/"
          className="font-display text-2xl md:text-[1.7rem] font-bold tracking-tight text-charcoal hover:text-primary transition-colors duration-300"
        >
          Slices
        </Link>

        {/* Desktop Links */}
        <div
          className="hidden md:flex items-center gap-1 relative"
          onMouseLeave={handleMouseLeave}
        >
          {links.map((link, index) => {
            const isActive = pathname === link.to
            const isHovered = hoveredIndex === index
            const showPill = isHovered || (hoveredIndex === null && isActive)

            return (
              <Link
                key={link.to}
                to={link.to}
                onMouseEnter={() => setHoveredIndex(index)}
                className={`relative font-headline uppercase tracking-[0.15em] text-[11px] font-bold transition-colors duration-300 px-3 py-2 rounded-lg group ${
                  isActive && hoveredIndex === null
                    ? 'text-primary'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {showPill && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-lg bg-primary/8"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                {isActive && hoveredIndex === null && (
                  <motion.div
                    layoutId="nav-dot"
                    className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-primary"
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
                <span className="relative z-10">
                  {link.label}
                </span>
                <span className="absolute bottom-1 left-3 right-3 h-px bg-primary origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              </Link>
            )
          })}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 bg-charcoal text-background font-headline text-[10px] tracking-[0.15em] uppercase px-4 py-2 rounded-full hover:bg-primary transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Reservieren
            <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          className="md:hidden relative w-10 h-10 flex flex-col items-center justify-center gap-1.5"
          onClick={() => setMobileOpen(true)}
          aria-label="Menü öffnen"
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
        >
          <motion.span
            animate={{ rotate: mobileOpen ? 45 : 0, y: mobileOpen ? 3 : 0 }}
            className="block w-5 h-px bg-charcoal origin-center"
          />
          <motion.span
            animate={{ opacity: mobileOpen ? 0 : 1, scaleX: mobileOpen ? 0 : 1 }}
            className="block w-5 h-px bg-charcoal origin-center"
          />
          <motion.span
            animate={{ rotate: mobileOpen ? -45 : 0, y: mobileOpen ? -3 : 0 }}
            className="block w-5 h-px bg-charcoal origin-center"
          />
        </button>
      </motion.nav>

      {/* Mobile Fullscreen Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            ref={menuRef}
            initial={{ clipPath: 'circle(0% at calc(100% - 32px) 32px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 32px) 32px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 32px) 32px)' }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            id="mobile-menu"
            className="fixed inset-0 z-[200] bg-charcoal dark:bg-background flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Hauptnavigation"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
              backgroundBlendMode: 'overlay',
              backgroundSize: '200px 200px',
            }}
          >
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-5">
              <span className="font-display text-2xl font-bold text-cream dark:text-on-background">Slices</span>
              <button
                type="button"
                ref={closeBtnRef}
                onClick={() => setMobileOpen(false)}
                className="w-10 h-10 flex items-center justify-center text-cream/70 dark:text-on-background/70 hover:text-cream dark:hover:text-on-background transition-colors"
                aria-label="Menü schließen"
              >
                <motion.div
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  transition={{ duration: 0.3, delay: 0.2 }}
                >
                  <X className="w-6 h-6" />
                </motion.div>
              </button>
            </div>

            {/* Links */}
            <div className="flex-1 flex flex-col justify-center px-8 gap-1">
              {links.map((link, idx) => {
                const isActive = pathname === link.to
                return (
                  <motion.div
                    key={link.to}
                    custom={idx}
                    initial="hidden"
                    animate="visible"
                    exit={{ opacity: 0, y: -20, transition: { duration: 0.2 } }}
                    variants={mobileLinkVariants}
                  >
                    <Link
                      to={link.to}
                      onClick={(e) => {
                        e.preventDefault()
                        setPendingNav(link.to)
                        setMobileOpen(false)
                      }}
                      className="group relative block font-display text-[2.5rem] md:text-[3.5rem] font-bold leading-[1.1] py-2 transition-colors"
                    >
                      <span
                        className={`inline-flex items-center gap-3 transition-transform duration-300 group-hover:translate-x-5 ${
                          isActive ? 'text-primary' : 'text-cream/80 dark:text-on-background/80 hover:text-cream dark:hover:text-on-background'
                        }`}
                      >
                        {isActive && (
                          <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                        )}
                        {link.label}
                      </span>
                      <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 ease-out" />
                    </Link>
                  </motion.div>
                )
              })}
            </div>

            {/* Bottom CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.4 }}
              className="px-8 pb-10"
            >
              <Link
                to="/contact"
                onClick={(e) => {
                  e.preventDefault()
                  setPendingNav('/contact')
                  setMobileOpen(false)
                }}
                className="group inline-flex items-center gap-3 bg-primary text-charcoal font-headline uppercase tracking-[0.15em] text-lg font-bold px-6 py-4 rounded-full hover:bg-cream dark:hover:bg-surface hover:text-charcoal dark:hover:text-on-background transition-colors duration-300"
              >
                Reservieren
                <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
