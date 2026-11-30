import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Carousel({ images }) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (images.length <= 1) return
    const timer = setInterval(() => setCurrent(c => (c + 1) % images.length), 4500)
    return () => clearInterval(timer)
  }, [images.length])

  if (!images?.length) return null

  return (
    <div className="relative w-full aspect-[16/7] rounded-2xl overflow-hidden bg-border">
      <AnimatePresence mode="wait">
        <motion.img
          key={current}
          src={images[current]}
          alt=""
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>

      {images.length > 1 && (
        <>
          <button
            onClick={() => setCurrent(c => (c - 1 + images.length) % images.length)}
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full w-9 h-9 flex items-center justify-center transition"
            aria-label="Anterior"
          >
            ‹
          </button>
          <button
            onClick={() => setCurrent(c => (c + 1) % images.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full w-9 h-9 flex items-center justify-center transition"
            aria-label="Siguiente"
          >
            ›
          </button>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Ir a imagen ${i + 1}`}
                className={`rounded-full transition-all duration-300 ${
                  i === current
                    ? 'bg-gold w-5 h-2'
                    : 'bg-white/60 hover:bg-white/90 w-2 h-2'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
