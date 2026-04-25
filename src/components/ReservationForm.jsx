import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, Plus, Minus } from 'lucide-react'
import PizzaLoader from './PizzaLoader'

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
  const [focused, setFocused] = useState({})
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

  const inputClass =
    'w-full px-4 py-3 bg-transparent border border-[#1a1208]/15 rounded-lg font-body text-sm text-[#1a1208] placeholder-transparent focus:outline-none focus:border-[#e85d2a] transition-colors'

  const labelClass = (name) =>
    `absolute left-4 font-body text-xs transition-all duration-200 pointer-events-none ${
      focused[name] || form[name]
        ? '-top-2 bg-[#faf7f2] px-1 text-[#e85d2a] text-[10px]'
        : 'top-3.5 text-[#6b5a45]'
    }`

  return (
    <div className="glass-panel p-6 md:p-8">
      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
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
            <h3 className="font-display text-2xl font-bold text-[#1a1208]">A presto!</h3>
            <p className="font-body text-sm text-[#6b5a45] text-center">
              Wir haben Ihre Reservierung erhalten und melden uns bald.
            </p>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            className="flex flex-col gap-5"
          >
            <h3 className="font-display text-xl font-bold text-[#1a1208] mb-2">
              Tisch reservieren
            </h3>

            <div className="relative">
              <label className={labelClass('name')}>Name</label>
              <input
                name="name"
                type="text"
                required
                value={form.name}
                onChange={handleChange}
                onFocus={() => setFocused((p) => ({ ...p, name: true }))}
                onBlur={() => setFocused((p) => ({ ...p, name: false }))}
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div className="relative">
                <label className={labelClass('email')}>E-Mail</label>
                <input
                  name="email"
                  type="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  onFocus={() => setFocused((p) => ({ ...p, email: true }))}
                  onBlur={() => setFocused((p) => ({ ...p, email: false }))}
                  className={inputClass}
                />
              </div>
              <div className="relative">
                <label className={labelClass('phone')}>Telefon</label>
                <input
                  name="phone"
                  type="tel"
                  value={form.phone}
                  onChange={handleChange}
                  onFocus={() => setFocused((p) => ({ ...p, phone: true }))}
                  onBlur={() => setFocused((p) => ({ ...p, phone: false }))}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
              <div className="relative">
                <label className={labelClass('date')}>Datum</label>
                <input
                  name="date"
                  type="date"
                  required
                  value={form.date}
                  onChange={handleChange}
                  onFocus={() => setFocused((p) => ({ ...p, date: true }))}
                  onBlur={() => setFocused((p) => ({ ...p, date: false }))}
                  className={inputClass}
                />
              </div>
              <div className="relative">
                <label className={labelClass('time')}>Uhrzeit</label>
                <input
                  name="time"
                  type="time"
                  required
                  value={form.time}
                  onChange={handleChange}
                  onFocus={() => setFocused((p) => ({ ...p, time: true }))}
                  onBlur={() => setFocused((p) => ({ ...p, time: false }))}
                  className={inputClass}
                />
              </div>
              <div className="flex items-center gap-3">
                <span className="font-body text-xs text-[#6b5a45]">Gäste</span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleGuests(-1)}
                    className="w-8 h-8 rounded-full border border-[#1a1208]/15 flex items-center justify-center hover:border-[#e85d2a] hover:text-[#e85d2a] transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-headline text-sm w-6 text-center">{form.guests}</span>
                  <button
                    type="button"
                    onClick={() => handleGuests(1)}
                    className="w-8 h-8 rounded-full border border-[#1a1208]/15 flex items-center justify-center hover:border-[#e85d2a] hover:text-[#e85d2a] transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            <div className="relative">
              <label className={labelClass('message')}>Nachricht (optional)</label>
              <textarea
                name="message"
                rows={3}
                value={form.message}
                onChange={handleChange}
                onFocus={() => setFocused((p) => ({ ...p, message: true }))}
                onBlur={() => setFocused((p) => ({ ...p, message: false }))}
                className={`${inputClass} resize-none`}
              />
            </div>

            {status === 'loading' ? (
              <PizzaLoader />
            ) : (
              <button
                type="submit"
                className="group w-full bg-[#e85d2a] text-white font-headline text-[11px] tracking-[0.15em] uppercase px-6 py-4 rounded-full hover:bg-[#1a1208] transition-colors duration-300"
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
