import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaChevronLeft } from 'react-icons/fa6'

const PROBLEMAS = [
  'Estudias muchas horas pero recuerdas poco.',
  'Te cuesta empezar; procrastinas antes de ponerte.',
  'Pierdes la concentración con facilidad.',
  'La presión del examen te genera bloqueos mentales.',
  'Repasas constantemente porque olvidas rápido.',
  'No consigues seguir el ritmo de la academia.',
  'No logras compaginar el estudio con el trabajo y la vida personal.',
]

const PILARES = [
  {
    titulo: 'Planificación',
    texto: 'Gestión del tiempo, organización realista para tu oposición, concentración y atención sostenida, productividad en el estudio.',
  },
  {
    titulo: 'Contenidos',
    texto: 'Estrategias activas que generan retención a largo plazo, reducen los repasos y aumentan la confianza: sabes la materia y sabes que la sabes.',
  },
  {
    titulo: 'Motivación y gestión emocional',
    texto: 'Bloqueos, frustración, miedo al examen, fatiga mental. La motivación no se exige, se entrena y se gestiona.',
  },
]

const PASOS = [
  {
    num: '1',
    titulo: 'Evaluamos tu situación',
    texto: 'Identificamos tus fortalezas y lo que te está consumiendo energía.',
  },
  {
    num: '2',
    titulo: 'Diseñamos tu plan',
    texto: 'Aplicamos solo las técnicas que necesitas, adaptadas a tu oposición.',
  },
  {
    num: '3',
    titulo: 'Lo ponemos en práctica juntos',
    texto: 'Estudiamos contigo hasta que puedas hacerlo de forma autónoma.',
  },
  {
    num: '4',
    titulo: 'Resultados sólidos',
    texto: 'Mayor confianza, control y mejores resultados en tu preparación.',
  },
]

const TESTIMONIOS = [
  {
    texto: 'Lo he aprovechado mucho. Solo 4 sesiones pero es el mejor dinero que he gastado. El año pasado me quedé a 3 puestos de plaza; ahora tengo la certeza de que la voy a sacar. Domino totalmente la materia y la defiendo con seguridad. Una mejora brutal.',
    nombre: 'Opositora a docente, Galicia',
  },
  {
    texto: 'El programa es eficaz, eficiente, rápido y personalizado. Ana entiende cada situación muy bien, es directa y se comunica perfectamente. Antes no estudiaba, daba vueltas y no podía empezar. Ahora me encanta estudiar porque veo resultados cada día.',
    nombre: 'Auxiliar administrativa, Xunta de Galicia',
  },
  {
    texto: 'Ahora llevo muy bien el ritmo de la academia. Me costaba empezar y organizar las entregas mientras mantenía el temario actual. Ha mejorado mucho el uso del tiempo; los bloqueos mentales desaparecieron y todo ordenado. Para sorpresa mía, la pereza desapareció. Lo recomendaría a todo el mundo.',
    nombre: 'Maestra de Educación Especial, Galicia',
  },
]

const fadeUp = { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5 } }

