import { useState, useMemo, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import SEO from '../components/SEO'
import ReviewCard from '../components/ReviewCard'
import { reviews } from '../data/reviews'

const filters = ['Alle', 'Pizza', 'Service', 'Ambiente', 'Highlight']

export default function Reviews() {
  const [activeFilter, setActiveFilter] = useState('Alle')
  const [visibleCount, setVisibleCount] = useState(6)

  const average = useMemo(() => {
    return (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
  }, [])

  const filtered = useMemo(() => {
    if (activeFilter === 'Alle') return reviews
    return reviews.filter((r) => r.tags?.includes(activeFilter))
  }, [activeFilter])

  const visible = filtered.slice(0, visibleCount)
  const hasMore = visibleCount < filtered.length

  const handleLoadMore = useCallback(() => {
    setVisibleCount((c) => c + 6)
  }, [])

  return (
    <>
      <SEO
        title="Gästebuch"
        description="Was unsere Gäste über Slices sagen – echte Bewertungen und Geschichten."
      />
      <motion.main
        initial={{ opacity: 0.01 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex-grow flex flex-col"
      >
        <section className="relative min-h-[40vh] md:min-h-[400px] flex flex-col justify-center items-center px-4 md:px-margin-edge">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80"
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-10"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/70 to-background" />
          </div>
          <div className="z-10 text-center max-w-2xl mx-auto">
            <span className="font-headline text-[11px] tracking-[0.25em] uppercase text-primary block mb-4">
              Gästebuch
            </span>
            <h1 className="font-display text-[2.5rem] md:text-[3.5rem] font-bold text-charcoal leading-[1.1] mb-4">
              Was unsere Gäste sagen
            </h1>

            <div className="flex flex-col items-center gap-2 mb-4">
              <motion.span
                initial={{ opacity: 0.01, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="font-display text-5xl font-bold text-charcoal"
              >
                {average}
              </motion.span>
              <div className="flex gap-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.round(average) ? 'text-primary fill-primary' : 'text-charcoal/10'
                    }`}
                  />
                ))}
              </div>
              <span className="font-body text-sm text-on-surface-variant">
                Basierend auf {reviews.length} Google-Bewertungen
              </span>
            </div>
          </div>
        </section>

        <section className="px-4 md:px-margin-edge max-w-container mx-auto w-full mb-8">
          <div className="flex flex-wrap justify-center gap-2">
            {filters.map((f) => (
              <button
                type="button"
                key={f}
                onClick={() => { setActiveFilter(f); setVisibleCount(6) }}
                aria-pressed={activeFilter === f}
                className={`px-4 py-2 rounded-full font-headline text-[11px] tracking-[0.1em] uppercase transition-colors ${
                  activeFilter === f
                    ? 'bg-primary text-charcoal'
                    : 'bg-charcoal/5 text-on-surface-variant hover:bg-charcoal/10'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </section>

        <section className="px-4 md:px-margin-edge max-w-container mx-auto w-full pb-stack-lg">
          <div className="columns-1 md:columns-2 lg:columns-3 gap-5 space-y-5">
            {visible.map((review, i) => (
              <div key={review.id} className="break-inside-avoid">
                <ReviewCard review={review} index={i} />
              </div>
            ))}
          </div>

          {hasMore && (
            <div className="flex justify-center mt-10">
              <button
                type="button"
                onClick={handleLoadMore}
                className="inline-flex items-center gap-2 bg-charcoal text-background font-headline text-[11px] tracking-[0.15em] uppercase px-6 py-3 rounded-full hover:bg-primary transition-colors duration-300"
              >
                Mehr laden
              </button>
            </div>
          )}

          {filtered.length === 0 && (
            <div className="text-center py-20">
              <p className="font-body text-on-surface-variant">Keine Bewertungen in dieser Kategorie.</p>
            </div>
          )}
        </section>
      </motion.main>
    </>
  )
}
