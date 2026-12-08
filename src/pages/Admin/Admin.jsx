import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { FaPencil, FaTrash, FaImage, FaPlus, FaRightToBracket, FaEye, FaEyeSlash } from 'react-icons/fa6'
import TallerCard from '../../components/TallerCard/TallerCard'
import TallerFormModal from './TallerFormModal'
import { useGetTalleres, useDeleteTaller } from '../../services/talleres'
import { useGetCarousel, useUploadCarouselImage, useDeleteCarouselImage } from '../../services/carousel'
import { useGetTestimonios, useCreateTestimonio, useUpdateTestimonio, useDeleteTestimonio } from '../../services/testimonios'
import { useLogout } from '../../services/auth'

const EMPTY_TESTIMONIO = { nombre: '', texto: '', visible: true }

export default function Admin() {
  const navigate = useNavigate()
  const fileInputRef = useRef(null)

  const { data: talleres, isLoading } = useGetTalleres()
  const deleteTaller = useDeleteTaller()
  const { data: carouselImages } = useGetCarousel()
  const uploadCarousel = useUploadCarouselImage()
  const deleteCarousel = useDeleteCarouselImage()
  const { data: testimonios } = useGetTestimonios()
  const createTestimonio = useCreateTestimonio()
  const updateTestimonio = useUpdateTestimonio()
  const deleteTestimonio = useDeleteTestimonio()
  const logout = useLogout()

  const [modalOpen, setModalOpen] = useState(false)
  const [editingTaller, setEditingTaller] = useState(null)
  const [confirmDeleteTaller, setConfirmDeleteTaller] = useState(null)
  const [confirmDeleteCarousel, setConfirmDeleteCarousel] = useState(null)
  const [confirmDeleteTestimonio, setConfirmDeleteTestimonio] = useState(null)
  const [testimonioForm, setTestimonioForm] = useState(EMPTY_TESTIMONIO)
  const [editingTestimonio, setEditingTestimonio] = useState(null)

  const handleLogout = async () => {
    try {
      await logout.mutateAsync()
    } finally {
      navigate('/login')
    }
  }

  const handleCarouselUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    const fd = new FormData()
    fd.append('image', file)
    await uploadCarousel.mutateAsync(fd)
    e.target.value = ''
  }

  const handleTestimonioSubmit = async (e) => {
    e.preventDefault()
    if (editingTestimonio) {
      await updateTestimonio.mutateAsync({ id: editingTestimonio.id, data: testimonioForm })
      setEditingTestimonio(null)
    } else {
      await createTestimonio.mutateAsync(testimonioForm)
    }
    setTestimonioForm(EMPTY_TESTIMONIO)
  }

  const startEditTestimonio = (t) => {
    setEditingTestimonio(t)
    setTestimonioForm({ nombre: t.nombre, texto: t.texto, visible: t.visible })
  }

  const cancelEditTestimonio = () => {
    setEditingTestimonio(null)
    setTestimonioForm(EMPTY_TESTIMONIO)
  }

  const toggleVisible = (t) => {
    updateTestimonio.mutate({ id: t.id, data: { visible: !t.visible } })
  }

  const inputClass = 'w-full border border-border rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition'
  const isPendingTestimonio = createTestimonio.isPending || updateTestimonio.isPending

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">

      {/* Header */}
      <div className="flex justify-between items-center mb-10">
        <h1 className="text-2xl font-bold text-text">Panel de administración</h1>
        <div className="flex gap-3">
          <button
            onClick={() => { setEditingTaller(null); setModalOpen(true) }}
            className="flex items-center gap-2 bg-gold hover:bg-gold-hover text-white text-sm font-semibold px-4 py-2 rounded-full transition"
          >
            <FaPlus size={12} /> Nuevo taller
          </button>
          <button
            onClick={handleLogout}
            disabled={logout.isPending}
            className="flex items-center gap-2 border border-border text-muted hover:text-text text-sm font-medium px-4 py-2 rounded-full transition"
          >
            <FaRightToBracket size={13} />
            {logout.isPending ? 'Saliendo…' : 'Logout'}
          </button>
        </div>
      </div>

      {/* Talleres */}
      <section className="mb-14">
        <h2 className="text-lg font-bold text-gold mb-6">Talleres</h2>
        {isLoading && <p className="text-muted text-sm">Cargando…</p>}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {talleres?.map(taller => (
            <div key={taller.id} className="flex flex-col gap-2">
              <TallerCard
                title={taller.name}
                description={taller.description}
                image={taller.image}
                date={taller.date}
              />
              <div className="flex gap-2">
                {confirmDeleteTaller === taller.id ? (
                  <div className="flex items-center justify-between w-full bg-red-50 border border-red-200 rounded-xl px-3 py-2 text-xs">
                    <span className="text-red-600 font-medium">¿Eliminar?</span>
                    <div className="flex gap-2">
                      <button onClick={() => { deleteTaller.mutate(taller.id); setConfirmDeleteTaller(null) }}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg font-semibold transition">Sí</button>
                      <button onClick={() => setConfirmDeleteTaller(null)}
                        className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-lg font-semibold transition">No</button>
                    </div>
                  </div>
                ) : (
                  <>
                    <button onClick={() => { setEditingTaller(taller); setModalOpen(true) }}
                      className="flex-1 flex items-center justify-center gap-1.5 text-xs font-medium text-gold border border-gold rounded-xl py-2 hover:bg-gold hover:text-white transition">
                      <FaPencil size={11} /> Editar
                    </button>
                    <button onClick={() => setConfirmDeleteTaller(taller.id)}
                      className="flex-1 flex items-center justify-center gap-1.5 text-xs font-medium text-red-500 border border-red-300 rounded-xl py-2 hover:bg-red-500 hover:text-white transition">
                      <FaTrash size={11} /> Eliminar
                    </button>
                  </>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonios */}
      <section className="mb-14">
        <h2 className="text-lg font-bold text-gold mb-6">Testimonios</h2>

        {/* Formulario */}
        <form onSubmit={handleTestimonioSubmit} className="bg-surface border border-border rounded-2xl p-6 mb-8 flex flex-col gap-4">
          <h3 className="text-sm font-semibold text-text">
            {editingTestimonio ? 'Editar testimonio' : 'Nuevo testimonio'}
          </h3>
          <div>
            <label htmlFor="t-nombre" className="block text-sm font-medium text-text mb-1.5">Nombre</label>
            <input id="t-nombre" type="text" required value={testimonioForm.nombre}
              onChange={e => setTestimonioForm(f => ({ ...f, nombre: e.target.value }))}
              className={inputClass} placeholder="Nombre del cliente" />
          </div>
          <div>
            <label htmlFor="t-texto" className="block text-sm font-medium text-text mb-1.5">Comentario</label>
            <textarea id="t-texto" required rows={3} value={testimonioForm.texto}
              onChange={e => setTestimonioForm(f => ({ ...f, texto: e.target.value }))}
              className={`${inputClass} resize-none`} placeholder="Texto del testimonio" />
          </div>
          <label className="flex items-center gap-2.5 cursor-pointer select-none w-fit">
            <input type="checkbox" checked={testimonioForm.visible}
              onChange={e => setTestimonioForm(f => ({ ...f, visible: e.target.checked }))}
              className="w-4 h-4 accent-[#d4af37] cursor-pointer" />
            <span className="text-sm text-text">Visible en la página principal</span>
          </label>
          <div className="flex gap-3 pt-1">
            {editingTestimonio && (
              <button type="button" onClick={cancelEditTestimonio}
                className="flex-1 border border-border text-muted hover:text-text py-2.5 rounded-xl text-sm font-medium transition">
                Cancelar
              </button>
            )}
            <button type="submit" disabled={isPendingTestimonio}
              className="flex-1 bg-gold hover:bg-gold-hover disabled:opacity-60 text-white font-semibold py-2.5 rounded-xl text-sm transition">
              {isPendingTestimonio ? 'Guardando…' : (editingTestimonio ? 'Guardar cambios' : 'Añadir testimonio')}
            </button>
          </div>
        </form>

        {/* Lista */}
        {(!testimonios || testimonios.length === 0) && (
          <p className="text-muted text-sm">No hay testimonios todavía.</p>
        )}
        <div className="flex flex-col gap-3">
          {testimonios?.map(t => (
            <div key={t.id} className="flex items-start gap-4 bg-surface border border-border rounded-xl px-4 py-3">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-text">{t.nombre}</p>
                <p className="text-xs text-muted mt-0.5 leading-relaxed line-clamp-2">{t.texto}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button onClick={() => toggleVisible(t)}
                  title={t.visible ? 'Ocultar' : 'Mostrar'}
                  className={`p-1.5 rounded-lg transition ${t.visible ? 'text-gold hover:bg-gold/10' : 'text-muted/40 hover:bg-border'}`}>
                  {t.visible ? <FaEye size={14} /> : <FaEyeSlash size={14} />}
                </button>
                <button onClick={() => startEditTestimonio(t)}
                  className="p-1.5 rounded-lg text-muted hover:text-gold hover:bg-gold/10 transition">
                  <FaPencil size={13} />
                </button>
                {confirmDeleteTestimonio === t.id ? (
                  <div className="flex items-center gap-1.5 text-xs">
                    <button onClick={() => { deleteTestimonio.mutate(t.id); setConfirmDeleteTestimonio(null) }}
                      className="bg-red-500 hover:bg-red-600 text-white px-2 py-1 rounded-lg font-semibold transition">Sí</button>
                    <button onClick={() => setConfirmDeleteTestimonio(null)}
                      className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-2 py-1 rounded-lg font-semibold transition">No</button>
                  </div>
                ) : (
                  <button onClick={() => setConfirmDeleteTestimonio(t.id)}
                    className="p-1.5 rounded-lg text-muted hover:text-red-500 hover:bg-red-50 transition">
                    <FaTrash size={13} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Carrusel */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-lg font-bold text-gold">Carrusel de imágenes</h2>
          <button onClick={() => fileInputRef.current?.click()} disabled={uploadCarousel.isPending}
            className="flex items-center gap-2 border border-gold text-gold hover:bg-gold hover:text-white text-sm font-medium px-4 py-2 rounded-full transition disabled:opacity-50">
            <FaImage size={13} />
            {uploadCarousel.isPending ? 'Subiendo…' : 'Añadir imagen'}
          </button>
          <input ref={fileInputRef} type="file" accept="image/*" className="hidden" onChange={handleCarouselUpload} />
        </div>

        {(!carouselImages || carouselImages.length === 0) && (
          <p className="text-muted text-sm">No hay imágenes en el carrusel.</p>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {carouselImages?.map(item => (
            <div key={item.id} className="relative group rounded-xl overflow-hidden shadow-sm bg-border aspect-video">
              <img src={item.image} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                {confirmDeleteCarousel === item.id ? (
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-white text-xs font-medium">¿Eliminar?</span>
                    <div className="flex gap-2">
                      <button onClick={() => { deleteCarousel.mutate(item.id); setConfirmDeleteCarousel(null) }}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-xs font-semibold transition">Sí</button>
                      <button onClick={() => setConfirmDeleteCarousel(null)}
                        className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-lg text-xs font-semibold transition">No</button>
                    </div>
                  </div>
                ) : (
                  <button onClick={() => setConfirmDeleteCarousel(item.id)}
                    className="text-white bg-red-500/80 hover:bg-red-500 p-2 rounded-full transition" aria-label="Eliminar imagen">
                    <FaTrash size={14} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      <TallerFormModal
        taller={editingTaller}
        isOpen={modalOpen}
        onClose={() => { setModalOpen(false); setEditingTaller(null) }}
      />
    </div>
  )
}
