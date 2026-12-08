import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6'

export default function TestimonioSlider({ testimonios }) {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const goTo = useCallback((next) => {
    setDirection(next > index ? 1 : -1)
    setIndex(next)
  }, [index])

  const prev = useCallback(() => {
    goTo(index === 0 ? testimonios.length - 1 : index - 1)
  }, [index, testimonios.length, goTo])

  const next = useCallback(() => {
    goTo(index === testimonios.length - 1 ? 0 : index + 1)
  }, [index, testimonios.length, goTo])

  useEffect(() => {
    if (testimonios.length <= 1) return
    const id = setInterval(next, 5000)
    return () => clearInterval(id)
  }, [next, testimonios.length])

  if (!testimonios.length) return null

  const t = testimonios[index]

  return (
    <div className="relative max-w-2xl mx-auto px-10">
      <AnimatePresence mode="wait" custom={direction}>
        <motion.div
          key={t.id}
          custom={direction}
          variants={{
            enter: (d) => ({ opacity: 0, x: d * 30 }),
            center: { opacity: 1, x: 0 },
            exit: (d) => ({ opacity: 0, x: d * -30 }),
          }}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.35 }}
          className="text-center"
        >
          <span className="text-4xl text-gold/40 leading-none select-none">"</span>
          <p className="text-muted text-base leading-relaxed mt-1 mb-5 italic">
            {t.texto}
          </p>
          <p className="text-sm font-semibold text-text">— {t.nombre}</p>
        </motion.div>
      </AnimatePresence>

      {testimonios.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-0 top-1/2 -translate-y-1/2 text-muted/40 hover:text-muted transition-colors p-1"
            aria-label="Anterior testimonio"
          >
            <FaChevronLeft size={14} />
          </button>
          <button
            onClick={next}
            className="absolute right-0 top-1/2 -translate-y-1/2 text-muted/40 hover:text-muted transition-colors p-1"
            aria-label="Siguiente testimonio"
          >
            <FaChevronRight size={14} />
          </button>
        </>
      )}
    </div>
  )
}
