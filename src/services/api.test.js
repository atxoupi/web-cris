import { describe, it, expect, vi, beforeEach } from 'vitest'
import { apiFetch } from './api'

beforeEach(() => {
  global.fetch = vi.fn()
  document.cookie = 'csrftoken=testtoken123'
})

describe('apiFetch', () => {
  it('sends GET without CSRF header', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true, status: 200,
      json: async () => ({ id: 1 }),
    })
    await apiFetch('/api/test/')
    const [, opts] = global.fetch.mock.calls[0]
    expect(opts.headers['X-CSRFToken']).toBeUndefined()
    expect(opts.credentials).toBe('include')
  })

  it('sends CSRF header on POST', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true, status: 200,
      json: async () => ({}),
    })
    await apiFetch('/api/test/', { method: 'POST', body: JSON.stringify({}) })
    const [, opts] = global.fetch.mock.calls[0]
    expect(opts.headers['X-CSRFToken']).toBe('testtoken123')
  })

  it('throws on non-ok response', async () => {
    global.fetch.mockResolvedValueOnce({ ok: false, status: 500 })
    await expect(apiFetch('/api/fail/')).rejects.toThrow('API error 500')
  })

  it('returns null on 204', async () => {
    global.fetch.mockResolvedValueOnce({ ok: true, status: 204 })
    const result = await apiFetch('/api/delete/', { method: 'DELETE' })
    expect(result).toBeNull()
  })

  it('does not set Content-Type for FormData', async () => {
    global.fetch.mockResolvedValueOnce({
      ok: true, status: 200,
      json: async () => ({ url: 'x' }),
    })
    await apiFetch('/api/upload/', { method: 'POST', body: new FormData() })
    const [, opts] = global.fetch.mock.calls[0]
    expect(opts.headers['Content-Type']).toBeUndefined()
  })
})
