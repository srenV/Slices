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
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex-grow flex flex-col"
      >
        {/* Hero */}
        <section className="relative min-h-[90vh] md:min-h-[921px] flex flex-col justify-center items-center px-4 md:px-margin-edge">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-b from-[#faf7f2]/30 via-[#faf7f2]/70 via-[50%] to-[#faf7f2]" />
            <div className="absolute inset-0 opacity-15 bg-[url('https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center" />
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] md:w-[700px] md:h-[700px] bg-[#e85d2a]/8 rounded-full blur-[150px] pointer-events-none" />
          </div>

          <div className="z-10 text-center max-w-4xl mx-auto mt-20 min-w-0 px-4">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-headline text-[11px] tracking-[0.25em] uppercase text-[#e85d2a] block mb-4"
            >
              Pizzeria & Bar
            </motion.span>
            <h1 className="font-display text-[3rem] md:text-[4.5rem] font-bold text-[#1a1208] leading-[1.1] mb-6">
              {heroWords.map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.12, ease: 'easeOut' }}
                  className={`inline-block mr-[0.3em] ${i === 3 ? 'text-[#e85d2a] italic' : i === 1 ? '' : ''}`}
                >
                  {word}
                </motion.span>
              ))}
            </h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="font-body text-[1.125rem] text-[#6b5a45] max-w-xl mx-auto mb-12 leading-relaxed"
            >
              Neapolitanische Tradition trifft auf moderne Leidenschaft. 72 Stunden Teig, 485°C Holzofen, 90 Sekunden Perfektion.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.0 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                to="/menu"
                className="group inline-flex items-center gap-2 bg-[#e85d2a] text-white font-headline text-[11px] tracking-[0.15em] uppercase px-6 md:px-8 py-3 md:py-4 rounded-full hover:bg-[#1a1208] transition-colors duration-300"
              >
                Menü entdecken
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <Link
                to="/about"
                className="group inline-flex items-center gap-2 border border-[#1a1208] text-[#1a1208] font-headline text-[11px] tracking-[0.15em] uppercase px-6 md:px-8 py-3 md:py-4 rounded-full hover:bg-[#1a1208] hover:text-white transition-colors duration-300"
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
          className="py-4 border-y border-[#1a1208]/5 bg-[#faf7f2]"
        />

        {/* USP Highlights */}
        <section className="px-4 md:px-margin-edge py-stack-lg max-w-container mx-auto w-full">
          <div className="mb-stack-md text-center">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-headline text-[11px] tracking-[0.25em] uppercase text-[#e85d2a] block mb-4"
            >
              WARUM SLICES
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-[2rem] md:text-headline-lg font-bold text-[#1a1208] mb-3"
            >
              Handwerk. Feuer. Tradition.
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter" style={{ perspective: '1000px' }}>
            {highlights.map((item, idx) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: idx * 0.1 }}
                  whileHover={{ y: -6, rotateX: 2, rotateY: -1, transition: { duration: 0.2 } }}
                  whileTap={{ scale: 0.98 }}
                  className="glass-panel p-6 md:p-8 text-center hover:shadow-xl hover:shadow-[#e85d2a]/5 transition-all duration-300 cursor-default"
                >
                  <div className="w-12 h-12 rounded-full border border-[#e85d2a]/20 flex items-center justify-center bg-[#e85d2a]/5 mx-auto mb-5">
                    <Icon className="w-5 h-5 text-[#e85d2a]" />
                  </div>
                  <h3 className="font-headline text-headline-md text-[#1a1208] font-bold mb-2">{item.title}</h3>
                  <p className="font-body text-body-md text-[#6b5a45]">{item.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </section>

        {/* Marquee Reverse */}
        <Marquee
          items={marqueeItems.slice().reverse()}
          speed={35}
          reverse
          className="py-3 border-y border-[#1a1208]/5"
        />

        {/* Featured Pizzas */}
        <section className="px-4 md:px-margin-edge py-stack-lg max-w-container mx-auto w-full">
          <div className="mb-stack-md text-center">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-headline text-[11px] tracking-[0.25em] uppercase text-[#e85d2a] block mb-4"
            >
              AUS DER KÜCHE
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="font-display text-[2rem] md:text-headline-lg font-bold text-[#1a1208] mb-3"
            >
              Unsere Favoriten.
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter" style={{ perspective: '1000px' }}>
            {featuredPizzas.map((pizza, idx) => (
              <motion.div
                key={pizza.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                whileHover={{ y: -6, rotateX: 2, rotateY: -1, transition: { duration: 0.2 } }}
                whileTap={{ scale: 0.98 }}
                className="glass-panel p-6 md:p-8 text-center relative cursor-default hover:shadow-xl hover:shadow-[#e85d2a]/5 transition-all duration-300"
              >
                {pizza.tag && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 font-headline text-[10px] tracking-[0.2em] uppercase bg-[#e85d2a] text-white px-4 py-1 rounded-full">
                    {pizza.tag}
                  </span>
                )}
                <span className="font-display text-4xl md:text-5xl font-bold text-[#1a1208]">{pizza.price}</span>
                <h3 className="font-headline text-headline-md font-bold text-[#1a1208] mt-2 mb-1">{pizza.name}</h3>
                <p className="font-body text-body-md text-[#6b5a45]">{pizza.desc}</p>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-8"
          >
            <Link
              to="/menu"
              className="group inline-flex items-center gap-2 bg-[#1a1208] text-white font-headline text-[11px] tracking-[0.15em] uppercase px-6 md:px-8 py-3 md:py-4 rounded-full hover:bg-[#e85d2a] transition-colors duration-300"
            >
              Vollständiges Menü
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </section>

        {/* About Teaser */}
        <section className="px-4 md:px-margin-edge max-w-container mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel overflow-hidden group hover:shadow-xl hover:shadow-[#e85d2a]/5 transition-all duration-300"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
              <div className="relative h-[280px] md:h-[400px] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1571997478649-13e0e0a7c810?auto=format&fit=crop&w=800&q=80"
                  alt="Pizzeria Innenraum"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[#faf7f2]/80" />
              </div>
              <div className="relative z-10 flex flex-col justify-center p-6 md:p-10">
                <span className="font-headline text-[11px] tracking-[0.25em] uppercase text-[#e85d2a] block mb-4">
                  Unsere Geschichte
                </span>
                <h2 className="font-display text-headline-lg font-bold text-[#1a1208] mb-4">
                  Aus Neapel. Mit Liebe.
                </h2>
                <p className="font-body text-body-md text-[#6b5a45] mb-6 leading-relaxed">
                  Drei Generationen Pizza-Tradition. Unser Teig geht 72 Stunden. Unser Ofen brennt bei 485°C. Jede Pizza eine Hommage an Neapel — und an euch.
                </p>
                <Link
                  to="/about"
                  className="group/link inline-flex items-center gap-2 bg-[#1a1208] text-white font-headline text-[11px] tracking-[0.15em] uppercase px-6 py-3 rounded-full hover:bg-[#e85d2a] transition-colors duration-300 w-fit"
                >
                  Mehr erfahren
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-1" />
                </Link>
              </div>
            </div>
          </motion.div>
        </section>

        {/* CTA */}
        <section className="px-4 md:px-margin-edge py-stack-lg max-w-container mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-panel-strong p-8 md:p-12 text-center relative overflow-hidden"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-96 md:h-96 bg-[#e85d2a]/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="font-display text-headline-lg font-bold text-[#1a1208] mb-4">
                Tisch reservieren?
              </h2>
              <p className="font-body text-body-lg text-[#6b5a45] mb-8">
                Ob romantisch zu zweit oder ausgelassen mit der Familie — wir haben den richtigen Tisch für euch.
              </p>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 bg-[#1a1208] text-white font-headline text-[11px] tracking-[0.15em] uppercase px-6 md:px-10 py-4 md:py-5 rounded-full hover:bg-[#e85d2a] transition-colors duration-300"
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