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

export default function ReviewCard({ review, index }) {
  const rotation = [-2, -1, 0, 1, 2][index % 5]

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, rotate: 0 }}
      whileInView={{ opacity: 1, y: 0, rotate: rotation }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: (index % 6) * 0.08 }}
      whileHover={{ rotate: 0, scale: 1.02, zIndex: 10 }}
      className="glass-panel p-5 md:p-6 relative group cursor-default"
      style={{ transformOrigin: 'center center' }}
    >
      <Quote className="w-6 h-6 text-[#e85d2a]/20 absolute top-4 right-4" />

      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-[#e85d2a] flex items-center justify-center font-headline text-xs text-white">
          {getInitials(review.name)}
        </div>
        <div>
          <span className="font-body text-sm font-medium text-[#1a1208] block">
            {review.name}
          </span>
          <span className="font-body text-[11px] text-[#6b5a45]">
            {formatDate(review.date)}
          </span>
        </div>
      </div>

      <div className="flex gap-1 mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <span
            key={i}
            className={`w-2 h-2 rounded-full ${
              i < review.rating ? 'bg-[#e85d2a]' : 'bg-[#1a1208]/10'
            }`}
          />
        ))}
      </div>

      <p className="font-display text-base italic text-[#1a1208]/90 leading-relaxed mb-4">
        „{review.text}“
      </p>

      {review.tags?.length > 0 && (
        <div className="flex flex-wrap gap-1.5 pt-3 border-t border-[#1a1208]/5">
          {review.tags.map((tag) => (
            <span
              key={tag}
              className={`font-headline text-[10px] tracking-wider uppercase px-2 py-0.5 rounded-full ${
                tag === 'Highlight'
                  ? 'bg-[#e85d2a]/10 text-[#e85d2a]'
                  : 'bg-[#1a1208]/5 text-[#6b5a45]'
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
