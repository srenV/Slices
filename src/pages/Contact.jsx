import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import SEO from '../components/SEO'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', date: '', time: '', guests: '2', message: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const contactInfo = [
    { icon: MapPin, label: 'Adresse', value: 'Musterstraße 42, 10115 Berlin' },
    { icon: Phone, label: 'Telefon', value: '+49 30 1234 5678' },
    { icon: Mail, label: 'E-Mail', value: 'ciao@slices.de' },
    { icon: Clock, label: 'Öffnungszeiten', value: 'Mo–Fr 11:30–22:00, Sa 12:00–23:00, So 12:00–21:00' },
  ]

  return (
    <>
      <SEO
        title="Kontakt"
        description="Reservieren Sie Ihren Tisch bei Slices — neapolitanische Pizza in Berlin."
      />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="flex-grow flex flex-col gap-stack-lg pb-stack-lg"
      >
        {/* Hero */}
        <section className="relative min-h-[50vh] md:min-h-[500px] flex flex-col justify-center items-center px-4 md:px-margin-edge">
          <div className="absolute inset-0 z-0">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#faf7f2]/40 via-[60%] to-[#faf7f2]" />
            <div className="absolute inset-0 opacity-10 bg-[url('https://images.unsplash.com/photo-1414235077428-338989a82c5a?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center" />
          </div>

          <div className="z-10 text-center max-w-4xl mx-auto mt-20 min-w-0 px-4">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-headline text-[11px] tracking-[0.25em] uppercase text-[#e85d2a] block mb-4"
            >
              KONTAKT & RESERVIERUNG
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-display text-headline-xl font-bold text-[#1a1208] mb-6"
            >
              Wir freuen uns auf Sie.
            </motion.h1>
          </div>
        </section>

        {/* Contact Content */}
        <section className="max-w-container mx-auto px-4 md:px-margin-edge">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter">
            {/* Contact Info */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="font-display text-headline-lg font-bold text-[#1a1208] mb-4">Besuchen Sie uns.</h2>
                <p className="font-body text-body-md text-[#6b5a45] mb-8 leading-relaxed">
                  Mitten in Berlin. Kommen Sie vorbei, reservieren Sie einen Tisch oder schreiben Sie uns einfach — wir sind für Sie da.
                </p>
              </motion.div>

              <div className="space-y-5">
                {contactInfo.map((item, idx) => {
                  const Icon = item.icon
                  return (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: idx * 0.1 }}
                      className="flex items-start gap-4"
                    >
                      <div className="w-10 h-10 rounded-full bg-[#e85d2a]/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-5 h-5 text-[#e85d2a]" />
                      </div>
                      <div>
                        <h3 className="font-headline text-sm font-bold text-[#1a1208] uppercase tracking-widest">{item.label}</h3>
                        <p className="font-body text-body-md text-[#6b5a45]">{item.value}</p>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </div>

            {/* Reservation Form */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="glass-panel p-6 md:p-8"
            >
              {submitted ? (
                <div className="text-center py-8">
                  <span className="font-display text-4xl block mb-4">🍕</span>
                  <h3 className="font-display text-headline-lg font-bold text-[#1a1208] mb-2">Grazie!</h3>
                  <p className="font-body text-body-md text-[#6b5a45]">Ihre Reservierungsanfrage ist bei uns eingegangen. Wir melden uns in Kürze.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="font-display text-headline-md font-bold text-[#1a1208] mb-2">Tisch reservieren</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-headline text-[11px] tracking-[0.15em] uppercase text-[#6b5a45] block mb-1.5">Name *</label>
                      <input
                        type="text"
                        name="name"
                        required
                        value={form.name}
                        onChange={handleChange}
                        className="w-full bg-[#faf7f2] border border-[#1a1208]/10 rounded-lg px-4 py-2.5 font-body text-body-md text-[#1a1208] focus:outline-none focus:border-[#e85d2a] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="font-headline text-[11px] tracking-[0.15em] uppercase text-[#6b5a45] block mb-1.5">E-Mail *</label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={form.email}
                        onChange={handleChange}
                        className="w-full bg-[#faf7f2] border border-[#1a1208]/10 rounded-lg px-4 py-2.5 font-body text-body-md text-[#1a1208] focus:outline-none focus:border-[#e85d2a] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="font-headline text-[11px] tracking-[0.15em] uppercase text-[#6b5a45] block mb-1.5">Datum *</label>
                      <input
                        type="date"
                        name="date"
                        required
                        value={form.date}
                        onChange={handleChange}
                        className="w-full bg-[#faf7f2] border border-[#1a1208]/10 rounded-lg px-4 py-2.5 font-body text-body-md text-[#1a1208] focus:outline-none focus:border-[#e85d2a] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="font-headline text-[11px] tracking-[0.15em] uppercase text-[#6b5a45] block mb-1.5">Uhrzeit *</label>
                      <input
                        type="time"
                        name="time"
                        required
                        value={form.time}
                        onChange={handleChange}
                        className="w-full bg-[#faf7f2] border border-[#1a1208]/10 rounded-lg px-4 py-2.5 font-body text-body-md text-[#1a1208] focus:outline-none focus:border-[#e85d2a] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="font-headline text-[11px] tracking-[0.15em] uppercase text-[#6b5a45] block mb-1.5">Personen</label>
                      <select
                        name="guests"
                        value={form.guests}
                        onChange={handleChange}
                        className="w-full bg-[#faf7f2] border border-[#1a1208]/10 rounded-lg px-4 py-2.5 font-body text-body-md text-[#1a1208] focus:outline-none focus:border-[#e85d2a] transition-colors"
                      >
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                          <option key={n} value={n}>{n} {n === 1 ? 'Person' : 'Personen'}</option>
                        ))}
                        <option value="9+">9+ Personen</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="font-headline text-[11px] tracking-[0.15em] uppercase text-[#6b5a45] block mb-1.5">Nachricht</label>
                    <textarea
                      name="message"
                      rows={3}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Besondere Wünsche, Allergien, Anlässe..."
                      className="w-full bg-[#faf7f2] border border-[#1a1208]/10 rounded-lg px-4 py-2.5 font-body text-body-md text-[#1a1208] focus:outline-none focus:border-[#e85d2a] transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#e85d2a] text-white font-headline text-[11px] tracking-[0.15em] uppercase px-6 py-3 rounded-full hover:bg-[#1a1208] transition-colors duration-300"
                  >
                    Reservierung anfragen
                  </button>
                </form>
              )}
            </motion.div>
          </div>
        </section>
      </motion.main>
    </>
  )
}