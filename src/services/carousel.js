import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { apiFetch } from './api'

export function useGetCarousel() {
  return useQuery({
    queryKey: ['carousel'],
    queryFn: () => apiFetch('/api/carousel/'),
  })
}

export function useUploadCarouselImage() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (formData) =>
      apiFetch('/api/carousel/upload/', { method: 'POST', body: formData }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['carousel'] }),
  })
}

export function useDeleteCarouselImage() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id) => apiFetch(`/api/carousel/${id}/`, { method: 'DELETE' }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['carousel'] }),
  })
}
