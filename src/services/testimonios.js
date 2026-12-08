import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { apiFetch } from './api'

export function useGetTestimonios() {
  return useQuery({
    queryKey: ['testimonios'],
    queryFn: () => apiFetch('/api/testimonios/'),
  })
}

export function useCreateTestimonio() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data) => apiFetch('/api/testimonios/', { method: 'POST', body: JSON.stringify(data) }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['testimonios'] }),
  })
}

export function useUpdateTestimonio() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }) => apiFetch(`/api/testimonios/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['testimonios'] }),
  })
}

export function useDeleteTestimonio() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id) => apiFetch(`/api/testimonios/${id}/`, { method: 'DELETE' }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['testimonios'] }),
  })
}
