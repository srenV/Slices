import { motion } from 'framer-motion'

export default function Marquee({ items = [], speed = 25, reverse = false, className = '' }) {
  const doubled = [...items, ...items]

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: reverse ? ['0%', '-50%'] : ['-50%', '0%'] }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: 'loop',
            duration: speed,
            ease: 'linear',
          },
        }}
      >
        {doubled.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-4 mx-4 font-headline text-[11px] md:text-xs tracking-[0.2em] uppercase text-[#e85d2a]/40"
          >
            {item}
            <span className="w-1.5 h-1.5 rounded-full bg-[#e85d2a]/20" />
          </span>
        ))}
      </motion.div>
    </div>
  )
}