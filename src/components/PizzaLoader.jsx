import { motion } from 'framer-motion'

export default function PizzaLoader() {
  return (
    <div className="min-h-[200px] flex flex-col items-center justify-center gap-4">
      <div className="relative w-16 h-16">
        <motion.div
          animate={{
            scaleX: [1, 1.15, 0.9, 1],
            scaleY: [1, 0.9, 1.1, 1],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="w-16 h-16 rounded-full bg-primary/20 border-2 border-primary/40 flex items-center justify-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            className="w-10 h-10 rounded-full border-2 border-dashed border-primary"
          />
        </motion.div>
      </div>
      <span className="font-headline text-[11px] tracking-[0.15em] uppercase text-on-surface-variant">
        Einen Moment...
      </span>
    </div>
  )
}
