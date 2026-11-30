import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useMe, useLogin, useLogout } from './auth'

function wrapper({ children }) {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return <QueryClientProvider client={qc}>{children}</QueryClientProvider>
}

beforeEach(() => {
  global.fetch = vi.fn()
  document.cookie = 'csrftoken=tok'
})

describe('useMe', () => {
  it('returns user when session active', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true, status: 200,
      json: async () => ({ id: 1, email: 'admin@test.com' }),
    })
    const { result } = renderHook(() => useMe(), { wrapper })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(result.current.data).toEqual({ id: 1, email: 'admin@test.com' })
  })

  it('returns null when not authenticated', async () => {
    global.fetch.mockResolvedValueOnce({ ok: false, status: 401 })
    const { result } = renderHook(() => useMe(), { wrapper })
    await waitFor(() => expect(result.current.data).toBeNull())
  })
})
