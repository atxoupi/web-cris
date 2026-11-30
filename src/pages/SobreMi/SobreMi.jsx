import { motion } from 'framer-motion'
import aboutPic from '../../assets/about_me_pic1.jpg'

const BLOQUES = [
  {
    icono: '📚',
    titulo: 'Acompañamiento educativo',
    texto:
      'Acompaño a niños, adolescentes y opositores en sus procesos de aprendizaje desde una mirada integral y respetuosa. A través del programa Estudiar con Sentido, ayudo a transformar la experiencia de estudio en un proceso consciente, motivador y alineado con las necesidades reales de cada estudiante.',
  },
  {
    icono: '👨‍👩‍👧',
    titulo: 'Familias y cuidadores',
    texto:
      'También acompaño a familias y cuidadores que desean educar desde el respeto, fomentando la autonomía y la comunicación.',
  },
  {
    icono: '🌿',
    titulo: 'Cuerpo, movimiento y juego',
    texto:
      'Como facilitadora del Sistema Ludocorporal (Juego Corporal Expresivo y Meditación de la Risa) y Terapia Corporal Evolutiva, integro el cuerpo, el movimiento y el juego como herramientas fundamentales para el autoconocimiento, la regulación emocional y el bienestar.',
  },
]

export default function SobreMi() {
  return (
    <div className="pb-20">
      {/* Hero */}
      <section className="relative h-72 sm:h-96 overflow-hidden">
        <img src={aboutPic} alt="Cristina Núñez Touceda" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex flex-col items-center justify-end px-4 pb-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-white drop-shadow-lg"
          >
            Sobre mí
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-gold text-lg font-medium mt-1 drop-shadow"
          >
            Cristina Núñez Touceda
          </motion.p>
        </div>
      </section>

      {/* Intro */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto text-center px-6 py-12"
      >
        <p className="text-muted text-lg leading-relaxed">
          Acompaño personas en sus procesos de cambio y aprendizaje desde una mirada
          integral, respetuosa y centrada en cada individuo. Mi trabajo une el
          acompañamiento educativo, el trabajo con familias y la terapia corporal.
        </p>
      </motion.div>

      {/* Bloques de servicios */}
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {BLOQUES.map((bloque, i) => (
          <motion.div
            key={bloque.titulo}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="bg-surface rounded-2xl shadow-sm border border-border p-8 flex flex-col items-center text-center"
          >
            <span className="text-5xl mb-5">{bloque.icono}</span>
            <h2 className="text-base font-bold text-gold mb-3">{bloque.titulo}</h2>
            <p className="text-muted leading-relaxed text-sm">{bloque.texto}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
