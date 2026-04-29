import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowDown, Flame, Clock, Leaf } from 'lucide-react'
import SEO from '../components/SEO'
import Marquee from '../components/Marquee'

const highlights = [
  { icon: Flame, title: 'Holzofen', desc: 'Bei 485°C gebacken — genau wie in Neapel. 90 Sekunden zur Perfektion.' },
  { icon: Clock, title: 'Frisch gemacht', desc: 'Teig geht 72 Stunden. Sauce aus San Marzano. Alles von Hand.' },
  { icon: Leaf, title: 'Saisonal & Regional', desc: 'Italienische Importe, lokale Bioprodukte. Qualität ohne Kompromiss.' },
]

const featuredPizzas = [
  { name: 'Margherita', price: '€12', desc: 'San Marzano, fior di latte, basilico, EVO', tag: 'Klassiker' },
  { name: 'Tartufo', price: '€19', desc: 'Schwarzer Trüffel, fontina, honig, Rucola', tag: 'Premium' },
  { name: 'Diavola', price: '€15', desc: 'Spicy nduja, mozzarella, chili, Calabrisch', tag: 'Scharf' },
]

const marqueeItems = [
  'Neapolitanische Pizza', 'Holzofen 485°C', 'Teig 72h Gärung', 'San Marzano', 'Fior di Latte',
  'Handgemacht', 'Aus Neapel', 'Italienische Gastfreundschaft', 'Frische Zutaten', 'Olio EVO',
]

const heroWords = ['Echte', 'Pizza.', 'Echte', 'Leidenschaft.']

