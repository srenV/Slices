import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sun, Moon, Monitor } from 'lucide-react'
import { useDarkMode } from '../hooks/useDarkMode'

const options = [
  { id: 'light', label: 'Hell', Icon: Sun },
  { id: 'system', label: 'System', Icon: Monitor },
  { id: 'dark', label: 'Dunkel', Icon: Moon },
]

export default function DarkModeToggle() {
  const { mode, setMode } = useDarkMode()
  const [open, setOpen] = useState(false)
  const containerRef = useRef(null)

  const activeOption = options.find((o) => o.id === mode)

  useEffect(() => {
    if (!open) return
    const handle = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handle)
    return () => document.removeEventListener('mousedown', handle)
  }, [open])

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Farbschema"
        aria-haspopup="listbox"
        aria-expanded={open}
        className="relative w-10 h-10 rounded-full flex items-center justify-center bg-white/10 hover:bg-white/20 transition-colors"
      >
        {activeOption && (
          <activeOption.Icon className="w-4 h-4 text-white" />
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 4, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.96 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-full right-0 mb-2 min-w-[140px] rounded-xl border border-charcoal/10 bg-surface shadow-xl shadow-black/10 overflow-hidden z-50"
            role="listbox"
          >
            {options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                role="option"
                aria-selected={mode === opt.id}
                onClick={() => {
                  setMode(opt.id)
                  setOpen(false)
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 text-left font-headline text-[11px] tracking-[0.15em] uppercase transition-colors ${
                  mode === opt.id
                    ? 'bg-primary/10 text-primary'
                    : 'text-on-surface-variant hover:bg-charcoal/5 hover:text-charcoal'
                }`}
              >
                <opt.Icon className="w-3.5 h-3.5" />
                {opt.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
