import { motion } from 'framer-motion'
import SEO from '../components/SEO'

export default function Impressum() {
  return (
    <>
      <SEO title="Impressum" description="Impressum — Slices Pizzeria & Bar" />
      <motion.main
        initial={{ opacity: 0.01 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex-grow flex flex-col items-center px-4 md:px-margin-edge py-24 md:py-32"
      >
        <div className="max-w-2xl w-full">
          <h1 className="font-display text-headline-xl font-bold text-charcoal mb-8">Impressum</h1>

          <div className="prose max-w-none space-y-6">
            <div>
              <h2 className="font-headline text-headline-md font-bold text-charcoal">Angaben gemäß § 5 TMG</h2>
              <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                Slices Pizzeria & Bar GmbH<br />
                Musterstraße 42<br />
                10115 Berlin<br />
                Deutschland
              </p>
            </div>

            <div>
              <h2 className="font-headline text-headline-md font-bold text-charcoal">Kontakt</h2>
              <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                Telefon: +49 30 1234 5678<br />
                E-Mail: ciao@slices.de
              </p>
            </div>

            <div>
              <h2 className="font-headline text-headline-md font-bold text-charcoal">Geschäftsführer</h2>
              <p className="font-body text-body-md text-on-surface-variant">Antonio Rossi</p>
            </div>

            <div>
              <h2 className="font-headline text-headline-md font-bold text-charcoal">Registereintrag</h2>
              <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                Amtsgericht Berlin-Charlottenburg<br />
                HRB 123456 B
              </p>
            </div>

            <div>
              <h2 className="font-headline text-headline-md font-bold text-charcoal">Umsatzsteuer-ID</h2>
              <p className="font-body text-body-md text-on-surface-variant">
                Umsatzsteuer-Identifikationsnummer gemäß § 27a Umsatzsteuergesetz:<br />
                DE 123 456 789
              </p>
            </div>
          </div>
        </div>
      </motion.main>
    </>
  )
}