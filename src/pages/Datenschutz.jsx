import { motion } from 'framer-motion'
import SEO from '../components/SEO'

export default function Datenschutz() {
  return (
    <>
      <SEO title="Datenschutz" description="Datenschutzerklärung — Slices Pizzeria & Bar" />
      <motion.main
        initial={{ opacity: 0.01 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex-grow flex flex-col items-center px-4 md:px-margin-edge py-24 md:py-32"
      >
        <div className="max-w-2xl w-full">
          <h1 className="font-display text-headline-xl font-bold text-charcoal mb-8">Datenschutzerklärung</h1>

          <div className="space-y-6">
            <div>
              <h2 className="font-headline text-headline-md font-bold text-charcoal mb-2">1. Datenschutz auf einen Blick</h2>
              <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
              </p>
            </div>

            <div>
              <h2 className="font-headline text-headline-md font-bold text-charcoal mb-2">2. Datenerfassung auf dieser Website</h2>
              <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Wenn Sie unser Reservierungsformular nutzen, werden die von Ihnen eingegebenen Daten (Name, E-Mail, Datum, Uhrzeit, Personenanzahl, Nachricht) zum Zweck der Bearbeitung Ihrer Anfrage gespeichert.
              </p>
            </div>

            <div>
              <h2 className="font-headline text-headline-md font-bold text-charcoal mb-2">3. Ihre Rechte</h2>
              <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                Sie haben jederzeit das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Verarbeitung Ihrer personenbezogenen Daten. Kontaktieren Sie uns dazu unter ciao@slices.de.
              </p>
            </div>

            <div>
              <h2 className="font-headline text-headline-md font-bold text-charcoal mb-2">4. Cookies</h2>
              <p className="font-body text-body-md text-on-surface-variant leading-relaxed">
                Diese Website verwendet keine Tracking-Cookies. Es werden lediglich technisch notwendige Cookies eingesetzt, die für den Betrieb der Seite erforderlich sind.
              </p>
            </div>
          </div>
        </div>
      </motion.main>
    </>
  )
}