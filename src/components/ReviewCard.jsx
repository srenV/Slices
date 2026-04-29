import { motion } from 'framer-motion'
import { Quote } from 'lucide-react'

function getInitials(name) {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()
}

function formatDate(dateStr) {
  const diff = Math.floor((Date.now() - new Date(dateStr).getTime()) / (1000 * 60 * 60 * 24))
  if (diff === 0) return 'heute'
  if (diff === 1) return 'gestern'
  if (diff < 7) return `vor ${diff} Tagen`
  if (diff < 30) return `vor ${Math.floor(diff / 7)} Wochen`
  return `vor ${Math.floor(diff / 30)} Monaten`
}

export default function ReviewCard({ review }) {
  return (
    <motion.div
      whileHover={{ scale: 1.02, zIndex: 10 }}
      className="glass-panel p-5 md:p-6 relative group cursor-default"
    >
      <Quote className="w-6 h-6 text-primary/20 absolute top-4 right-4" />

      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center font-headline text-xs text-white">
          {getInitials(review.name)}
        </div>
        <div>
          <span className="font-body text-sm font-medium text-charcoal block">
            {review.name}
          </span>
          <span className="font-body text-[11px] text-on-surface-variant">
            {formatDate(review.date)}
          </span>
        </div>
      </div>

      <div className="flex gap-1 mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className={`w-2 h-2 rounded-full ${
              i < review.rating ? 'bg-primary' : 'bg-charcoal/10'
            }`}
          />
        ))}
      </div>

      <p className="font-display text-base italic text-charcoal/90 leading-relaxed mb-4">
        „{review.text}“
      </p>

      {review.tags?.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-3 border-t border-charcoal/5">
          {review.tags.map((tag) => (
            <span
              key={tag}
              className={`font-headline text-[10px] tracking-wider uppercase px-2 py-0.5 rounded-full ${
                tag === 'Highlight'
                  ? 'bg-primary/15 text-primary'
                  : 'bg-charcoal/10 text-on-surface-variant'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      )}
    </motion.div>
  )
}
