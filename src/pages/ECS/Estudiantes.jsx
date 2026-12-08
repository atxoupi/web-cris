import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaChevronLeft } from 'react-icons/fa6'

const SIGNOS = [
  'Dedico mucho tiempo al estudio y no tengo tiempo de ocio.',
  'Me cuesta recordar lo que he estudiado.',
  'Me preocupo o me estreso por mis estudios.',
  'Alguien tiene que estar pendiente de lo que tengo que estudiar.',
  'No empiezo a estudiar por mi cuenta.',
  'Tengo malos resultados.',
]

const PARA_QUIEN = [
  'Estudiantes de Primaria, ESO, Bachillerato y Universidad.',
  'Todas las edades.',
  'Válido para todas las asignaturas.',
  'Un método para todos los tipos de información.',
  'Especializado en la motivación de adolescentes.',
]

const PASOS = [
  {
    num: '1',
    titulo: 'Nos reunimos',
    texto: 'Comprobamos lo que ya haces bien y evaluamos tus dificultades. Presencial y/o online.',
  },
  {
    num: '2',
    titulo: 'Diseñamos tu plan',
    texto: 'Para centrarnos en lo que necesitas y avanzar con seguridad.',
  },
  {
    num: '3',
    titulo: 'Lo ponemos en práctica',
    texto: 'Estudiamos contigo para que sepas bien lo que tienes que hacer y practicamos todo lo que necesites.',
  },
  {
    num: '4',
    titulo: '¡Éxito!',
    texto: 'Consigues un buen hábito de estudio, ser consciente de lo que aprendes y cómo, sin depender de nadie y en la franja de notas que quieres.',
  },
]

const BLOQUES = [
  {
    titulo: 'Planificación',
    texto: 'Organización del tiempo, horario de estudio, condiciones del entorno, concentración y productividad.',
  },
  {
    titulo: 'Contenidos',
    texto: 'Técnicas activas de estudio, aprendizaje significativo, estrategias según la asignatura y preparación de exámenes.',
  },
  {
    titulo: 'Motivación y gestión emocional',
    texto: 'Autonomía en el proceso, gestión del estrés y herramientas para mantener la motivación como motor del cambio.',
  },
]

const TESTIMONIOS = [
  {
    texto: 'Pues el programa me ha ayudado mucho, se nota que está todo muy pensado y muy elaborado. Ahora me cuesta menos ponerme a estudiar, he dejado de chapar y repetir cosas sin sentido y ahora sé bien qué tengo que hacer. Ahora recuerdo mucho mejor y hasta estoy atendiendo más en clase.',
    nombre: 'Alumna de 4º ESO',
  },
  {
    texto: 'En cada sesión se aprende algo nuevo, me ha gustado mucho, me da mucha confianza y seguridad. Ayuda mucho. Ahora ya no es tan aburrido estudiar y me acuerdo mejor de las cosas y no me agobio tanto. Los cambios en la rutina también me han ayudado a organizarme mejor y aprovechar más el tiempo.',
    nombre: 'Alumno de 1º Bachillerato',
  },
]

const fadeUp = { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5 } }

export default function Estudiantes() {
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
          <p className="text-gold text-sm font-semibold uppercase tracking-widest mb-4">Estudiantes</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-text mb-5 leading-tight">
            Solucionamos los problemas de estudio de forma eficaz en 2 meses o menos.
          </h1>
          <p className="text-muted text-lg leading-relaxed">
            Porque no hay malos estudiantes, solo personas que no saben estudiar bien.
          </p>
        </motion.div>
      </section>

      <div className="max-w-4xl mx-auto px-6">

        <div className="mt-8">
          <Link to="/ecs" className="inline-flex items-center gap-2 text-sm text-muted hover:text-gold transition-colors">
            <FaChevronLeft size={12} /> Volver a Programas Educativos
          </Link>
        </div>

        {/* ¿Te reconoces? */}
        <motion.section {...fadeUp} className="mt-16">
          <h2 className="text-2xl font-bold text-gold mb-8 text-center">¿Te reconoces en alguna de estas situaciones?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SIGNOS.map((signo, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="flex items-start gap-3 bg-surface border border-border rounded-xl p-4"
              >
                <span className="text-gold mt-0.5 shrink-0">✦</span>
                <p className="text-muted text-sm leading-relaxed">{signo}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* ¿Para quién? */}
        <motion.section {...fadeUp} className="mt-16">
          <h2 className="text-2xl font-bold text-gold mb-6 text-center">¿Para quién es?</h2>
          <div className="bg-surface border border-border rounded-2xl p-8">
            <ul className="space-y-3">
              {PARA_QUIEN.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-muted text-sm">
                  <span className="text-gold mt-0.5 shrink-0">✦</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </motion.section>

        {/* Cómo funciona */}
        <motion.section {...fadeUp} className="mt-16">
          <h2 className="text-2xl font-bold text-gold mb-10 text-center">Cómo funciona</h2>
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

        {/* Bloques de trabajo */}
        <motion.section {...fadeUp} className="mt-16">
          <h2 className="text-2xl font-bold text-gold mb-8 text-center">3 áreas de trabajo</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {BLOQUES.map((bloque, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
                className="bg-surface border border-border rounded-2xl p-6 text-center"
              >
                <h3 className="font-bold text-gold mb-3">{bloque.titulo}</h3>
                <p className="text-muted text-sm leading-relaxed">{bloque.texto}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Testimonios */}
        <motion.section {...fadeUp} className="mt-16">
          <h2 className="text-2xl font-bold text-gold mb-8 text-center">Lo que dicen los estudiantes</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {TESTIMONIOS.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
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
          <p className="text-muted leading-relaxed mb-6 max-w-2xl mx-auto">
            Empieza a centrar tu estudio, aprende a concentrarte bien, a aprovechar tu tiempo,
            a no depender de otras personas, y sobre todo a estar orgulloso/a de tu trabajo.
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
