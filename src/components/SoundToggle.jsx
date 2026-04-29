import { useState, useRef, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Volume2, VolumeX } from 'lucide-react'

export default function SoundToggle() {
  const [enabled, setEnabled] = useState(() => {
    return localStorage.getItem('slices-sound') === 'true'
  })
  const audioRef = useRef(null)

  useEffect(() => {
    localStorage.setItem('slices-sound', enabled)
  }, [enabled])

  const toggle = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev
      if (next && audioRef.current) {
        audioRef.current.volume = 0.15
        audioRef.current.play().catch(() => {})
      } else if (audioRef.current) {
        audioRef.current.pause()
      }
      return next
    })
  }, [])

  return (
    <>
      <audio
        ref={audioRef}
        src="/sounds/oven-crackle.mp3"
        loop
        preload="none"
      />
      <motion.button
        type="button"
        onClick={toggle}
        initial={false}
        animate={{ scale: enabled ? 1.1 : 1 }}
        whileHover={{ scale: 1.15 }}
        whileTap={{ scale: 0.95 }}
        aria-label={enabled ? 'Sound ausschalten' : 'Sound einschalten'}
        className={`fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-colors ${
          enabled
            ? 'bg-primary text-charcoal'
            : 'bg-surface text-charcoal'
        }`}
      >
        <AnimatePresence mode="wait">
          {enabled ? (
            <motion.div
              key="on"
              initial={{ opacity: 0.01, rotate: -90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: 90 }}
            >
              <Volume2 className="w-5 h-5" />
            </motion.div>
          ) : (
            <motion.div
              key="off"
              initial={{ opacity: 0.01, rotate: 90 }}
              animate={{ opacity: 1, rotate: 0 }}
              exit={{ opacity: 0, rotate: -90 }}
            >
              <VolumeX className="w-5 h-5" />
            </motion.div>
          )}
        </AnimatePresence>
      </motion.button>
    </>
  )
}
