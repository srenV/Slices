import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import SEO from '../components/SEO'

export default function NotFound() {
  return (
    <>
      <SEO title="404 — Seite nicht gefunden" />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex-grow flex flex-col items-center justify-center px-4 py-24"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-center"
        >
          <span className="font-display text-7xl md:text-9xl font-bold text-[#e85d2a]">404</span>
          <h1 className="font-display text-2xl md:text-headline-lg font-bold text-[#1a1208] mt-4 mb-3">
            Mamma mia!
          </h1>
          <p className="font-body text-body-lg text-[#6b5a45] mb-8">
            Diese Seite haben wir leider nicht auf der Karte.
          </p>
          <Link
            to="/"
            className="group inline-flex items-center gap-2 bg-[#1a1208] text-white font-headline text-[11px] tracking-[0.15em] uppercase px-6 py-3 rounded-full hover:bg-[#e85d2a] transition-colors duration-300"
          >
            <ArrowLeft className="w-4 h-4 transition-transform duration-200 group-hover:-translate-x-1" />
            Zurück zur Startseite
          </Link>
        </motion.div>
      </motion.main>
    </>
  )
}