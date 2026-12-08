import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaEnvelope, FaPhone, FaInstagram, FaFacebook, FaLinkedin, FaLocationDot } from 'react-icons/fa6'
import { apiFetch } from '../../services/api'

export default function Contacto() {
  const [form, setForm] = useState({ nombre: '', email: '', mensaje: '' })
  const [estado, setEstado] = useState(null) // null | 'enviando' | 'ok' | 'error'
  const [errorMsg, setErrorMsg] = useState('')

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setEstado('enviando')
    setErrorMsg('')
    try {
      await apiFetch('/api/contact/', { method: 'POST', body: JSON.stringify(form) })
      setEstado('ok')
      setForm({ nombre: '', email: '', mensaje: '' })
    } catch {
      setErrorMsg('No se pudo enviar el mensaje. Inténtalo de nuevo.')
      setEstado('error')
    }
  }

  const inputClass = 'w-full border border-border rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition'

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-bold text-gold mb-10 text-center"
      >
        Contacto
      </motion.h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-6"
        >
          <p className="text-muted leading-relaxed">
            Gracias por tu interés en ponerte en contacto conmigo. Estaré encantada de
            escucharte, resolver tus dudas o acompañarte en tu proceso.
          </p>

          <div className="space-y-3 text-sm text-muted">
            <a href="mailto:info@crisnuneztouceda.com"
               className="flex items-center gap-3 hover:text-gold transition-colors">
              <FaEnvelope className="text-gold shrink-0" /> info@crisnuneztouceda.com
            </a>
            <a href="tel:+34623123049"
               className="flex items-center gap-3 hover:text-gold transition-colors">
              <FaPhone className="text-gold shrink-0" /> +34 623 123 049
            </a>
            <a href="https://www.linkedin.com/in/crisnuneztouceda/" target="_blank" rel="noreferrer"
               className="flex items-center gap-3 hover:text-gold transition-colors">
              <FaLinkedin className="text-gold shrink-0" /> LinkedIn
            </a>
            <a href="https://www.instagram.com/crisnuneztouceda/" target="_blank" rel="noreferrer"
               className="flex items-center gap-3 hover:text-gold transition-colors">
              <FaInstagram className="text-gold shrink-0" /> Instagram
            </a>
            <a href="https://www.facebook.com/cristina.nuneztouceda" target="_blank" rel="noreferrer"
               className="flex items-center gap-3 hover:text-gold transition-colors">
              <FaFacebook className="text-gold shrink-0" /> Facebook
            </a>
          </div>

          <div className="text-sm text-muted space-y-2">
            <p className="font-semibold text-text flex items-center gap-2">
              <FaLocationDot className="text-gold" /> Dónde encontrarme
            </p>
            <p>Cangas: Rúa Andalucía, 10, Espazo Trebella</p>
            <p>Caldas de Reis: Rúa José Salgado 41, 1F</p>
            <p>Vigo: López de Neira 3, 3ª planta – Oficina 301</p>
          </div>
        </motion.div>

        {/* Formulario */}
        <motion.form
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          onSubmit={handleSubmit}
          className="bg-surface rounded-2xl border border-border p-6 flex flex-col gap-5"
        >
          <div>
            <label htmlFor="contact-nombre" className="block text-sm font-medium text-text mb-1.5">Nombre</label>
            <input id="contact-nombre" type="text" value={form.nombre} onChange={set('nombre')}
                   placeholder="Tu nombre" required className={inputClass} />
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-sm font-medium text-text mb-1.5">Correo electrónico</label>
            <input id="contact-email" type="email" value={form.email} onChange={set('email')}
                   placeholder="tu@correo.com" required className={inputClass} />
          </div>
          <div>
            <label htmlFor="contact-mensaje" className="block text-sm font-medium text-text mb-1.5">Mensaje</label>
            <textarea id="contact-mensaje" rows={5} value={form.mensaje} onChange={set('mensaje')}
                      placeholder="Tu mensaje" required
                      className={`${inputClass} resize-none`} />
          </div>

          {estado === 'ok' && (
            <p className="text-green-600 text-sm font-medium text-center">
              ✓ Mensaje enviado correctamente. ¡Gracias!
            </p>
          )}
          {estado === 'error' && (
            <p className="text-red-500 text-sm text-center">{errorMsg}</p>
          )}

          <button
            type="submit"
            disabled={estado === 'enviando'}
            className="bg-gold hover:bg-gold-hover disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors duration-200"
          >
            {estado === 'enviando' ? 'Enviando…' : 'Enviar mensaje'}
          </button>
        </motion.form>
      </div>
    </div>
  )
}
