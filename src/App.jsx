import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import SoundToggle from './components/SoundToggle'
import ScrollToTop from './components/ScrollToTop'
import PageTransition from './components/PageTransition'
import ErrorBoundary from './components/ErrorBoundary'
import LoadingSpinner from './components/LoadingSpinner'

const Home = lazy(() => import('./pages/Home'))
const Menu = lazy(() => import('./pages/Menu'))
const About = lazy(() => import('./pages/About'))
const Galerie = lazy(() => import('./pages/Galerie'))
const Contact = lazy(() => import('./pages/Contact'))
const Drinks = lazy(() => import('./pages/Drinks'))
const Reviews = lazy(() => import('./pages/Reviews'))

// Demo-Projekt: Impressum und Datenschutz des tatsächlichen Betreibers (alte Pfade leiten weiter)
const External = ({ to }) => {
  window.location.replace(to)
  return null
}
const NotFound = lazy(() => import('./pages/NotFound'))

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <div className="flex-grow flex flex-col">
      <AnimatePresence mode="wait">
        <PageTransition key={location.pathname}>
          <Routes location={location}>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/about" element={<About />} />
            <Route path="/galerie" element={<Galerie />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/drinks" element={<Drinks />} />
            <Route path="/reviews" element={<Reviews />} />
            <Route path="/impressum" element={<External to="https://srenv.vercel.app/impressum" />} />
            <Route path="/datenschutz" element={<External to="https://srenv.vercel.app/legal" />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </PageTransition>
      </AnimatePresence>
    </div>
  )
}

function RouterAwareErrorBoundary({ children }) {
  const { pathname } = useLocation()
  return <ErrorBoundary key={pathname}>{children}</ErrorBoundary>
}

export default function App() {
  return (
    <BrowserRouter>
      <RouterAwareErrorBoundary>
        <ScrollToTop />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[150] bg-charcoal text-background px-4 py-2 font-headline text-[11px] tracking-[0.15em] uppercase focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          Zum Inhalt springen
        </a>
        <div className="min-h-screen flex flex-col bg-background text-on-background transition-colors duration-300 overflow-x-hidden">
          <Navbar />
          <div id="main-content" className="flex-grow flex flex-col">
            <Suspense fallback={<LoadingSpinner />}>
              <AnimatedRoutes />
            </Suspense>
          </div>
          <Footer />
          <SoundToggle />
        </div>
      </RouterAwareErrorBoundary>
    </BrowserRouter>
  )
}