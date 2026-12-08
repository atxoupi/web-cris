import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import ecsPic from '../../assets/ecs_page_pic1.jpg'

const AREAS = [
  {
    id: 1,
    titulo: 'Planificación',
    items: ['Organiza tu tiempo y tus actividades', 'Mejora tu concentración y productividad'],
  },
  {
    id: 2,
    titulo: 'Contenidos',
    items: ['Estrategias activas de estudio', 'Aprendizaje significativo', 'Repasa poco y recuerda mejor'],
  },
  {
    id: 3,
    titulo: 'Motivación',
    items: [
      'Siéntete orgulloso de tu trabajo sin depender de otras personas',
      'La gestión emocional está presente durante todo el proceso',
    ],
  },
]

export default function ECS() {
  const [open, setOpen] = useState(null)
  const toggle = (id) => setOpen(o => o === id ? null : id)

  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-surface rounded-2xl shadow-sm border border-border overflow-hidden flex flex-col md:flex-row gap-0"
      >
        {/* Texto */}
        <div className="flex-1 p-8 md:p-10">
          <h1 className="text-2xl font-bold text-gold mb-6">Estudiar con Sentido</h1>
          <p className="text-muted leading-relaxed mb-4">
            Acompaño a estudiantes de todas las edades, ofreciendo recursos prácticos y
            personalizados con el objetivo de optimizar el proceso de estudio, mejorar la
            motivación, conseguir mayor autonomía y productividad y alcanzar mejores resultados.
          </p>
          <p className="text-muted leading-relaxed mb-6">
            Estudiar con Sentido es un programa personalizado, con una estructura que se adapta a
            cada estudiante y sus circunstancias, por eso trabajamos en sesiones individuales de
            una hora a la semana.
          </p>
          <p className="text-text font-medium mb-3">¿Cuáles son las claves del programa?</p>
          <ul className="list-none space-y-2 mb-6">
            {[
              'Completamente personalizado para el estudiante.',
              'Se centra en las fortalezas de cada persona.',
              'Es integral: recorre todas las áreas del estudio.',
              'La motivación es el motor del cambio.',
              'Descubre lo capaz que es cada estudiante.',
              'El estudiante es el protagonista y responsable de su estudio de forma autónoma.',
            ].map(item => (
              <li key={item} className="flex items-start gap-2 text-muted text-sm">
                <span className="text-gold mt-0.5 shrink-0">✦</span>
                {item}
              </li>
            ))}
          </ul>

          <p className="text-text font-medium mb-4">Seguimos 3 áreas de trabajo:</p>

          <div className="space-y-3 mb-8">
            {AREAS.map(area => (
              <div key={area.id} className="border border-border rounded-xl overflow-hidden">
                <button
                  onClick={() => toggle(area.id)}
                  className="w-full flex items-center justify-between px-5 py-3 bg-gold/10 hover:bg-gold/20 transition text-left"
                >
                  <span className="font-semibold text-text text-sm">{area.titulo}</span>
                  <span className="text-gold font-bold text-lg">{open === area.id ? '−' : '+'}</span>
                </button>
                {open === area.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.2 }}
                    className="px-5 py-4 bg-surface"
                  >
                    <ul className="list-disc pl-4 space-y-1.5 text-muted text-sm">
                      {area.items.map(item => <li key={item}>{item}</li>)}
                    </ul>
                  </motion.div>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 mb-6">
            <Link
              to="/ecs/estudiantes"
              className="flex-1 min-w-[120px] text-center border border-gold text-gold hover:bg-gold hover:text-white font-medium px-5 py-2.5 rounded-full text-sm transition-colors duration-200"
            >
              Estudiantes
            </Link>
            <Link
              to="/ecs/opositores"
              className="flex-1 min-w-[120px] text-center border border-gold text-gold hover:bg-gold hover:text-white font-medium px-5 py-2.5 rounded-full text-sm transition-colors duration-200"
            >
              Opositores
            </Link>
            <Link
              to="/ecs/familias"
              className="flex-1 min-w-[120px] text-center border border-gold text-gold hover:bg-gold hover:text-white font-medium px-5 py-2.5 rounded-full text-sm transition-colors duration-200"
            >
              Familias
            </Link>
          </div>
          <a
            href="https://www.estudiarconsentido.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 bg-gold hover:bg-gold-hover text-white font-semibold px-6 py-3 rounded-full transition-colors duration-200"
          >
            Saber más…
          </a>
        </div>

        {/* Imagen */}
        <div className="md:w-96 lg:w-[30rem] shrink-0">
          <img
            src={ecsPic}
            alt="Estudiar con Sentido"
            className="w-full h-72 md:h-full object-cover object-center"
          />
        </div>
      </motion.div>
    </div>
  )
}
