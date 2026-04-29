import { useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SEO from '../components/SEO'
import Marquee from '../components/Marquee'
import { categories, menuItems } from '../data/menu'

const categoryVariants = {
  hidden: { opacity: 0.01, y: 10 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.05, duration: 0.3 },
  }),
}

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('all')

  const filteredItems = activeCategory === 'all'
    ? menuItems
    : menuItems.filter((item) => item.category === activeCategory)

  const handleCategoryChange = useCallback((id) => {
    setActiveCategory(id)
  }, [])

  return (
    <>
      <SEO
        title="Menü"
        description="Entdecken Sie unsere Speisekarte — neapolitanische Pizza, handgemachte Pasta, Antipasti und Dolci."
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
              src="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1600&q=80"
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-10"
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
              SPEISEKARTE
            </motion.span>
            <motion.h1
              initial={{ opacity: 0.01, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-display text-headline-xl md:text-[3.5rem] font-bold text-charcoal mb-6"
            >
              Buon Appetito.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0.01, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-body text-body-lg text-on-surface-variant max-w-2xl mx-auto"
            >
              Von der klassischen Margherita bis zur Trüffel-Kreation — jedes Gericht ein Meisterwerk.
            </motion.p>
          </div>
        </section>

        {/* Marquee */}
        <Marquee
          items={['Pizza', 'Pasta', 'Antipasti', 'Dolci', 'Holzofen', '72h Teig', 'San Marzano', 'Fior di Latte', 'Frisch gemacht', 'Buon Appetito']}
          speed={28}
          className="py-4 border-y border-charcoal/5 bg-background"
        />

        {/* Filter + Menu */}
        <section className="max-w-container mx-auto px-4 md:px-margin-edge">
          {/* Category Filter */}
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

          {/* Menu Items */}
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0.01 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6"
          >
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="glass-panel p-5 md:p-6 flex justify-between items-start gap-4 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 group"
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-headline text-headline-md font-bold text-charcoal">{item.name}</h3>
                    {item.tag && (
                      <span className="font-headline text-[9px] tracking-[0.15em] uppercase bg-primary/10 text-primary px-2 py-0.5 rounded-full">
                        {item.tag}
                      </span>
                    )}
                    {item.popular && (
                      <span className="font-headline text-[9px] tracking-[0.15em] uppercase bg-accent/10 text-accent px-2 py-0.5 rounded-full">
                        Beliebt
                      </span>
                    )}
                  </div>
                  <p className="font-body text-sm text-on-surface-variant leading-relaxed">{item.description}</p>
                </div>
                <span className="font-display text-xl md:text-2xl font-bold text-charcoal flex-shrink-0">{`€${item.price}`}</span>
              </div>
            ))}
          </motion.div>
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
                Jetzt Tisch reservieren
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant mb-8">
                Für besondere Anlässe, Gruppen oder einfach so — wir freuen uns auf euch.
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
    </>
  )
}