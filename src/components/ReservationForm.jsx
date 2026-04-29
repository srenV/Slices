import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Plus, Minus } from 'lucide-react'
import PizzaLoader from './PizzaLoader'

const fieldBase =
  'w-full px-4 py-3 bg-surface border border-on-background/15 rounded-lg font-body text-sm text-on-background placeholder-on-background/30 focus:outline-none focus:border-primary transition-colors min-h-[48px]'

export default function ReservationForm() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    guests: 2,
    message: '',
  })
  const [status, setStatus] = useState('idle')

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleGuests = (delta) => {
    setForm((prev) => ({ ...prev, guests: Math.max(1, Math.min(20, prev.guests + delta)) }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('loading')
    setTimeout(() => setStatus('success'), 1500)
  }

  return (
    <div className="glass-panel p-6 md:p-8">
      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <motion.div
            key="success"
            initial={{ opacity: 0.01, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-4 py-12"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', delay: 0.2 }}
              className="w-16 h-16 rounded-full bg-green-600 flex items-center justify-center"
            >
              <Check className="w-8 h-8 text-white" />
            </motion.div>
            <h3 className="font-display text-2xl font-bold text-on-background">A presto!</h3>
            <p className="font-body text-sm text-on-surface-variant text-center">
              Wir haben Ihre Reservierung erhalten und melden uns bald.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            className="flex flex-col gap-5"
          >
            <h3 className="font-display text-xl font-bold text-on-background mb-2">
              Tisch reservieren
            </h3>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="name" className="font-body text-xs text-on-surface-variant">Name *</label>
              <input
                id="name"
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                className={fieldBase}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="email" className="font-body text-xs text-on-surface-variant">E-Mail *</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  className={fieldBase}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="phone" className="font-body text-xs text-on-surface-variant">Telefon</label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  className={fieldBase}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="date" className="font-body text-xs text-on-surface-variant">Datum *</label>
                <input
                  id="date"
                  name="date"
                  type="date"
                  required
                  value={form.date}
                  onChange={handleChange}
                  className={fieldBase}
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label htmlFor="time" className="font-body text-xs text-on-surface-variant">Uhrzeit *</label>
                <input
                  id="time"
                  name="time"
                  type="time"
                  required
                  value={form.time}
                  onChange={handleChange}
                  className={fieldBase}
                />
              </div>
              <div className="flex flex-col gap-1.5 justify-end">
                <span className="font-body text-xs text-on-surface-variant">Gäste</span>
                <div className="flex items-center gap-3 h-[48px]">
                  <button
                    type="button"
                    onClick={() => handleGuests(-1)}
                    className="w-8 h-8 rounded-full border border-on-background/15 flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-headline text-sm w-6 text-center text-on-background">{form.guests}</span>
                  <button
                    type="button"
                    onClick={() => handleGuests(1)}
                    className="w-8 h-8 rounded-full border border-on-background/15 flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label htmlFor="message" className="font-body text-xs text-on-surface-variant">Nachricht (optional)</label>
              <textarea
                id="message"
                name="message"
                rows={3}
                value={form.message}
                onChange={handleChange}
                className={`${fieldBase} resize-none`}
              />
            </div>

            {status === 'loading' ? (
              <PizzaLoader />
            ) : (
              <button
                type="submit"
                className="group w-full bg-primary text-on-background font-headline text-[11px] tracking-[0.15em] uppercase px-6 py-4 rounded-full hover:bg-charcoal hover:text-background transition-colors duration-300"
              >
                Reservierung anfragen
              </button>
            )}
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
