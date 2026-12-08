import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FaChevronDown } from 'react-icons/fa6'
import Carousel from '../../components/Carousel/Carousel'
import TallerCard from '../../components/TallerCard/TallerCard'
import TallerDetalleModal from '../Talleres/TallerDetalleModal'
import TestimonioSlider from '../../components/TestimonioSlider/TestimonioSlider'
import { useGetTalleres } from '../../services/talleres'
import { useGetCarousel } from '../../services/carousel'
import { useGetTestimonios } from '../../services/testimonios'
import heroPic from '../../assets/main_page_pic1.jpg'
import p1 from '../../assets/Carousel/carousel_pic_1.jpg'
import p2 from '../../assets/Carousel/carousel_pic_2.jpg'
import p3 from '../../assets/Carousel/carousel_pic_3.jpg'
import p4 from '../../assets/Carousel/carousel_pic_4.jpg'

const STATIC_CAROUSEL = [p1, p2, p3, p4]

function toDate(str) {
  const [y, m, d] = str.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export default function Home() {
  const { data: talleres } = useGetTalleres()
  const { data: carouselData } = useGetCarousel()
  const { data: testimonios } = useGetTestimonios()
  const [selected, setSelected] = useState(null)

  const carouselImages =
    carouselData?.length > 0 ? carouselData.map(c => c.image) : STATIC_CAROUSEL

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const cercanos = talleres
    ? [...talleres]
        .filter(t => t.date && toDate(t.date) >= today)
        .sort((a, b) => toDate(a.date) - toDate(b.date))
        .slice(0, 3)
    : []

  return (
    <>
      {/* Hero */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <img
          src={heroPic}
          alt="Cristina Núñez Touceda"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 text-center px-6"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white drop-shadow-lg mb-4">
            Cristina Núñez Touceda
          </h1>
          <p className="text-gold text-lg sm:text-xl font-medium drop-shadow mb-8">
            Terapeuta corporal · Coach educativa
          </p>
          <Link
            to="/sobremi"
            className="inline-flex items-center gap-2 bg-gold hover:bg-gold-hover text-white font-semibold px-8 py-3 rounded-full transition-colors duration-200"
          >
            Conoce más sobre mí
          </Link>
        </motion.div>
        <motion.button
          onClick={() => {
            const el = document.getElementById('bienvenida')
            const offset = el.getBoundingClientRect().top + window.scrollY - 80
            window.scrollTo({ top: offset, behavior: 'smooth' })
          }}
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-gold/70 hover:text-gold transition-colors cursor-pointer"
          aria-label="Desplazarse hacia abajo"
        >
          <FaChevronDown size={28} />
        </motion.button>
      </section>

      <div className="max-w-5xl mx-auto px-6 py-20 flex flex-col gap-20">

        {/* Bienvenida */}
        <motion.section
          id="bienvenida"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="text-3xl font-bold text-gold mb-5">Bienvenida</h2>
          <p className="text-muted text-lg leading-relaxed">
            Soy Cris, terapeuta corporal y coach educativa. Acompaño a personas,
            estudiantes y familias en sus procesos de cambio hacia el bienestar,
            el aprendizaje y la autonomía.
          </p>
          <Link
            to="/sobremi"
            className="inline-block mt-7 border border-gold text-gold hover:bg-gold hover:text-white font-medium px-6 py-2 rounded-full transition-colors duration-200"
          >
            Conoce más sobre mí
          </Link>
        </motion.section>

        {/* Testimonios */}
        {testimonios?.filter(t => t.visible).length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <h2 className="text-2xl font-bold text-gold mb-8">Lo que dicen</h2>
            <TestimonioSlider testimonios={testimonios.filter(t => t.visible)} />
          </motion.section>
        )}

        {/* Carrusel */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Carousel images={carouselImages} />
        </motion.section>

        {/* Próximos talleres */}
        {cercanos.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-bold text-gold mb-8 text-center">
              Próximos talleres
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {cercanos.map(taller => (
                <div
                  key={taller.id}
                  onClick={() => setSelected(taller)}
                  className="cursor-pointer"
                >
                  <TallerCard
                    title={taller.name}
                    description={taller.description}
                    image={taller.image}
                    date={taller.date}
                  />
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link
                to="/talleres"
                className="inline-flex bg-gold hover:bg-gold-hover text-white font-semibold px-8 py-3 rounded-full transition-colors duration-200"
              >
                Ver todos los talleres
              </Link>
            </div>
          </motion.section>
        )}
      </div>

      <AnimatePresence>
        {selected && (
          <TallerDetalleModal taller={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </>
  )
}
