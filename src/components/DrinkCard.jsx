import { motion } from 'framer-motion'

export default function DrinkCard({ drink, index }) {
  const { name, description, priceGlass, priceBottle, tags, pairings, origin, abv } = drink

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="glass-panel p-5 md:p-6 group cursor-default transition-shadow duration-300 hover:shadow-lg"
    >
      <div className="flex justify-between items-start mb-3">
        <h3 className="font-display text-lg font-bold text-[#1a1208] group-hover:text-[#e85d2a] transition-colors">
          {name}
        </h3>
        <div className="text-right shrink-0 ml-4">
          {priceGlass && (
            <span className="font-headline text-sm text-[#e85d2a] block">
              €{priceGlass} <span className="text-[10px] text-[#6b5a45]">/ Glas</span>
            </span>
          )}
          {priceBottle && (
            <span className="font-headline text-sm text-[#1a1208] block">
              €{priceBottle} <span className="text-[10px] text-[#6b5a45]">/ Fl.</span>
            </span>
          )}
        </div>
      </div>

      <p className="font-body text-sm text-[#6b5a45] leading-relaxed mb-3">
        {description}
      </p>

      <div className="flex flex-wrap gap-2 mb-3">
        {tags?.map((tag) => (
          <span
            key={tag}
            className="px-2 py-0.5 rounded-full bg-[#e85d2a]/10 text-[#e85d2a] font-headline text-[10px] tracking-wider uppercase"
          >
            {tag}
          </span>
        ))}
        {origin && (
          <span className="px-2 py-0.5 rounded-full bg-[#1a1208]/5 text-[#6b5a45] font-headline text-[10px] tracking-wider uppercase">
            {origin}
          </span>
        )}
        {abv && (
          <span className="px-2 py-0.5 rounded-full bg-[#1a1208]/5 text-[#6b5a45] font-headline text-[10px] tracking-wider uppercase">
            {abv}
          </span>
        )}
      </div>

      {pairings?.length > 0 && (
        <div className="pt-3 border-t border-[#1a1208]/5">
          <span className="font-headline text-[10px] tracking-[0.15em] uppercase text-[#6b5a45] block mb-1.5">
            Passt zu
          </span>
          <div className="flex flex-wrap gap-1.5">
            {pairings.map((p) => (
              <span
                key={p}
                className="font-body text-xs text-[#1a1208]/70 bg-[#faf7f2] px-2 py-0.5 rounded"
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
