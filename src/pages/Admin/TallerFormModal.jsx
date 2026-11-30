import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaXmark, FaImage } from 'react-icons/fa6'
import { useCreateTaller, useUpdateTaller, useUploadTallerImage } from '../../services/talleres'

const EMPTY = { name: '', description: '', text: '', image: '', date: '' }

export default function TallerFormModal({ taller = null, isOpen, onClose }) {
  const [form, setForm] = useState(EMPTY)
  const [uploading, setUploading] = useState(false)
  const fileRef = useRef(null)
  const createTaller = useCreateTaller()
  const updateTaller = useUpdateTaller()
  const uploadImage = useUploadTallerImage()

  useEffect(() => {
    if (isOpen) {
      setForm(taller
        ? { name: taller.name, description: taller.description, text: taller.text ?? '', image: taller.image ?? '', date: taller.date ?? '' }
        : EMPTY
      )
    }
  }, [isOpen, taller])

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [onClose])

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }))

  const handleImageUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    setUploading(true)
    const fd = new FormData()
    fd.append('image', file)
    try {
      const { url } = await uploadImage.mutateAsync(fd)
      setForm(f => ({ ...f, image: url }))
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const payload = {
      name: form.name,
      description: form.description,
      text: form.text,
      image: form.image || null,
      date: form.date || null,
    }
    try {
      if (taller) {
        await updateTaller.mutateAsync({ id: taller.id, data: payload })
      } else {
        await createTaller.mutateAsync(payload)
      }
      onClose()
    } catch (err) {
      console.error('Error guardando taller:', err)
    }
  }

  const isPending = createTaller.isPending || updateTaller.isPending

  const inputClass = 'w-full border border-border rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition'

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          onClick={onClose}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-surface rounded-2xl shadow-xl w-full max-w-lg overflow-y-auto max-h-[90vh]"
          >
            <div className="flex justify-between items-center px-6 py-4 border-b border-border">
              <h2 className="font-bold text-text">
                {taller ? 'Editar taller' : 'Nuevo taller'}
              </h2>
              <button onClick={onClose} className="text-muted hover:text-text transition-colors">
                <FaXmark size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-5">
              <div>
                <label htmlFor="taller-name" className="block text-sm font-medium text-text mb-1.5">Nombre</label>
                <input id="taller-name" type="text" value={form.name} onChange={set('name')} required className={inputClass} />
              </div>
              <div>
                <label htmlFor="taller-description" className="block text-sm font-medium text-text mb-1.5">Descripción corta</label>
                <input id="taller-description" type="text" value={form.description} onChange={set('description')} required maxLength={255} className={inputClass} />
              </div>
              <div>
                <label htmlFor="taller-text" className="block text-sm font-medium text-text mb-1.5">Texto completo</label>
                <textarea id="taller-text" rows={4} value={form.text} onChange={set('text')} className={`${inputClass} resize-none`} />
              </div>
              <div>
                <label htmlFor="taller-date" className="block text-sm font-medium text-text mb-1.5">Fecha</label>
                <input id="taller-date" type="date" value={form.date} onChange={set('date')} className={inputClass} />
              </div>
              <div>
                <label htmlFor="taller-image-url" className="block text-sm font-medium text-text mb-1.5">Imagen</label>
                {form.image && (
                  <div className="mb-2 rounded-xl overflow-hidden aspect-video bg-border">
                    <img src={form.image} alt="" className="w-full h-full object-cover" />
                  </div>
                )}
                <div className="flex gap-2 items-center">
                  <input id="taller-image-url" type="text" value={form.image} onChange={set('image')}
                         placeholder="URL de imagen" className={`${inputClass} flex-1`} />
                  <button type="button" onClick={() => fileRef.current?.click()}
                          disabled={uploading}
                          className="shrink-0 flex items-center gap-1.5 border border-gold text-gold hover:bg-gold hover:text-white px-3 py-2.5 rounded-xl text-sm font-medium transition disabled:opacity-50">
                    <FaImage size={13} />
                    {uploading ? 'Subiendo…' : 'Subir'}
                  </button>
                  <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={onClose}
                        className="flex-1 border border-border text-muted hover:text-text py-2.5 rounded-xl text-sm font-medium transition">
                  Cancelar
                </button>
                <button type="submit" disabled={isPending}
                        className="flex-1 bg-gold hover:bg-gold-hover disabled:opacity-60 text-white font-semibold py-2.5 rounded-xl text-sm transition">
                  {isPending ? 'Guardando…' : (taller ? 'Guardar cambios' : 'Crear taller')}
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
