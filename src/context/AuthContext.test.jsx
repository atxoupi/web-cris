import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider, useAuth } from './AuthContext'

function TestConsumer() {
  const { user, isLoading } = useAuth()
  if (isLoading) return <div>loading</div>
  return <div>{user ? user.email : 'no user'}</div>
}

function wrap(children) {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(
    <QueryClientProvider client={qc}>
      <AuthProvider>{children}</AuthProvider>
    </QueryClientProvider>
  )
}

beforeEach(() => { global.fetch = vi.fn() })

describe('AuthProvider', () => {
  it('exposes user when session active', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true, status: 200,
      json: async () => ({ id: 1, email: 'cris@test.com' }),
    })
    wrap(<TestConsumer />)
    await waitFor(() => screen.getByText('cris@test.com'))
  })

  it('exposes null user when not authenticated', async () => {
    global.fetch.mockResolvedValueOnce({ ok: false, status: 401 })
    wrap(<TestConsumer />)
    await waitFor(() => screen.getByText('no user'))
  })
})
