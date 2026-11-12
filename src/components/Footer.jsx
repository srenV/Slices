import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import DarkModeToggle from './DarkModeToggle'

export default function Footer() {
  return (
    <footer className="w-full py-12 px-6 md:px-8 border-t border-cream/10 dark:border-on-background/10 bg-charcoal dark:bg-background text-cream dark:text-on-background">
      <div className="max-w-container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <span className="font-display text-3xl font-bold text-primary">Slices</span>
            <p className="font-body text-sm text-cream/60 dark:text-on-background/60 mt-2 leading-relaxed">
              Authentische neapolitanische Pizza, handgemachte Pasta und italienische Gastfreundschaft.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-headline uppercase tracking-[0.15em] text-xs font-bold text-primary mb-4">Navigation</h4>
            <div className="flex flex-col gap-2">
              {[
                { to: '/', label: 'Home' },
                { to: '/menu', label: 'Menü' },
                { to: '/drinks', label: 'La Cantina' },
                { to: '/about', label: 'Über uns' },
                { to: '/galerie', label: 'Galerie' },
                { to: '/reviews', label: 'Gästebuch' },
                { to: '/contact', label: 'Kontakt' },
              ].map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className="font-body text-sm text-cream/60 dark:text-on-background/60 hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Kontakt */}
          <div>
            <h4 className="font-headline uppercase tracking-[0.15em] text-xs font-bold text-primary mb-4">Kontakt</h4>
            <div className="flex flex-col gap-3">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span className="font-body text-sm text-cream/60 dark:text-on-background/60">Musterstraße 42, 10115 Berlin</span>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span className="font-body text-sm text-cream/60 dark:text-on-background/60">+49 30 1234 5678</span>
              </div>
              <div className="flex items-start gap-2">
                <Mail className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                <span className="font-body text-sm text-cream/60 dark:text-on-background/60">ciao@slices.de</span>
              </div>
            </div>
          </div>

          {/* Öffnungszeiten */}
          <div>
            <h4 className="font-headline uppercase tracking-[0.15em] text-xs font-bold text-primary mb-4">Öffnungszeiten</h4>
            <div className="flex flex-col gap-3 font-body text-sm text-cream/60 dark:text-on-background/60">
              <div>
                <span className="block font-headline text-[10px] tracking-[0.15em] uppercase text-primary">Mo–Fr</span>
                <span>11:30–22:00</span>
              </div>
              <div>
                <span className="block font-headline text-[10px] tracking-[0.15em] uppercase text-primary">Sa</span>
                <span>12:00–23:00</span>
              </div>
              <div>
                <span className="block font-headline text-[10px] tracking-[0.15em] uppercase text-primary">So</span>
                <span>12:00–21:00</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-cream/10 dark:border-on-background/10 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <span className="font-body text-xs text-cream/40 dark:text-on-background/40">
            © {new Date().getFullYear()} Slices · Demo-Projekt, kein echtes Restaurant
          </span>
          <div className="flex items-center gap-4">
            <a href="https://srenv.vercel.app/impressum" target="_blank" rel="noopener noreferrer" className="font-body text-xs text-cream/40 dark:text-on-background/40 hover:text-primary transition-colors">Impressum</a>
            <a href="https://srenv.vercel.app/legal" target="_blank" rel="noopener noreferrer" className="font-body text-xs text-cream/40 dark:text-on-background/40 hover:text-primary transition-colors">Datenschutz</a>
            <DarkModeToggle />
          </div>
        </div>
      </div>
    </footer>
  )
}