export default function Opositores() {
  return (
    <div className="pb-20">
      {/* Hero */}
      <section className="bg-gradient-to-br from-gold/10 to-surface border-b border-border py-20 px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <p className="text-gold text-sm font-semibold uppercase tracking-widest mb-4">Opositores</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-text mb-5 leading-tight">
            Aprende a opositar con método, foco y seguridad.
          </h1>
          <p className="text-muted text-lg leading-relaxed">
            Sin estudiar más horas. Sin depender de la motivación del día.
          </p>
        </motion.div>
      </section>

      <div className="max-w-4xl mx-auto px-6">

        <div className="mt-8">
          <Link to="/ecs" className="inline-flex items-center gap-2 text-sm text-muted hover:text-gold transition-colors">
            <FaChevronLeft size={12} /> Volver a Programas Educativos
          </Link>
        </div>

        {/* Intro */}
        <motion.section {...fadeUp} className="mt-16 text-center max-w-2xl mx-auto">
          <p className="text-muted text-lg leading-relaxed">
            Si estudias mucho pero avanzas poco, te quedas en blanco en los exámenes o sientes que
            pierdes el tiempo, el problema no eres tú: es que nadie te enseñó a estudiar para oposiciones.
          </p>
          <p className="text-muted mt-4 leading-relaxed">
            En Estudiar con Sentido te ayudamos a construir un sistema de estudio eficaz, sostenible
            y adaptado a ti desde el primer día.
          </p>
        </motion.section>

        {/* ¿Te pasa esto? */}
        <motion.section {...fadeUp} className="mt-16">
          <h2 className="text-2xl font-bold text-gold mb-8 text-center">¿Te pasa esto?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {PROBLEMAS.map((p, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="flex items-start gap-3 bg-surface border border-border rounded-xl p-4"
              >
                <span className="text-gold mt-0.5 shrink-0">✦</span>
                <p className="text-muted text-sm leading-relaxed">{p}</p>
              </motion.div>
            ))}
          </div>
          <p className="text-center text-muted mt-6 italic text-sm">
            "No es falta de capacidad. Es falta de método adaptado a las oposiciones."
          </p>
        </motion.section>

        {/* El método */}
        <motion.section {...fadeUp} className="mt-16">
          <h2 className="text-2xl font-bold text-gold mb-4 text-center">El método ECS para opositores</h2>
          <p className="text-muted text-center mb-10 max-w-2xl mx-auto leading-relaxed">
            No es un curso de técnicas de estudio. No es más teoría que tendrás que aplicar solo.
            Es un programa personalizado de entrenamiento en hábitos de estudio para oposiciones,
            con acompañamiento real en cada paso.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PILARES.map((pilar, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="bg-surface border border-border rounded-2xl p-6 text-center"
              >
                <h3 className="font-bold text-gold mb-3">{pilar.titulo}</h3>
                <p className="text-muted text-sm leading-relaxed">{pilar.texto}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Proceso */}
        <motion.section {...fadeUp} className="mt-16">
          <h2 className="text-2xl font-bold text-gold mb-10 text-center">El proceso</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {PASOS.map((paso, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="bg-surface border border-border rounded-2xl p-6 flex gap-4"
              >
                <span className="text-3xl font-bold text-gold/30 leading-none shrink-0">{paso.num}</span>
                <div>
                  <h3 className="font-bold text-text mb-1">{paso.titulo}</h3>
                  <p className="text-muted text-sm leading-relaxed">{paso.texto}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Resultados */}
        <motion.section {...fadeUp} className="mt-16">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            {[
              { valor: '+3 años', label: 'acompañando opositores' },
              { valor: '100%', label: 'mejoró su estudio' },
              { valor: 'Personalizado', label: 'para tu oposición' },
            ].map((stat, i) => (
              <div key={i} className="bg-gold/5 border border-gold/20 rounded-2xl p-6">
                <p className="text-2xl font-bold text-gold mb-1">{stat.valor}</p>
                <p className="text-muted text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Testimonios */}
        <motion.section {...fadeUp} className="mt-16">
          <h2 className="text-2xl font-bold text-gold mb-8 text-center">Lo que dicen los opositores</h2>
          <div className="flex flex-col gap-6">
            {TESTIMONIOS.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="bg-surface border border-border rounded-2xl p-6"
              >
                <span className="text-3xl text-gold/30 leading-none select-none">"</span>
                <p className="text-muted text-sm leading-relaxed mt-1 mb-4 italic">{t.texto}</p>
                <p className="text-sm font-semibold text-text">— {t.nombre}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* CTA */}
        <motion.section {...fadeUp} className="mt-16 text-center bg-gold/5 border border-gold/20 rounded-2xl p-10">
          <h3 className="text-xl font-bold text-text mb-3">¿Listo para cambiar tu forma de prepararte?</h3>
          <p className="text-muted leading-relaxed mb-6 max-w-xl mx-auto">
            Este programa es un complemento a las academias, no las sustituye.
            Empieza con una sesión diagnóstico y comprueba la diferencia.
          </p>
          <Link
            to="/contacto"
            className="inline-flex items-center gap-2 bg-gold hover:bg-gold-hover text-white font-semibold px-8 py-3 rounded-full transition-colors duration-200"
          >
            Solicitar información
          </Link>
        </motion.section>

      </div>
    </div>
  )
}
