import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaXmark } from 'react-icons/fa6'

export default function TallerDetalleModal({ taller, onClose }) {
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [onClose])

  const formatted = taller.date
    ? new Date(taller.date + 'T00:00:00').toLocaleDateString('es-ES', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
      })
    : null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
      onClick={onClose}
    >
      <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-surface rounded-2xl shadow-xl max-w-lg w-full overflow-y-auto max-h-[90vh]"
        >
          {taller.image && (
            <div className="aspect-square overflow-hidden">
              <img src={taller.image} alt={taller.name} className="w-full h-full object-cover" />
            </div>
          )}
          <div className="p-6">
            <div className="flex justify-between items-start gap-4 mb-3">
              <h2 className="text-2xl font-bold text-text">{taller.name}</h2>
              <button
                onClick={onClose}
                className="shrink-0 text-muted hover:text-text transition-colors"
                aria-label="Cerrar"
              >
                <FaXmark size={20} />
              </button>
            </div>
            {formatted && (
              <p className="text-xs font-semibold text-gold uppercase tracking-wide mb-4">{formatted}</p>
            )}
            <p className="text-muted text-sm leading-relaxed mb-3">{taller.description}</p>
            {taller.text && (
              <p className="text-text text-sm leading-relaxed whitespace-pre-line">{taller.text}</p>
            )}
          </div>
        </motion.div>
    </motion.div>
  )
}
