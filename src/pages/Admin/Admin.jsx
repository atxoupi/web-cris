import { useState, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaPencil, FaTrash, FaImage, FaPlus, FaRightToBracket } from 'react-icons/fa6'
import TallerCard from '../../components/TallerCard/TallerCard'
import TallerFormModal from './TallerFormModal'
import { useGetTalleres, useDeleteTaller } from '../../services/talleres'
import { useGetCarousel, useUploadCarouselImage, useDeleteCarouselImage } from '../../services/carousel'
import { useLogout } from '../../services/auth'

export default function Admin() {
  const navigate = useNavigate()
  const fileInputRef = useRef(null)

  const { data: talleres, isLoading } = useGetTalleres()
  const deleteTaller = useDeleteTaller()
  const { data: carouselImages } = useGetCarousel()
  const uploadCarousel = useUploadCarouselImage()
  const deleteCarousel = useDeleteCarouselImage()
  const logout = useLogout()

  const [modalOpen, setModalOpen] = useState(false)
  const [editingTaller, setEditingTaller] = useState(null)
  const [confirmDeleteTaller, setConfirmDeleteTaller] = useState(null)
  const [confirmDeleteCarousel, setConfirmDeleteCarousel] = useState(null)

  const handleLogout = async () => {
    await logout.mutateAsync()
    navigate('/login')
  }

  const handleCarouselUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    const fd = new FormData()
    fd.append('image', file)
    await uploadCarousel.mutateAsync(fd)
    e.target.value = ''
  }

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
                      <button
                        onClick={() => { deleteTaller.mutate(taller.id); setConfirmDeleteTaller(null) }}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg font-semibold transition"
                      >
                        Sí
                      </button>
                      <button
                        onClick={() => setConfirmDeleteTaller(null)}
                        className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-lg font-semibold transition"
                      >
                        No
                      </button>
                    </div>
                  </div>
                ) : (
                  <>
                    <button
                      onClick={() => { setEditingTaller(taller); setModalOpen(true) }}
                      className="flex-1 flex items-center justify-center gap-1.5 text-xs font-medium text-gold border border-gold rounded-xl py-2 hover:bg-gold hover:text-white transition"
                    >
                      <FaPencil size={11} /> Editar
                    </button>
                    <button
                      onClick={() => setConfirmDeleteTaller(taller.id)}
                      className="flex-1 flex items-center justify-center gap-1.5 text-xs font-medium text-red-500 border border-red-300 rounded-xl py-2 hover:bg-red-500 hover:text-white transition"
                    >
                      <FaTrash size={11} /> Eliminar
                    </button>
                  </>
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
          <button
            onClick={() => fileInputRef.current?.click()}
            disabled={uploadCarousel.isPending}
            className="flex items-center gap-2 border border-gold text-gold hover:bg-gold hover:text-white text-sm font-medium px-4 py-2 rounded-full transition disabled:opacity-50"
          >
            <FaImage size={13} />
            {uploadCarousel.isPending ? 'Subiendo…' : 'Añadir imagen'}
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleCarouselUpload}
          />
        </div>

        {(!carouselImages || carouselImages.length === 0) && (
          <p className="text-muted text-sm">No hay imágenes en el carrusel.</p>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {carouselImages?.map(item => (
            <div key={item.id}
                 className="relative group rounded-xl overflow-hidden shadow-sm bg-border aspect-video">
              <img src={item.image} alt="" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center">
                {confirmDeleteCarousel === item.id ? (
                  <div className="flex flex-col items-center gap-2">
                    <span className="text-white text-xs font-medium">¿Eliminar?</span>
                    <div className="flex gap-2">
                      <button
                        onClick={() => { deleteCarousel.mutate(item.id); setConfirmDeleteCarousel(null) }}
                        className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded-lg text-xs font-semibold transition"
                      >
                        Sí
                      </button>
                      <button
                        onClick={() => setConfirmDeleteCarousel(null)}
                        className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-lg text-xs font-semibold transition"
                      >
                        No
                      </button>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={() => setConfirmDeleteCarousel(item.id)}
                    className="text-white bg-red-500/80 hover:bg-red-500 p-2 rounded-full transition"
                    aria-label="Eliminar imagen"
                  >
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
