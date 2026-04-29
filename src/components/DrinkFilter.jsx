import { motion } from 'framer-motion'
import { Wine, Martini, Beer, Coffee, GlassWater, GripHorizontal } from 'lucide-react'

const iconMap = {
  Wine,
  Martini,
  Beer,
  Coffee,
  GlassWater,
  GripHorizontal,
}

export default function DrinkFilter({ categories, active, onChange }) {
  return (
    <div className="sticky top-0 z-30 bg-background/95 backdrop-blur-sm border-b border-charcoal/5 py-3">
      <div className="max-w-container mx-auto px-4 md:px-margin-edge">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
          {categories.map((cat) => {
            const Icon = iconMap[cat.icon] || Wine
            const isActive = active === cat.id
            return (
              <button
                type="button"
                key={cat.id}
                onClick={() => onChange(cat.id)}
                aria-pressed={isActive}
                className={`relative flex items-center gap-2 px-4 py-2 rounded-full font-headline text-[11px] tracking-[0.1em] uppercase whitespace-nowrap transition-colors duration-200 ${
                  isActive
                    ? 'text-white'
                    : 'bg-charcoal/5 text-on-surface-variant hover:bg-charcoal/10'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {cat.label}
                {isActive && (
                  <motion.div
                    layoutId="drinkFilter"
                    className="absolute inset-0 rounded-full bg-primary -z-10"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
