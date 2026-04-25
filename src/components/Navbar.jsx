import { useState, useEffect, useRef, useCallback } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Menu, X, ArrowRight } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const links = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menü' },
  { to: '/drinks', label: 'La Cantina' },
  { to: '/about', label: 'Über uns' },
  { to: '/galerie', label: 'Galerie' },
]

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hoveredIndex, setHoveredIndex] = useState(null)
  const { pathname } = useLocation()
  const menuRef = useRef(null)
  const closeBtnRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const activeIndex = links.findIndex((link) => link.to === pathname)

  const handleMouseLeave = useCallback(() => {
    setHoveredIndex(null)
  }, [])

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

      menu.addEventListener('keydown', handleKeyDown)
      const handleEscape = (e) => { if (e.key === 'Escape') setMobileOpen(false) }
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

  return (
    <>
      <nav
        className={`fixed top-4 left-1/2 -translate-x-1/2 w-[95%] max-w-6xl transition-all duration-500 z-[100] flex justify-between items-center px-5 md:px-6 rounded-2xl ${
          scrolled
            ? 'py-2.5 bg-[#faf7f2]/90 border-charcoal/10 shadow-lg shadow-black/5 backdrop-blur-xl'
            : 'py-3.5 bg-[#faf7f2]/80 border-charcoal/5 backdrop-blur-md'
        } border`}
      >
        <Link
          to="/"
          className="font-display text-2xl md:text-[1.7rem] font-bold tracking-tight text-charcoal hover:text-[#e85d2a] transition-colors duration-300"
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
                className={`relative font-headline uppercase tracking-[0.15em] text-[11px] font-bold transition-colors duration-300 px-3 py-2 rounded-lg ${
                  isActive && hoveredIndex === null
                    ? 'text-[#e85d2a]'
                    : 'text-[#6b5a45] hover:text-[#e85d2a]'
                }`}
              >
                {showPill && (
                  <motion.div
                    layoutId="nav-pill"
                    className="absolute inset-0 rounded-lg bg-[#e85d2a]/8"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
                {isActive && hoveredIndex === null && (
                  <motion.div
                    layoutId="nav-dot"
                    className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#e85d2a]"
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </Link>
            )
          })}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/contact"
            className="group inline-flex items-center gap-2 bg-[#1a1208] text-white font-headline text-[10px] tracking-[0.15em] uppercase px-4 py-2 rounded-full hover:bg-[#e85d2a] transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-[#e85d2a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf7f2]"
          >
            Reservieren
            <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            className="p-2 text-[#6b5a45] focus-visible:ring-2 focus-visible:ring-[#e85d2a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf7f2]"
            onClick={() => setMobileOpen(true)}
            aria-label="Menü öffnen"
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            ref={menuRef}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            id="mobile-menu"
            className="fixed inset-0 z-[200] bg-[#faf7f2] flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Hauptnavigation"
          >
            {/* Mobile Header */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="flex justify-between items-center px-6 py-5 border-b border-charcoal/10"
            >
              <span className="font-display text-2xl font-bold text-charcoal">Slices</span>
              <button
                ref={closeBtnRef}
                onClick={() => setMobileOpen(false)}
                className="p-2 text-[#6b5a45] hover:text-[#e85d2a] transition-colors"
                aria-label="Menü schließen"
              >
                <X className="w-6 h-6" />
              </button>
            </motion.div>

            {/* Mobile Links */}
            <div className="flex-1 flex flex-col justify-center px-8 gap-2">
              {links.map((link, idx) => {
                const isActive = pathname === link.to
                return (
                  <motion.div
                    key={link.to}
                    initial={{ opacity: 0, x: 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 40 }}
                    transition={{ delay: idx * 0.05 + 0.1, duration: 0.35, ease: 'easeOut' }}
                  >
                    <Link
                      to={link.to}
                      onClick={() => setMobileOpen(false)}
                      className={`block font-headline uppercase tracking-[0.15em] text-2xl font-bold py-4 transition-colors relative ${
                        isActive ? 'text-[#e85d2a]' : 'text-charcoal hover:text-[#e85d2a]'
                      }`}
                    >
                      {link.label}
                      {isActive && (
                        <motion.div
                          layoutId="mobile-nav-indicator"
                          className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-8 bg-[#e85d2a] rounded-full"
                          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                        />
                      )}
                    </Link>
                  </motion.div>
                )
              })}
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 40 }}
                transition={{ delay: links.length * 0.05 + 0.1, duration: 0.35, ease: 'easeOut' }}
                className="mt-4"
              >
                <Link
                  to="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="group inline-flex items-center gap-3 bg-[#1a1208] text-white font-headline uppercase tracking-[0.15em] text-lg font-bold px-6 py-4 rounded-full hover:bg-[#e85d2a] transition-colors duration-300"
                >
                  Reservieren
                  <ArrowRight className="w-5 h-5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}