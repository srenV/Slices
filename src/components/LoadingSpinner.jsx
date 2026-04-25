import { motion } from 'framer-motion'

export default function LoadingSpinner() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#faf7f2]">
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        className="w-10 h-10 border-3 border-[#e85d2a] border-t-transparent rounded-full"
        style={{ borderWidth: '3px' }}
      />
    </div>
  )
}