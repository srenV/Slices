import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock, ExternalLink } from 'lucide-react'
import L from 'leaflet'
import SEO from '../components/SEO'
import OpenStatusBadge from '../components/OpenStatusBadge'
import ReservationForm from '../components/ReservationForm'

const CONTACT = {
  address: 'Musterstraße 42, 10115 Berlin',
  phone: '+49 30 1234 5678',
  email: 'ciao@slices.de',
  lat: 52.5200,
  lng: 13.4050,
}

export default function Contact() {
  const mapRef = useRef(null)

  useEffect(() => {
    if (!mapRef.current) return

    const map = L.map(mapRef.current, {
      zoomControl: false,
      attributionControl: false,
    }).setView([CONTACT.lat, CONTACT.lng], 15)

    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      maxZoom: 19,
    }).addTo(map)

    const icon = L.divIcon({
      className: 'custom-marker',
      html: `<svg width="32" height="40" viewBox="0 0 32 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M16 0C7.16 0 0 7.16 0 16c0 12 16 24 16 24s16-12 16-24C32 7.16 24.84 0 16 0z" fill="var(--color-primary)"/>
        <circle cx="16" cy="16" r="6" fill="var(--color-surface)"/>
      </svg>`,
      iconSize: [32, 40],
      iconAnchor: [16, 40],
    })

    L.marker([CONTACT.lat, CONTACT.lng], { icon })
      .addTo(map)
      .bindPopup('<b>Slices</b><br>Pizzeria & Bar')

    return () => map.remove()
  }, [])

  const infoItems = [
    { icon: MapPin, label: 'Adresse', value: CONTACT.address },
    { icon: Phone, label: 'Telefon', value: CONTACT.phone, href: `tel:${CONTACT.phone}` },
    { icon: Mail, label: 'E-Mail', value: CONTACT.email, href: `mailto:${CONTACT.email}` },
    {
      icon: Clock,
      label: 'Öffnungszeiten',
      value: [
        'Mo–Fr  11:30–22:00',
        'Sa      12:00–23:00',
        'So      12:00–21:00',
      ],
    },
  ]

  return (
    <>
      <SEO title="Kontakt" description="Reservieren Sie Ihren Tisch bei Slices – neapolitanische Pizza in Berlin." />
      <motion.main
        initial={{ opacity: 0.01 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex-grow flex flex-col gap-stack-lg pb-stack-lg"
      >
        <section className="relative min-h-[40vh] md:min-h-[400px] flex flex-col justify-center items-center px-4 md:px-margin-edge">
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1600&q=80"
              alt=""
              className="absolute inset-0 w-full h-full object-cover opacity-10"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/70 to-background" />
          </div>
          <div className="z-10 text-center max-w-2xl mx-auto">
            <span className="font-headline text-[11px] tracking-[0.25em] uppercase text-primary block mb-4">
              Kontakt
            </span>
            <h1 className="font-display text-[2.5rem] md:text-[3.5rem] font-bold text-charcoal leading-[1.1] mb-4">
              Besuchen Sie uns
            </h1>
            <p className="font-body text-lg text-on-surface-variant max-w-lg mx-auto">
              Wir freuen uns auf Sie. Reservieren Sie einen Tisch oder kommen Sie spontan vorbei.
            </p>
          </div>
        </section>

        <section className="px-4 md:px-margin-edge max-w-container mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            <div className="lg:col-span-3">
              <div className="glass-panel overflow-hidden h-[400px] md:h-[500px] relative">
                <div ref={mapRef} className="absolute inset-0 z-0" />
                <a
                  href={`https://www.google.com/maps/dir/?api=1&destination=${CONTACT.lat},${CONTACT.lng}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-4 right-4 z-10 inline-flex items-center gap-2 bg-surface text-charcoal font-headline text-[10px] tracking-[0.15em] uppercase px-4 py-2.5 rounded-full shadow-lg hover:bg-primary hover:text-white transition-colors"
                >
                  Route planen
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-2 flex flex-col gap-6">
              <div className="glass-panel p-6">
                <div className="mb-4">
                  <OpenStatusBadge />
                </div>
                <div className="flex flex-col gap-4">
                  {infoItems.map(({ icon: Icon, label, value, href }) => (
                    <div key={label} className="flex items-start gap-3">
                      <Icon className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                      <div>
                        <span className="font-headline text-[10px] tracking-[0.15em] uppercase text-on-surface-variant block mb-0.5">
                          {label}
                        </span>
                        {Array.isArray(value) ? (
                          <div className="flex flex-col gap-1 font-body text-sm text-on-background whitespace-pre">
                            {value.map((line) => (
                              <span key={line}>{line}</span>
                            ))}
                          </div>
                        ) : href ? (
                          <a
                            href={href}
                            className="font-body text-sm text-on-background hover:text-primary transition-colors"
                          >
                            {value}
                          </a>
                        ) : (
                          <span className="font-body text-sm text-on-background">{value}</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <ReservationForm />
            </div>
          </div>
        </section>
      </motion.main>
    </>
  )
}
