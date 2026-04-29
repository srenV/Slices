import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SEO from '../components/SEO'
import Lightbox from '../components/Lightbox'
import { categories, galleryImages } from '../data/gallery'

const categoryVariants = {
  hidden: { opacity: 0.01, y: 10 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.3 },
  }),
}

export default function Galerie() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [lightboxIndex, setLightboxIndex] = useState(-1)

  const filteredImages = activeCategory === 'all'
    ? galleryImages
    : galleryImages.filter((img) => img.category === activeCategory)

  const handleCategoryChange = useCallback((id) => {
    setActiveCategory(id)
  }, [])

  return (
    <>
      <SEO
        title="Galerie"
        description="Einblicke in unsere Pizzeria — handgemachte Pizza, gemütliches Ambiente und frische Zutaten."
      />
      <motion.main
        initial={{ opacity: 0.01 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex-grow flex flex-col gap-stack-lg pb-stack-lg"
      >
        {/* Hero */}
        <section className="relative min-h-[60vh] md:min-h-[700px] flex flex-col justify-center items-center px-4 md:px-margin-edge">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=80"
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-10 grayscale"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 via-[60%] to-background" />
          </div>

          <div className="z-10 text-center max-w-4xl mx-auto mt-20 min-w-0 px-4">
            <motion.span
              initial={{ opacity: 0.01, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-headline text-[11px] tracking-[0.25em] uppercase text-primary block mb-4"
            >
              GALERIE
            </motion.span>
            <motion.h1
              initial={{ opacity: 0.01, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-display text-headline-xl font-bold text-charcoal mb-6"
            >
              Augen zuerst.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0.01, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-body text-body-lg text-on-surface-variant max-w-2xl mx-auto"
            >
              Einblicke in Küche, Restaurant und unsere handgemachten Kreationen.
            </motion.p>
          </div>
        </section>

        {/* Filter + Gallery */}
        <section className="max-w-container mx-auto px-4 md:px-margin-edge">
          <motion.div
            initial={{ opacity: 0.01, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap justify-center gap-2 mb-stack-md"
          >
            {categories.map((cat, i) => (
              <motion.button
                type="button"
                key={cat.id}
                custom={i}
                variants={categoryVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                onClick={() => handleCategoryChange(cat.id)}
                className={`font-headline text-[11px] tracking-[0.15em] uppercase px-4 py-2 rounded-full transition-colors duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-primary text-charcoal'
                    : 'bg-transparent border border-charcoal/10 text-on-surface-variant hover:border-primary/50 hover:text-primary'
                }`}
                aria-pressed={activeCategory === cat.id}
              >
                {cat.label}
              </motion.button>
            ))}
          </motion.div>

          {/* Masonry Gallery */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="columns-1 sm:columns-2 lg:columns-3"
            >
            {filteredImages.map((img, i) => (
              <div
                key={img.id}
                className="break-inside-avoid mb-4"
              >
                <button
                  type="button"
                  onClick={() => setLightboxIndex(i)}
                  className="w-full group relative overflow-hidden rounded-xl cursor-default focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                  aria-label={`Bild öffnen: ${img.alt}`}
                >
                  <div className="relative overflow-hidden rounded-xl">
                    <img
                      src={img.src}
                      alt={img.alt}
                      width={img.width}
                      height={img.height}
                      loading="lazy"
                      className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-white font-headline text-[11px] tracking-[0.15em] uppercase">
                        Ansehen
                      </span>
                    </div>
                    <span className="absolute top-3 left-3 font-headline text-[10px] tracking-[0.15em] uppercase bg-black/50 backdrop-blur-sm text-white px-2 py-1 rounded-full">
                      {categories.find((c) => c.id === img.category)?.label}
                    </span>
                  </div>
                </button>
              </div>
            ))}
          </motion.div>
          </AnimatePresence>
        </section>

        {/* CTA */}
        <section className="max-w-container mx-auto px-4 md:px-margin-edge">
          <motion.div
            initial={{ opacity: 0.01, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel-strong p-8 md:p-12 text-center relative overflow-hidden"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-96 md:h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="font-display text-headline-lg font-bold text-charcoal mb-4">
                Appetit bekommen?
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant mb-8">
                Reservieren Sie Ihren Tisch und erleben Sie Slices live.
              </p>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 bg-charcoal text-background font-headline text-[11px] tracking-[0.15em] uppercase px-6 md:px-10 py-4 md:py-5 rounded-full hover:bg-primary transition-colors duration-300"
              >
                Reservieren
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </motion.div>
        </section>
      </motion.main>

      {/* Lightbox */}
      <Lightbox
        images={filteredImages.map((img) => img.src)}
        isOpen={lightboxIndex >= 0}
        onClose={() => setLightboxIndex(-1)}
        startIndex={lightboxIndex >= 0 ? lightboxIndex : 0}
      />
    </>
  )
}