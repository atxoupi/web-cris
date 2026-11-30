import { motion } from 'framer-motion'

export default function TallerCard({ title, description, image, date }) {
  const formatted = date
    ? new Date(date + 'T00:00:00').toLocaleDateString('es-ES', {
        day: 'numeric', month: 'long', year: 'numeric',
      })
    : null

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="bg-surface rounded-2xl shadow-sm border border-border overflow-hidden flex flex-col h-full"
    >
      {image && (
        <div className="aspect-square overflow-hidden bg-border">
          <img src={image} alt={title} className="w-full h-full object-cover" />
        </div>
      )}
      <div className="p-5 flex flex-col gap-2 flex-1">
        {formatted && (
          <span className="text-xs font-semibold text-gold uppercase tracking-wide">{formatted}</span>
        )}
        <h3 className="font-bold text-text text-lg leading-snug">{title}</h3>
        <p className="text-muted text-sm leading-relaxed flex-1">{description}</p>
      </div>
    </motion.article>
  )
}
