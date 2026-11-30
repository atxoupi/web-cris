import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider } from '../../context/AuthContext'
import ProtectedRoute from './ProtectedRoute'

function wrap(user, children) {
  global.fetch = vi.fn().mockResolvedValueOnce({
    ok: user ? true : false,
    status: user ? 200 : 401,
    json: async () => user,
  })
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return render(
    <QueryClientProvider client={qc}>
      <AuthProvider>
        <MemoryRouter initialEntries={['/admin']}>
          <Routes>
            <Route element={<ProtectedRoute />}>
              <Route path="/admin" element={<div>admin page</div>} />
            </Route>
            <Route path="/login" element={<div>login page</div>} />
          </Routes>
        </MemoryRouter>
      </AuthProvider>
    </QueryClientProvider>
  )
}

describe('ProtectedRoute', () => {
  it('renders children when authenticated', async () => {
    wrap({ id: 1, email: 'admin@test.com' }, null)
    await waitFor(() => screen.getByText('admin page'))
  })

  it('redirects to /login when not authenticated', async () => {
    wrap(null, null)
    await waitFor(() => screen.getByText('login page'))
  })
})
