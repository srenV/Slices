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
    <div className="sticky top-0 z-30 bg-[#faf7f2]/95 backdrop-blur-sm border-b border-[#1a1208]/5 py-3">
      <div className="max-w-container mx-auto px-4 md:px-margin-edge">
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
          {categories.map((cat) => {
            const Icon = iconMap[cat.icon] || Wine
            const isActive = active === cat.id
            return (
              <button
                key={cat.id}
                onClick={() => onChange(cat.id)}
                className={`relative flex items-center gap-2 px-4 py-2 rounded-full font-headline text-[11px] tracking-[0.1em] uppercase whitespace-nowrap transition-colors duration-200 ${
                  isActive
                    ? 'bg-[#e85d2a] text-white'
                    : 'bg-[#1a1208]/5 text-[#6b5a45] hover:bg-[#1a1208]/10'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {cat.label}
                {isActive && (
                  <motion.div
                    layoutId="drinkFilter"
                    className="absolute inset-0 rounded-full bg-[#e85d2a] -z-10"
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
