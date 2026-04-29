import { motion } from 'framer-motion'

const HOURS = {
  0: { open: '12:00', close: '21:00' },
  1: { open: '11:30', close: '22:00' },
  2: { open: '11:30', close: '22:00' },
  3: { open: '11:30', close: '22:00' },
  4: { open: '11:30', close: '22:00' },
  5: { open: '11:30', close: '22:00' },
  6: { open: '12:00', close: '23:00' },
}

function parseTime(timeStr) {
  const [h, m] = timeStr.split(':').map(Number)
  return h * 60 + m
}

function getStatus() {
  const now = new Date()
  const day = now.getDay()
  const currentMinutes = now.getHours() * 60 + now.getMinutes()
  const { open, close } = HOURS[day]
  const openMin = parseTime(open)
  const closeMin = parseTime(close)

  if (currentMinutes >= openMin && currentMinutes < closeMin) {
    const minutesLeft = closeMin - currentMinutes
    if (minutesLeft <= 30) {
      return { state: 'closing', text: `Bald geschlossen – noch ${minutesLeft} Min` }
    }
    return { state: 'open', text: 'Jetzt geöffnet' }
  }

  let nextDay = day
  let daysAhead = 0
  while (daysAhead < 7) {
    nextDay = (nextDay + 1) % 7
    daysAhead++
    const nextOpen = HOURS[nextDay].open
    if (nextOpen) {
      const dayNames = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa']
      const prefix = daysAhead === 1 ? 'morgen' : `am ${dayNames[nextDay]}`
      return { state: 'closed', text: `Geschlossen – öffnet ${prefix} ${nextOpen}` }
    }
  }
  return { state: 'closed', text: 'Geschlossen' }
}

export default function OpenStatusBadge() {
  const status = getStatus()

  const colors = {
    open: 'bg-green-600 text-white',
    closing: 'bg-primary text-charcoal',
    closed: 'bg-on-surface-variant/20 text-on-surface-variant',
  }

  return (
    <motion.span
      initial={{ opacity: 0.01, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-headline tracking-[0.1em] uppercase ${colors[status.state]}`}
    >
      {status.state === 'open' && (
        <motion.span
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-2 h-2 rounded-full bg-white"
        />
      )}
      {status.text}
    </motion.span>
  )
}
