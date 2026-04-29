import { motion } from 'framer-motion'

export default function DrinkCard({ drink }) {
  const { name, description, priceGlass, priceBottle, tags, pairings, origin, abv } = drink

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="glass-panel p-5 md:p-6 group cursor-default transition-shadow duration-300 hover:shadow-lg"
    >
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-display text-lg font-bold text-charcoal group-hover:text-primary transition-colors">
          {name}
        </h3>
        <div className="text-right shrink-0 ml-4">
          {priceGlass && (
            <span className="font-headline text-sm text-primary block">
              €{priceGlass} <span className="text-[10px] text-on-surface-variant">/ Glas</span>
            </span>
          )}
          {priceBottle && (
            <span className="font-headline text-sm text-charcoal block">
              €{priceBottle} <span className="text-[10px] text-on-surface-variant">/ Fl.</span>
            </span>
          )}
        </div>
      </div>

      <p className="font-body text-sm text-on-surface-variant leading-relaxed mb-3">
        {description}
      </p>

      <div className="flex flex-wrap gap-2 mb-3">
        {tags?.map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 rounded-full bg-primary/15 text-primary font-headline text-[10px] tracking-wider uppercase"
          >
            {tag}
          </span>
        ))}
        {origin && (
          <span className="px-2 py-0.5 rounded-full bg-charcoal/10 text-on-surface-variant font-headline text-[10px] tracking-wider uppercase">
            {origin}
          </span>
        )}
        {abv && (
          <span className="px-2 py-0.5 rounded-full bg-charcoal/10 text-on-surface-variant font-headline text-[10px] tracking-wider uppercase">
            {abv}
          </span>
        )}
      </div>

      {pairings?.length > 0 && (
        <div className="pt-3 border-t border-charcoal/5">
          <span className="font-headline text-[10px] tracking-[0.15em] uppercase text-on-surface-variant block mb-1.5">
            Passt zu
          </span>
          <div className="flex flex-wrap gap-1.5">
            {pairings.map((p) => (
              <span
                key={p}
                className="font-body text-xs text-charcoal/70 bg-background px-2 py-0.5 rounded"
              >
                {p}
              </span>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  )
}
