const BASE_URL = import.meta.env.VITE_API_BASE_URL ?? ''

function getCsrfToken() {
  const match = document.cookie.match(/(^|;\s*)csrftoken=([^;]+)/)
  return match ? match[2] : ''
}

export async function apiFetch(path, options = {}) {
  const url = `${BASE_URL}${path}`
  const method = (options.method ?? 'GET').toUpperCase()
  const isWrite = ['POST', 'PUT', 'PATCH', 'DELETE'].includes(method)
  const isFormData = options.body instanceof FormData

  const headers = {
    ...(!isFormData && { 'Content-Type': 'application/json' }),
    ...(isWrite && { 'X-CSRFToken': getCsrfToken() }),
    ...options.headers,
  }

  const res = await fetch(url, { credentials: 'include', ...options, headers })

  if (res.status === 204) return null
  if (!res.ok) throw new Error(`API error ${res.status}`)
  return res.json()
}
