import { motion } from 'framer-motion'
import { Sun, Moon } from 'lucide-react'
import { useDarkMode } from '../hooks/useDarkMode'

export default function DarkModeToggle() {
  const { dark, toggle } = useDarkMode()

  return (
    <button
      onClick={toggle}
      aria-label={dark ? 'Light Mode aktivieren' : 'Dark Mode aktivieren'}
      className="relative w-10 h-10 rounded-full flex items-center justify-center bg-[#1a1208]/5 hover:bg-[#1a1208]/10 transition-colors"
    >
      <motion.div
        initial={false}
        animate={{ rotate: dark ? 180 : 0, scale: dark ? 0 : 1 }}
        transition={{ duration: 0.3 }}
        className="absolute"
      >
        <Sun className="w-4 h-4 text-[#1a1208]" />
      </motion.div>
      <motion.div
        initial={false}
        animate={{ rotate: dark ? 0 : -180, scale: dark ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        className="absolute"
      >
        <Moon className="w-4 h-4 text-[#faf7f2]" />
      </motion.div>
    </button>
  )
}
