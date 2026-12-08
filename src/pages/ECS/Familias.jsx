import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaChevronLeft } from 'react-icons/fa6'

const OBJETIVOS = [
  'Confíe en su capacidad.',
  'Obtenga buenos resultados sin vivir el estudio como una carga.',
  'Aprenda a organizarse y tomar decisiones.',
  'Deje de estudiar por miedo y empiece a estudiar con sentido.',
  'Se sienta tranquilo y seguro en los exámenes.',
  'Construya hábitos que le sirvan hoy y en el futuro.',
]

const ENFOQUES_COMUNES = [
  'Recordar fechas, exámenes y tareas.',
  'Estar pendientes constantemente.',
  'Estudiar con ellos o hacer esquemas "para ayudar".',
  'Quitarles otras responsabilidades.',
  'Vivir sus errores como propios.',
  'Decidir por ellos cuándo y cuánto estudiar.',
]

const CONSECUENCIAS = [
  'El estudiante deja de confiar en sí mismo.',
  'Se vuelve dependiente del adulto.',
  'Aparece la desmotivación.',
  'Aumentan las discusiones.',
  'El ambiente en casa se resiente.',
  'Y las notas no reflejan su verdadero potencial.',
]

const PREGUNTAS = [
  '¿Le ayudo o le dejo solo?',
  '¿Cómo consigo que sea más autónomo?',
  '¿Cuánto tiempo debería estudiar?',
  '¿Qué hago si se bloquea o no quiere ponerse?',
  '¿Cómo le ayudo si yo no soy profesor/a?',
]

const TESTIMONIOS = [
  {
    texto: 'Vine buscando ayuda con el estudio y conseguí algo mucho más grande: recuperé la conexión con mi hijo.',
    nombre: 'Rosario, madre de alumno de 4º ESO',
  },
  {
    texto: 'Con pequeños cambios entendí cómo acompañarla. Ahora disfruta del colegio y se siente capaz.',
    nombre: 'Lucía, madre de alumna de 3º de Primaria',
  },
]

const fadeUp = { initial: { opacity: 0, y: 20 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5 } }

export default function Familias() {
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
          <p className="text-gold text-sm font-semibold uppercase tracking-widest mb-4">Familias</p>
          <h1 className="text-3xl sm:text-4xl font-bold text-text mb-5 leading-tight">
            Ayudarles hoy para que confíen en sí mismos mañana.
          </h1>
          <div className="flex flex-col gap-2 mt-6">
            {['"Mi hijo estudia, pero no avanza."', '"Paso el día encima y aun así no funciona."', '"Ya no sé cómo ayudarle sin discutir."'].map((frase, i) => (
              <p key={i} className="text-muted italic text-lg">{frase}</p>
            ))}
          </div>
        </motion.div>
      </section>

      <div className="max-w-4xl mx-auto px-6">

        <div className="mt-8">
          <Link to="/ecs" className="inline-flex items-center gap-2 text-sm text-muted hover:text-gold transition-colors">
            <FaChevronLeft size={12} /> Volver a Programas Educativos
          </Link>
        </div>

        {/* Mensaje central */}
        <motion.section {...fadeUp} className="mt-16 text-center max-w-2xl mx-auto">
          <p className="text-muted text-lg leading-relaxed">
            Si estas frases te suenan, no estás sola/solo. Muchas familias convierten sin querer
            el estudio en una fuente de tensión a base de más control, más presión y más agotamiento emocional.
          </p>
          <p className="text-text font-medium mt-6 text-lg">
            El problema casi nunca es el estudiante. Es cómo se le está acompañando.
          </p>
        </motion.section>

        {/* Qué queremos para tu hijo/a */}
        <motion.section {...fadeUp} className="mt-16">
          <h2 className="text-2xl font-bold text-gold mb-8 text-center">¿Qué queremos para tu hijo/a?</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {OBJETIVOS.map((obj, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.4 }}
                className="flex items-start gap-3 bg-surface border border-border rounded-xl p-4"
              >
                <span className="text-gold mt-0.5 shrink-0">✦</span>
                <p className="text-muted text-sm leading-relaxed">{obj}</p>
              </motion.div>
            ))}
          </div>
          <p className="text-muted text-center mt-6 text-sm">
            El foco va más allá de las notas: incluye autoestima, autonomía y bienestar.
          </p>
        </motion.section>

        {/* Enfoques bienintencionados */}
        <motion.section {...fadeUp} className="mt-16">
          <h2 className="text-2xl font-bold text-gold mb-4 text-center">Lo que las familias suelen hacer (con buena intención)</h2>
          <p className="text-muted text-center mb-8 max-w-2xl mx-auto leading-relaxed">
            Estos enfoques nacen del amor, pero sin querer envían el mensaje: <span className="font-medium text-text">"sin mí no puedes".</span>
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {ENFOQUES_COMUNES.map((enfoque, i) => (
              <div key={i} className="flex items-start gap-3 bg-surface border border-border rounded-xl p-4">
                <span className="text-muted/40 mt-0.5 shrink-0">·</span>
                <p className="text-muted text-sm leading-relaxed">{enfoque}</p>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Consecuencias */}
        <motion.section {...fadeUp} className="mt-12">
          <div className="bg-gold/5 border border-gold/20 rounded-2xl p-8">
            <h3 className="font-bold text-text mb-5 text-center">¿Qué ocurre entonces?</h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {CONSECUENCIAS.map((c, i) => (
                <li key={i} className="flex items-start gap-3 text-muted text-sm">
                  <span className="text-gold/60 mt-0.5 shrink-0">✦</span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </motion.section>

        {/* Preguntas frecuentes */}
        <motion.section {...fadeUp} className="mt-16">
          <h2 className="text-2xl font-bold text-gold mb-8 text-center">Preguntas que escuchamos a diario</h2>
          <div className="flex flex-col gap-3">
            {PREGUNTAS.map((pregunta, i) => (
              <div key={i} className="bg-surface border border-border rounded-xl px-5 py-4 flex items-center gap-3">
                <span className="text-gold shrink-0">?</span>
                <p className="text-muted text-sm">{pregunta}</p>
              </div>
            ))}
          </div>
          <p className="text-muted text-center mt-6 text-sm">
            No hay respuestas universales. El acompañamiento es siempre personalizado.
          </p>
        </motion.section>

        {/* Servicio */}
        <motion.section {...fadeUp} className="mt-16">
          <div className="bg-surface border border-border rounded-2xl p-8 text-center">
            <h2 className="text-xl font-bold text-gold mb-3">Acompañar con respeto y sin culpa</h2>
            <p className="text-muted leading-relaxed max-w-2xl mx-auto">
              Para todas las edades. Si tienes un adolescente y sientes que el estudio está dañando
              vuestra relación, trabajamos contigo —no solo con el estudiante— para que aprendas a
              soltar el control sin desaparecer. El estudiante se hace responsable de su estudio,
              y la familia recupera la calma.
            </p>
          </div>
        </motion.section>

        {/* Testimonios */}
        <motion.section {...fadeUp} className="mt-16">
          <h2 className="text-2xl font-bold text-gold mb-8 text-center">Lo que dicen las familias</h2>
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
          <h3 className="text-xl font-bold text-text mb-3">¿Hablamos?</h3>
          <p className="text-muted leading-relaxed mb-6 max-w-xl mx-auto">
            Da el primer paso para que tu hijo/a estudie con autonomía y vosotros recuperéis la tranquilidad en casa.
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
