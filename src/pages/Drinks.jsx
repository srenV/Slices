import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import SEO from '../components/SEO'
import DrinkFilter from '../components/DrinkFilter'
import DrinkCard from '../components/DrinkCard'
import { drinkCategories, drinks } from '../data/drinks'

export default function Drinks() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filtered = activeCategory === 'all'
    ? drinks
    : drinks.filter((d) => d.category === activeCategory)

  const handleChange = useCallback((id) => setActiveCategory(id), [])

  return (
    <>
      <SEO
        title="La Cantina"
        description="Unsere Getränkekarte – ausgewählte italienische Weine, Aperitivi, Craft Beer und Digestivi."
      />
      <motion.main
        initial={{ opacity: 0.01 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex-grow flex flex-col"
      >
        <section className="relative min-h-[50vh] md:min-h-[500px] flex flex-col justify-center items-center px-4 md:px-margin-edge overflow-hidden">
          <div className="absolute inset-0 z-0">
            <motion.img
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=1600&q=80"
              alt=""
              initial={{ scale: 1.1 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.5 }}
              className="absolute inset-0 w-full h-full object-cover opacity-20"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/80 to-background" />
          </div>
          <div className="z-10 text-center max-w-2xl mx-auto">
            <span className="font-headline text-[11px] tracking-[0.25em] uppercase text-primary block mb-4">
              Getränkekarte
            </span>
            <h1 className="font-display text-[2.5rem] md:text-[3.5rem] font-bold text-charcoal leading-[1.1] mb-4">
              La Cantina
            </h1>
            <p className="font-body text-lg text-on-surface-variant max-w-lg mx-auto">
              Ausgewählte Weine aus Italien, klassische Aperitivi, Craft Beer und hausgemachte Limonata.
            </p>
          </div>
        </section>

        <DrinkFilter
          categories={drinkCategories}
          active={activeCategory}
          onChange={handleChange}
        />

        <section className="px-4 md:px-margin-edge max-w-container mx-auto w-full py-stack-lg">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0.01, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
            >
              {filtered.map((drink, i) => (
                <DrinkCard key={drink.id} drink={drink} index={i} />
              ))}
            </motion.div>
          </AnimatePresence>

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="font-body text-on-surface-variant">In dieser Kategorie gibt es noch keine Einträge.</p>
            </div>
          )}
        </section>
      </motion.main>
    </>
  )
}
