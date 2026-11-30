import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { apiFetch } from './api'

export function useGetTalleres() {
  return useQuery({
    queryKey: ['talleres'],
    queryFn: () => apiFetch('/api/talleres/'),
  })
}

export function useCreateTaller() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data) =>
      apiFetch('/api/talleres/', { method: 'POST', body: JSON.stringify(data) }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['talleres'] }),
  })
}

export function useUpdateTaller() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }) =>
      apiFetch(`/api/talleres/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['talleres'] }),
  })
}

export function useDeleteTaller() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id) => apiFetch(`/api/talleres/${id}/`, { method: 'DELETE' }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['talleres'] }),
  })
}

export function useUploadTallerImage() {
  return useMutation({
    mutationFn: (formData) =>
      apiFetch('/api/talleres/upload/', { method: 'POST', body: formData }),
  })
}