export default function Home() {
  return (
    <>
      <SEO
        title="Home"
        description="Slices – Authentische neapolitanische Pizza, handgemachte Pasta und italienische Gastfreundschaft in Berlin."
      />
      <motion.main
        initial={{ opacity: 0.01 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex-grow flex flex-col"
      >
        {/* Hero */}
        <section className="relative min-h-[90vh] md:min-h-[921px] flex flex-col justify-center items-center px-4 md:px-margin-edge">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1600&q=80"
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-15"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/70 via-[50%] to-background" />
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] md:w-[700px] md:h-[700px] bg-primary/8 rounded-full blur-[150px] pointer-events-none" />
          </div>

          <div className="z-10 text-center max-w-4xl mx-auto mt-20 min-w-0 px-4">
            <motion.span
              initial={{ opacity: 0.01, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-headline text-[11px] tracking-[0.25em] uppercase text-primary block mb-4"
            >
              Pizzeria & Bar
            </motion.span>
            <h1 className="font-display text-[3rem] md:text-[4.5rem] font-bold text-charcoal leading-[1.1] mb-6">
              {heroWords.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0.01, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.12, ease: 'easeOut' }}
                  className={`inline-block mr-[0.3em] ${i === 3 ? 'text-primary italic' : ''}`}
                >
                  {word}
                </motion.span>
              ))}
            </h1>
            <motion.p
              initial={{ opacity: 0.01, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="font-body text-[1.125rem] text-on-surface-variant max-w-xl mx-auto mb-12 leading-relaxed"
            >
              Neapolitanische Tradition trifft auf moderne Leidenschaft. 72 Stunden Teig, 485°C Holzofen, 90 Sekunden Perfektion.
            </motion.p>
            <motion.div
              initial={{ opacity: 0.01, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                to="/menu"
                className="group inline-flex items-center gap-2 bg-primary text-charcoal font-headline text-[11px] tracking-[0.15em] uppercase px-6 md:px-8 py-3 md:py-4 rounded-full hover:bg-charcoal transition-colors duration-300"
              >
                Menü entdecken
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 border border-charcoal text-charcoal font-headline text-[11px] tracking-[0.15em] uppercase px-6 md:px-8 py-3 md:py-4 rounded-full hover:bg-charcoal hover:text-background transition-colors duration-300"
              >
                Unsere Geschichte
                <ArrowDown className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </section>

        {/* Marquee */}
        <Marquee
          items={marqueeItems}
          speed={30}
          className="py-4 border-y border-charcoal/5 bg-background"
        />

        {/* USP Highlights */}
        <section className="px-4 md:px-margin-edge py-stack-lg max-w-container mx-auto w-full">
          <div className="mb-stack-md text-center">
            <span className="font-headline text-[11px] tracking-[0.25em] uppercase text-primary block mb-4">
              WARUM SLICES
            </span>
            <h2 className="font-display text-[2rem] md:text-headline-lg font-bold text-charcoal mb-3">
              Handwerk. Feuer. Tradition.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter" style={{ perspective: '1000px' }}>
            {highlights.map((item) => {
              const Icon = item.icon
              return (
                <div
                  key={item.title}
                  className="glass-panel p-6 md:p-8 text-center hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1.5 transition-all duration-300 cursor-default"
                >
                  <div className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center bg-primary/5 mx-auto mb-5">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="font-headline text-headline-md text-charcoal font-bold mb-2">{item.title}</h3>
                  <p className="font-body text-body-md text-on-surface-variant">{item.desc}</p>
                </div>
              )
            })}
          </div>
        </section>

        {/* Marquee Reverse */}
        <Marquee
          items={marqueeItems.slice().reverse()}
          speed={35}
          reverse
          className="py-3 border-y border-charcoal/5"
        />

        {/* Featured Pizzas */}
        <section className="px-4 md:px-margin-edge py-stack-lg max-w-container mx-auto w-full">
          <div className="mb-stack-md text-center">
            <span className="font-headline text-[11px] tracking-[0.25em] uppercase text-primary block mb-4">
              AUS DER KÜCHE
            </span>
            <h2 className="font-display text-[2rem] md:text-headline-lg font-bold text-charcoal mb-3">
              Unsere Favoriten.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter" style={{ perspective: '1000px' }}>
            {featuredPizzas.map((pizza) => (
              <div
                key={pizza.name}
                className="glass-panel p-6 md:p-8 text-center relative cursor-default hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1.5 transition-all duration-300"
              >
                {pizza.tag && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 font-headline text-[10px] tracking-[0.2em] uppercase bg-primary text-charcoal px-4 py-1 rounded-full">
                    {pizza.tag}
                  </span>
                )}
                <span className="font-display text-4xl md:text-5xl font-bold text-charcoal">{pizza.price}</span>
                <h3 className="font-headline text-headline-md font-bold text-charcoal mt-2 mb-1">{pizza.name}</h3>
                <p className="font-body text-body-md text-on-surface-variant">{pizza.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-8">
            <Link
              to="/menu"
              className="group inline-flex items-center gap-2 bg-charcoal text-background font-headline text-[11px] tracking-[0.15em] uppercase px-6 md:px-8 py-3 md:py-4 rounded-full hover:bg-primary transition-colors duration-300"
            >
              Vollständiges Menü
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </section>

        {/* About Teaser */}
        <section className="px-4 md:px-margin-edge max-w-container mx-auto w-full">
          <div className="glass-panel overflow-hidden group hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
              <div className="relative h-[280px] md:h-[400px] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80"
                  alt="Pizzeria Innenraum"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-background/80" />
              </div>
              <div className="relative z-10 flex flex-col justify-center p-6 md:p-10">
                <span className="font-headline text-[11px] tracking-[0.25em] uppercase text-primary block mb-4">
                  Unsere Geschichte
                </span>
                <h2 className="font-display text-headline-lg font-bold text-charcoal mb-4">
                  Aus Neapel. Mit Liebe.
                </h2>
                <p className="font-body text-body-md text-on-surface-variant mb-6 leading-relaxed">
                  Drei Generationen Pizza-Tradition. Unser Teig geht 72 Stunden. Unser Ofen brennt bei 485°C. Jede Pizza eine Hommage an Neapel — und an euch.
                </p>
                <Link
                  to="/about"
                  className="group/link inline-flex items-center gap-2 bg-charcoal text-background font-headline text-[11px] tracking-[0.15em] uppercase px-6 py-3 rounded-full hover:bg-primary transition-colors duration-300 w-fit"
                >
                  Mehr erfahren
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="px-4 md:px-margin-edge py-stack-lg max-w-container mx-auto w-full">
          <div className="glass-panel-strong p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-96 md:h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="font-display text-headline-lg font-bold text-charcoal mb-4">
                Tisch reservieren?
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant mb-8">
                Ob romantisch zu zweit oder ausgelassen mit der Familie — wir haben den richtigen Tisch für euch.
              </p>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 bg-charcoal text-background font-headline text-[11px] tracking-[0.15em] uppercase px-6 md:px-10 py-4 md:py-5 rounded-full hover:bg-primary transition-colors duration-300"
              >
                Reservieren
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>
      </motion.main>
    </>
  )
}
