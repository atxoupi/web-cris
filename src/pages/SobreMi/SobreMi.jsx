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

const EXPERIENCIA = [
  {
    rol: 'Coach educativa',
    periodo: '2022 – actualidad',
    texto:
      'Acompaño a estudiantes dentro del programa Estudiar con Sentido para que encuentren su propia forma de estudiar, ganen organización y recuperen la motivación y la confianza. También asesoro a familias que quieren vivir la crianza desde el respeto, mejorando la comunicación y la convivencia en casa.',
  },
  {
    rol: 'Facilitadora de talleres',
    periodo: '2022 – actualidad',
    texto:
      'Diseño e imparto talleres vivenciales en los que el juego, la risa y el movimiento expresivo se convierten en herramientas de aprendizaje. Trabajo temas como la motivación, la comunicación y la gestión de conflictos, porque estoy convencida de que aprendemos mejor cuando disfrutamos del proceso.',
  },
  {
    rol: 'Supervisora de equipo · Bosch Service Solutions',
    periodo: '2006 – 2022',
    texto:
      'Durante esta etapa coordiné y acompañé el desarrollo profesional de mi equipo: motivación, resolución de conflictos, análisis de resultados, definición de objetivos y mejora continua. Fue aquí donde descubrí lo que más me apasiona: ayudar a las personas a crecer.',
  },
]

const FORMACION = [
  { año: '2024', titulo: 'Terapia Corporal Expresiva y Meditación', entidad: 'Escuela de la Risa Ludocorporal' },
  { año: '2022', titulo: 'Educadora de familias en Disciplina Positiva', entidad: 'Positive Discipline Association' },
  { año: '2022', titulo: 'Facilitadora de Juego Corporal Expresivo – Coach Lúdico', entidad: 'Escuela Ludocorporal' },
  { año: '2020', titulo: 'Experto Universitario en Dirección de Recursos Humanos', entidad: 'UNED' },
  { año: '2018', titulo: 'Certificación Internacional en Coaching de Equipos', entidad: 'International Coaching Community' },
  { año: '2015', titulo: 'Certificación Internacional en Coaching y Executive Coach', entidad: 'Escuela Europea de Líderes' },
  { año: '2005', titulo: 'Ingeniería Técnica en Informática de Sistemas', entidad: 'UNED' },
]

const COMPLEMENTARIA = [
  'Intervención con niños y adolescentes con TDAH',
  'Mindfulness infantil y consciencia emocional',
  'Formación de formadores en e-learning',
  'Liderazgo y gestión de equipos',
  'Gestión de conflictos',
  'Habilidades de comunicación',
]

export default function SobreMi() {
  return (
    <div className="pb-20">
      {/* Hero */}
      <section className="relative h-96 sm:h-[480px] overflow-hidden">
        <img src={aboutPic} alt="Cristina Núñez Touceda" className="w-full h-full object-cover object-[center_20%]" />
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
          Mi trayectoria combina 16 años liderando equipos en la empresa con una formación
          especializada en coaching, educación y desarrollo emocional. De esa mezcla nace
          mi manera de acompañar: con método y estructura, pero también con escucha,
          cercanía y un toque lúdico.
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

      {/* Experiencia */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mx-auto px-6 mt-20"
      >
        <h2 className="text-2xl font-bold text-gold mb-10 text-center">Experiencia</h2>
        <div className="flex flex-col gap-8">
          {EXPERIENCIA.map((item, i) => (
            <motion.div
              key={item.rol}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="flex gap-6"
            >
              <div className="flex flex-col items-center">
                <div className="w-3 h-3 rounded-full bg-gold mt-1.5 shrink-0" />
                {i < EXPERIENCIA.length - 1 && <div className="w-px flex-1 bg-border mt-2" />}
              </div>
              <div className="pb-8">
                <p className="text-xs font-semibold text-gold uppercase tracking-wide mb-1">{item.periodo}</p>
                <h3 className="font-bold text-text mb-2">{item.rol}</h3>
                <p className="text-muted text-sm leading-relaxed">{item.texto}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Formación */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mx-auto px-6 mt-16"
      >
        <h2 className="text-2xl font-bold text-gold mb-8 text-center">Formación</h2>
        <div className="flex flex-col divide-y divide-border">
          {FORMACION.map((item, i) => (
            <motion.div
              key={item.titulo}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.4 }}
              className="flex gap-6 py-5"
            >
              <span className="text-sm font-bold text-gold w-12 shrink-0">{item.año}</span>
              <div>
                <p className="font-medium text-text text-sm">{item.titulo}</p>
                <p className="text-muted text-xs mt-0.5">{item.entidad}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.section>

      {/* Formación complementaria */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl mx-auto px-6 mt-12"
      >
        <h3 className="text-base font-semibold text-text mb-5 text-center">Formación complementaria</h3>
        <div className="flex flex-wrap gap-2 justify-center">
          {COMPLEMENTARIA.map(item => (
            <span
              key={item}
              className="border border-gold/30 bg-gold/5 text-text text-sm px-4 py-2 rounded-full"
            >
              {item}
            </span>
          ))}
        </div>
      </motion.section>
    </div>
  )
}
