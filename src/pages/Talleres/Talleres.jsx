import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import TallerCard from '../../components/TallerCard/TallerCard'
import TallerDetalleModal from './TallerDetalleModal'
import { useGetTalleres } from '../../services/talleres'

export default function Talleres() {
  const { data: talleres, isLoading } = useGetTalleres()
  const [selected, setSelected] = useState(null)

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-bold text-gold mb-10 text-center"
      >
        Talleres
      </motion.h1>

      {isLoading && (
        <p className="text-center text-muted py-20">Cargando talleres…</p>
      )}

      {!isLoading && (!talleres || talleres.length === 0) && (
        <p className="text-center text-muted py-20">
          No hay talleres disponibles en este momento.
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {talleres?.map((taller, i) => (
          <motion.div
            key={taller.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            onClick={() => setSelected(taller)}
            className="cursor-pointer"
          >
            <TallerCard
              title={taller.name}
              description={taller.description}
              image={taller.image}
              date={taller.date}
            />
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selected && (
          <TallerDetalleModal taller={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </div>
  )
}
