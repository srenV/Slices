import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SEO from '../components/SEO'
import useCountUp from '../hooks/useCountUp'

const values = [
  { title: 'Teig', desc: 'Stunden langsame Gärung. Tipo 00 Mehl aus Italien. Wasser. Salz. Hefe. Nichts weiter.', target: 72, suffix: 'h' },
  { title: 'Ofen', desc: 'Traditioneller Holzofen bei °C. 90 Sekunden für den perfekten Rand — leopard-spotted, wie in Neapel.', target: 485, suffix: '°' },
  { title: 'Zutaten', desc: 'San Marzano Tomaten, fior di latte aus Kampanien, natives Olivenöl extra. Keine Kompromisse.', target: 100, suffix: '%' },
]

function AnimatedValue({ target, suffix }) {
  const { count, ref } = useCountUp(target, 1500)
  return <span ref={ref}>{count}{suffix}</span>
}

const timeline = [
  { year: '1965', event: 'Nonna Maria eröffnet die erste Pizzeria in Neapel-Posillipo.' },
  { year: '1998', event: 'Sohn Antonio bringt das Familienrezept nach Berlin.' },
  { year: '2019', event: 'Slices öffnet — die dritte Generation, derselbe Teig.' },
  { year: 'Heute', event: 'Jede Pizza ein Versprechen: Tradition, Feuer, Liebe.' },
]

export default function About() {
  return (
    <>
      <SEO
        title="Über uns"
        description="Drei Generationen Pizza-Tradition. Von Neapel nach Berlin — unsere Geschichte, unsere Leidenschaft."
      />
      <motion.main
        initial={{ opacity: 0.01 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex-grow flex flex-col gap-stack-lg pb-stack-lg"
      >
        {/* Hero */}
        <section className="relative min-h-[70vh] md:min-h-[800px] flex flex-col justify-center items-center px-4 md:px-margin-edge">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=80"
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-15"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/50 via-[50%] to-background" />
          </div>

          <div className="z-10 text-center max-w-4xl mx-auto mt-20 min-w-0 px-4">
            <motion.span
              initial={{ opacity: 0.01, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-headline text-[11px] tracking-[0.25em] uppercase text-primary block mb-4"
            >
              UNSERE GESCHICHTE
            </motion.span>
            <motion.h1
              initial={{ opacity: 0.01, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-display text-headline-xl md:text-[3.5rem] font-bold text-charcoal mb-6"
            >
              Drei Generationen.
              <br />
              <span className="text-primary italic">Eine Leidenschaft.</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0.01, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="font-body text-body-lg text-on-surface-variant max-w-2xl mx-auto"
            >
              Von Neapels Küste in Berlins Herz — die Geschichte einer Familie, die Pizza nicht nur macht, sondern lebt.
            </motion.p>
          </div>
        </section>

        {/* Values */}
        <section className="max-w-container mx-auto px-4 md:px-margin-edge">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
            {values.map((val) => (
              <div
                key={val.title}
                className="glass-panel p-6 md:p-8 text-center hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 transition-all duration-300"
              >
                <span className="font-display text-5xl md:text-6xl font-bold text-primary"><AnimatedValue target={val.target} suffix={val.suffix} /></span>
                <h3 className="font-headline text-headline-md font-bold text-charcoal mt-3 mb-2">{val.title}</h3>
                <p className="font-body text-body-md text-on-surface-variant leading-relaxed">{val.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Story */}
        <section className="max-w-container mx-auto px-4 md:px-margin-edge">
          <div className="glass-panel overflow-hidden group hover:shadow-xl hover:shadow-primary/5 transition-all duration-300">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
              <div className="relative h-[300px] md:h-[500px] overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1542834369-f10ebf06d3e0?auto=format&fit=crop&w=800&q=80"
                  alt="Pizzabäcker im Holzofen"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="relative z-10 flex flex-col justify-center p-6 md:p-10">
                <span className="font-headline text-[11px] tracking-[0.25em] uppercase text-primary block mb-4">
                  DIE GESCHICHTE
                </span>
                <h2 className="font-display text-headline-lg font-bold text-charcoal mb-4">
                  Von Neapel. Für Berlin.
                </h2>
                <p className="font-body text-body-md text-on-surface-variant mb-4 leading-relaxed">
                  1965 backte Nonna Maria ihre erste Pizza in Posillipo. Der Teig ging über Nacht. Die Sauce aus eigenen Tomaten. Der Ofen — Holz, wie es sein muss.
                </p>
                <p className="font-body text-body-md text-on-surface-variant mb-6 leading-relaxed">
                  Drei Generationen später, 1600 km weiter nördlich: derselbe Teig, derselbe Ofen, dasselbe Versprechen. Bei Slices backen wir nicht einfach Pizza. Wir backen Tradition.
                </p>
                <Link
                  to="/menu"
                  className="group/link inline-flex items-center gap-2 bg-charcoal text-background font-headline text-[11px] tracking-[0.15em] uppercase px-6 py-3 rounded-full hover:bg-primary transition-colors duration-300 w-fit"
                >
                  Zum Menü
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover/link:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="max-w-container mx-auto px-4 md:px-margin-edge">
          <div className="mb-stack-md text-center">
            <span className="font-headline text-[11px] tracking-[0.25em] uppercase text-primary block mb-4">
              MEILENSTEINE
            </span>
            <h2 className="font-display text-headline-lg font-bold text-charcoal">
              Unsere Reise.
            </h2>
          </div>

          <div className="max-w-2xl mx-auto">
            {timeline.map((item, idx) => (
              <div
                key={item.year}
                className="flex gap-6 mb-8 last:mb-0"
              >
                <div className="flex flex-col items-center">
                  <div className="w-3 h-3 rounded-full bg-primary flex-shrink-0" />
                  {idx < timeline.length - 1 && <div className="w-0.5 flex-grow bg-primary/20 mt-2" />}
                </div>
                <div className="pb-8">
                  <span className="font-display text-2xl font-bold text-primary">{item.year}</span>
                  <p className="font-body text-body-md text-on-surface-variant mt-1 leading-relaxed">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="max-w-container mx-auto px-4 md:px-margin-edge">
          <div className="glass-panel-strong p-8 md:p-12 text-center relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-96 md:h-96 bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
            <div className="relative z-10 max-w-2xl mx-auto">
              <h2 className="font-display text-headline-lg font-bold text-charcoal mb-4">
                Kommen Sie vorbei.
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant mb-8">
                Der Ofen ist heiß. Der Teig geht. Wir freuen uns auf Sie.
              </p>
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 bg-charcoal text-background font-headline text-[11px] tracking-[0.15em] uppercase px-6 md:px-10 py-4 md:py-5 rounded-full hover:bg-primary transition-colors duration-300"
              >
                Tisch reservieren
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>
      </motion.main>
    </>
  )
}
