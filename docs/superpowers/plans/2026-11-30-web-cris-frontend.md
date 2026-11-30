# Web Cris Frontend — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a complete React frontend for crisnuneztouceda.com that connects to an existing Django REST backend, with a modern calm design and a private admin section.

**Architecture:** Vite + React SPA with React Router v7 for routing, TanStack Query v5 for all API data fetching, and a plain AuthContext for session state. All pages are client-side rendered; the Django backend is unchanged.

**Tech Stack:** Vite 7, React 19, Tailwind CSS v4 (via @tailwindcss/vite), TanStack Query v5, React Router v7, Framer Motion v12, react-icons v5. Tests with Vitest + React Testing Library + jsdom.

## Global Constraints

- JavaScript (not TypeScript)
- Tailwind v4: configured via `@tailwindcss/vite` plugin; no `tailwind.config.js`; custom tokens in `@theme {}` block in CSS
- Custom Tailwind color tokens: `gold` (#d4af37), `gold-hover` (#b8962e), `bg` (#faf9f7), `surface` (#ffffff), `text` (#1c1917), `muted` (#6b7280), `border` (#e8e4de) — usable as `bg-gold`, `text-gold`, `border-gold` etc.
- Font: Inter via Google Fonts
- Backend API base URL: `VITE_API_BASE_URL` env var (e.g. `http://localhost:8000`)
- All API requests: `credentials: 'include'`; non-GET requests: header `X-CSRFToken` from cookie `csrftoken`
- API endpoints (no trailing slash on auth routes):
  - `GET /api/auth/me` — current user or null if not authenticated
  - `POST /api/auth/login` — `{ email, password }` → user object
  - `POST /api/auth/logout` — no body
  - `GET /api/talleres/` — list talleres
  - `POST /api/talleres/` — create taller (authenticated)
  - `PATCH /api/talleres/{id}/` — update taller (authenticated)
  - `DELETE /api/talleres/{id}/` — delete taller (authenticated)
  - `POST /api/talleres/upload/` — multipart image upload → `{ url }`
  - `GET /api/carousel/` — list carousel images
  - `DELETE /api/carousel/{id}/` — delete carousel image (authenticated)
  - `POST /api/carousel/upload/` — multipart → `{ id, image, order, created_at }`
  - `POST /api/contact/` — `{ nombre, email, mensaje }`
- TallerService fields: `id`, `name`, `description` (short), `text` (long), `image` (URL|null), `date` (YYYY-MM-DD|null), `created_at`, `updated_at`
- CarouselImage fields: `id`, `image` (URL), `order`, `created_at`
- Vitest tests run with `npm test`; test files colocated as `*.test.jsx` or `*.test.js`

---

## File Map

```
web-cris/
├── public/favicon.svg
├── src/
│   ├── assets/
│   │   ├── logo1.svg                       (copied from proxecto-front)
│   │   ├── main_page_pic1.jpg              (copied)
│   │   ├── about_me_pic1.jpg               (copied)
│   │   ├── ecs_page_pic1.jpg               (copied)
│   │   ├── login_page_pic1.jpg             (copied)
│   │   └── Carousel/
│   │       ├── carousel_pic_1.jpg          (copied)
│   │       ├── carousel_pic_2.jpg          (copied)
│   │       ├── carousel_pic_3.jpg          (copied)
│   │       └── carousel_pic_4.jpg          (copied)
│   ├── components/
│   │   ├── Navbar/Navbar.jsx               sticky nav, blur on scroll, mobile menu
│   │   ├── Footer/Footer.jsx               links legales + redes
│   │   ├── Carousel/Carousel.jsx           auto-advance with AnimatePresence
│   │   ├── TallerCard/TallerCard.jsx       card de taller (imagen, fecha, título, desc)
│   │   ├── ProtectedRoute/ProtectedRoute.jsx  redirige a /login si no autenticado
│   │   └── ui/Button.jsx                   primary / outline / danger variants
│   ├── context/AuthContext.jsx             AuthProvider + useAuth hook
│   ├── layout/Layout.jsx                   <Navbar> + <Outlet> + <Footer>
│   ├── pages/
│   │   ├── Home/Home.jsx                   hero, bienvenida, carrusel, próximos talleres
│   │   ├── SobreMi/SobreMi.jsx
│   │   ├── ECS/ECS.jsx
│   │   ├── Talleres/Talleres.jsx
│   │   ├── Talleres/TallerDetalleModal.jsx modal con detalle completo del taller
│   │   ├── Contacto/Contacto.jsx
│   │   ├── Login/Login.jsx
│   │   ├── Admin/Admin.jsx                 gestión talleres + carrusel
│   │   ├── Admin/TallerFormModal.jsx       modal crear/editar taller
│   │   └── Legal/
│   │       ├── AvisoLegal.jsx
│   │       ├── PoliticaPrivacidad.jsx
│   │       └── PoliticaCookies.jsx
│   ├── services/
│   │   ├── api.js                          apiFetch helper (CSRF + credentials)
│   │   ├── auth.js                         useMe, useLogin, useLogout
│   │   ├── talleres.js                     useGetTalleres, useCreateTaller, useUpdateTaller, useDeleteTaller, useUploadTallerImage
│   │   └── carousel.js                     useGetCarousel, useUploadCarouselImage, useDeleteCarouselImage
│   ├── App.jsx                             QueryClientProvider + AuthProvider + RouterProvider + all routes
│   ├── main.jsx
│   └── index.css                          @import tailwindcss; @theme {}; body bg; Inter font
├── .env
├── index.html
├── vite.config.js
└── package.json
```

---

### Task 1: Project scaffolding

**Files:**
- Create: `package.json`, `vite.config.js`, `index.html`, `src/main.jsx`, `src/index.css`, `.env`

**Interfaces:**
- Produces: working `npm run dev` and `npm test`; Tailwind color tokens available as utility classes

- [ ] **Step 1: Scaffold Vite project**

```bash
cd /home/andres/Code/web-cris
npm create vite@latest . -- --template react
```

Answer `y` to overwrite if prompted (directory already has docs/).

- [ ] **Step 2: Install runtime dependencies**

```bash
npm install @tanstack/react-query react-router-dom framer-motion react-icons @tailwindcss/vite tailwindcss
```

- [ ] **Step 3: Install dev dependencies**

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom @vitejs/plugin-react jsdom
```

- [ ] **Step 4: Write `vite.config.js`**

```js
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test-setup.js',
  },
})
```

- [ ] **Step 5: Write `src/test-setup.js`**

```js
import '@testing-library/jest-dom'
```

- [ ] **Step 6: Write `src/index.css`**

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
@import "tailwindcss";

@theme {
  --color-gold: #d4af37;
  --color-gold-hover: #b8962e;
  --color-bg: #faf9f7;
  --color-surface: #ffffff;
  --color-text: #1c1917;
  --color-muted: #6b7280;
  --color-border: #e8e4de;
  --font-sans: 'Inter', sans-serif;
}

body {
  background-color: #faf9f7;
  color: #1c1917;
  font-family: 'Inter', sans-serif;
}
```

- [ ] **Step 7: Write `index.html`**

```html
<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Cristina Núñez Touceda</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>
```

- [ ] **Step 8: Write `.env`**

```
VITE_API_BASE_URL=http://localhost:8000
```

- [ ] **Step 9: Write `src/main.jsx`**

```jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
```

- [ ] **Step 10: Write a minimal `src/App.jsx` to verify the build**

```jsx
export default function App() {
  return <div className="text-gold p-8 font-bold text-2xl">Web Cris — setup OK</div>
}
```

- [ ] **Step 11: Verify dev server starts and shows gold text**

```bash
npm run dev
```

Expected: Vite dev server starts on port 5173; opening http://localhost:5173 shows "Web Cris — setup OK" in gold color.

- [ ] **Step 12: Verify tests run**

```bash
npm test
```

Expected: `No test files found` (no failures).

- [ ] **Step 13: Commit**

```bash
git init
git add package.json vite.config.js index.html src/main.jsx src/index.css src/test-setup.js .env
git commit -m "feat: scaffold vite + react + tailwind v4 + tanstack query setup"
```

---

### Task 2: Services layer

**Files:**
- Create: `src/services/api.js`, `src/services/auth.js`, `src/services/talleres.js`, `src/services/carousel.js`
- Create: `src/services/api.test.js`, `src/services/auth.test.js`

**Interfaces:**
- Produces:
  - `apiFetch(path, options?)` — authenticated fetch with CSRF
  - `useMe()` — TanStack Query hook → user object or null
  - `useLogin()` — mutation `{ email, password }`
  - `useLogout()` — mutation
  - `useGetTalleres()` — query → TallerService[]
  - `useCreateTaller()` — mutation `(data)`
  - `useUpdateTaller()` — mutation `({ id, data })`
  - `useDeleteTaller()` — mutation `(id)`
  - `useUploadTallerImage()` — mutation `(FormData)` → `{ url }`
  - `useGetCarousel()` — query → CarouselImage[]
  - `useUploadCarouselImage()` — mutation `(FormData)` → CarouselImage
  - `useDeleteCarouselImage()` — mutation `(id)`

- [ ] **Step 1: Write failing test for `apiFetch`**

```js
// src/services/api.test.js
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
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm test src/services/api.test.js
```

Expected: FAIL — `apiFetch is not a function`

- [ ] **Step 3: Write `src/services/api.js`**

```js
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
```

- [ ] **Step 4: Run test to verify it passes**

```bash
npm test src/services/api.test.js
```

Expected: 5 tests PASS

- [ ] **Step 5: Write failing tests for auth service**

```js
// src/services/auth.test.js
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
    await waitFor(() => !result.current.isLoading)
    expect(result.current.data).toBeNull()
  })
})
```

- [ ] **Step 6: Run test to verify it fails**

```bash
npm test src/services/auth.test.js
```

Expected: FAIL — `useMe is not a function`

- [ ] **Step 7: Write `src/services/auth.js`**

```js
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { apiFetch } from './api'

export function useMe() {
  return useQuery({
    queryKey: ['me'],
    queryFn: async () => {
      try {
        return await apiFetch('/api/auth/me')
      } catch {
        return null
      }
    },
    retry: false,
    staleTime: Infinity,
  })
}

export function useLogin() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (creds) =>
      apiFetch('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify(creds),
      }),
    onSuccess: (user) => qc.setQueryData(['me'], user),
  })
}

export function useLogout() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: () => apiFetch('/api/auth/logout', { method: 'POST' }),
    onSuccess: () => qc.setQueryData(['me'], null),
  })
}
```

- [ ] **Step 8: Run auth tests to verify they pass**

```bash
npm test src/services/auth.test.js
```

Expected: 2 tests PASS

- [ ] **Step 9: Write `src/services/talleres.js`**

```js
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
```

- [ ] **Step 10: Write `src/services/carousel.js`**

```js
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
```

- [ ] **Step 11: Commit**

```bash
git add src/services/
git commit -m "feat: add services layer with TanStack Query hooks and apiFetch helper"
```

---

### Task 3: Auth infrastructure

**Files:**
- Create: `src/context/AuthContext.jsx`, `src/components/ProtectedRoute/ProtectedRoute.jsx`
- Create: `src/context/AuthContext.test.jsx`, `src/components/ProtectedRoute/ProtectedRoute.test.jsx`

**Interfaces:**
- Consumes: `useMe()` from `src/services/auth.js`; must be rendered inside `QueryClientProvider`
- Produces:
  - `<AuthProvider>` — wraps the app, hydrates user from /api/auth/me
  - `useAuth()` → `{ user: object|null, isLoading: boolean }`
  - `<ProtectedRoute>` — renders children if `user !== null`; redirects to `/login` otherwise

- [ ] **Step 1: Write failing tests for AuthContext**

```jsx
// src/context/AuthContext.test.jsx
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
```

- [ ] **Step 2: Run test to verify it fails**

```bash
npm test src/context/AuthContext.test.jsx
```

Expected: FAIL — `AuthProvider is not a function`

- [ ] **Step 3: Write `src/context/AuthContext.jsx`**

```jsx
import { createContext, useContext } from 'react'
import { useMe } from '../services/auth'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const { data: user, isLoading } = useMe()
  return (
    <AuthContext.Provider value={{ user: user ?? null, isLoading }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider')
  return ctx
}
```

- [ ] **Step 4: Run test to verify it passes**

```bash
npm test src/context/AuthContext.test.jsx
```

Expected: 2 tests PASS

- [ ] **Step 5: Write failing tests for ProtectedRoute**

```jsx
// src/components/ProtectedRoute/ProtectedRoute.test.jsx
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
```

- [ ] **Step 6: Run test to verify it fails**

```bash
npm test src/components/ProtectedRoute/ProtectedRoute.test.jsx
```

Expected: FAIL — `ProtectedRoute is not a function`

- [ ] **Step 7: Write `src/components/ProtectedRoute/ProtectedRoute.jsx`**

```jsx
import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

export default function ProtectedRoute() {
  const { user, isLoading } = useAuth()
  if (isLoading) return null
  return user ? <Outlet /> : <Navigate to="/login" replace />
}
```

- [ ] **Step 8: Run all tests to verify they pass**

```bash
npm test
```

Expected: All tests PASS (api: 5, auth: 2, AuthContext: 2, ProtectedRoute: 2 = 11 total)

- [ ] **Step 9: Commit**

```bash
git add src/context/ src/components/ProtectedRoute/
git commit -m "feat: add AuthContext and ProtectedRoute with tests"
```

---

### Task 4: App shell

**Files:**
- Create: `src/App.jsx` (full), `src/layout/Layout.jsx`
- Create stub pages (empty components) so Router doesn't crash: `src/pages/Home/Home.jsx`, `src/pages/SobreMi/SobreMi.jsx`, `src/pages/ECS/ECS.jsx`, `src/pages/Talleres/Talleres.jsx`, `src/pages/Contacto/Contacto.jsx`, `src/pages/Login/Login.jsx`, `src/pages/Admin/Admin.jsx`, `src/pages/Legal/AvisoLegal.jsx`, `src/pages/Legal/PoliticaPrivacidad.jsx`, `src/pages/Legal/PoliticaCookies.jsx`

**Interfaces:**
- Consumes: `AuthProvider`, `ProtectedRoute`, all page stubs, `QueryClientProvider`
- Produces: working router; navigating to any route renders the stub without crashing

- [ ] **Step 1: Write `src/layout/Layout.jsx`**

```jsx
import { Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="h-16" /> {/* navbar placeholder until Task 5 */}
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}
```

- [ ] **Step 2: Create stub pages**

Create each of the following files. All have the same structure — replace `PageName` with the actual name:

```jsx
// src/pages/Home/Home.jsx
export default function Home() { return <div className="p-8">Home</div> }
```

```jsx
// src/pages/SobreMi/SobreMi.jsx
export default function SobreMi() { return <div className="p-8">Sobre Mí</div> }
```

```jsx
// src/pages/ECS/ECS.jsx
export default function ECS() { return <div className="p-8">Estudiar con Sentido</div> }
```

```jsx
// src/pages/Talleres/Talleres.jsx
export default function Talleres() { return <div className="p-8">Talleres</div> }
```

```jsx
// src/pages/Contacto/Contacto.jsx
export default function Contacto() { return <div className="p-8">Contacto</div> }
```

```jsx
// src/pages/Login/Login.jsx
export default function Login() { return <div className="p-8">Login</div> }
```

```jsx
// src/pages/Admin/Admin.jsx
export default function Admin() { return <div className="p-8">Admin</div> }
```

```jsx
// src/pages/Legal/AvisoLegal.jsx
export default function AvisoLegal() { return <div className="p-8">Aviso Legal</div> }
```

```jsx
// src/pages/Legal/PoliticaPrivacidad.jsx
export default function PoliticaPrivacidad() { return <div className="p-8">Política de Privacidad</div> }
```

```jsx
// src/pages/Legal/PoliticaCookies.jsx
export default function PoliticaCookies() { return <div className="p-8">Política de Cookies</div> }
```

- [ ] **Step 3: Write `src/App.jsx`**

```jsx
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute'
import Layout from './layout/Layout'
import Home from './pages/Home/Home'
import SobreMi from './pages/SobreMi/SobreMi'
import ECS from './pages/ECS/ECS'
import Talleres from './pages/Talleres/Talleres'
import Contacto from './pages/Contacto/Contacto'
import Login from './pages/Login/Login'
import Admin from './pages/Admin/Admin'
import AvisoLegal from './pages/Legal/AvisoLegal'
import PoliticaPrivacidad from './pages/Legal/PoliticaPrivacidad'
import PoliticaCookies from './pages/Legal/PoliticaCookies'

const queryClient = new QueryClient()

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="sobremi" element={<SobreMi />} />
              <Route path="ecs" element={<ECS />} />
              <Route path="talleres" element={<Talleres />} />
              <Route path="contacto" element={<Contacto />} />
              <Route path="login" element={<Login />} />
              <Route path="aviso-legal" element={<AvisoLegal />} />
              <Route path="privacidad" element={<PoliticaPrivacidad />} />
              <Route path="cookies" element={<PoliticaCookies />} />
              <Route element={<ProtectedRoute />}>
                <Route path="admin" element={<Admin />} />
              </Route>
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </QueryClientProvider>
  )
}
```

- [ ] **Step 4: Verify all routes render**

```bash
npm run dev
```

Expected: navigating to `/`, `/sobremi`, `/ecs`, `/talleres`, `/contacto`, `/login`, `/aviso-legal` each shows the stub text. Navigating to `/admin` shows either the Admin stub (if session cookie exists) or redirects to `/login`.

- [ ] **Step 5: Commit**

```bash
git add src/App.jsx src/layout/ src/pages/
git commit -m "feat: add app shell with routing, all page stubs wired up"
```

---

### Task 5: Shared components

**Files:**
- Create: `src/components/ui/Button.jsx`, `src/components/Navbar/Navbar.jsx`, `src/components/Footer/Footer.jsx`, `src/components/TallerCard/TallerCard.jsx`, `src/components/Carousel/Carousel.jsx`
- Modify: `src/layout/Layout.jsx` (add Navbar + Footer)

**Interfaces:**
- `Button({ children, variant?, className?, ...props })` — variant: `'primary'|'outline'|'danger'`
- `TallerCard({ title, description, image?, date? })` — date is YYYY-MM-DD string
- `Carousel({ images })` — images is string[] of URLs
- Produces: visible navbar and footer in the app shell

- [ ] **Step 1: Write `src/components/ui/Button.jsx`**

```jsx
export default function Button({ children, variant = 'primary', className = '', ...props }) {
  const base = 'inline-flex items-center justify-center gap-2 px-6 py-2 rounded-full font-semibold text-sm transition-colors duration-200 disabled:opacity-50 cursor-pointer'
  const variants = {
    primary: 'bg-gold hover:bg-gold-hover text-white',
    outline: 'border border-gold text-gold hover:bg-gold hover:text-white',
    danger: 'bg-red-500 hover:bg-red-600 text-white',
  }
  return (
    <button className={`${base} ${variants[variant] ?? ''} ${className}`} {...props}>
      {children}
    </button>
  )
}
```

- [ ] **Step 2: Write `src/components/TallerCard/TallerCard.jsx`**

```jsx
import { motion } from 'framer-motion'

export default function TallerCard({ title, description, image, date }) {
  const formatted = date
    ? new Date(date + 'T00:00:00').toLocaleDateString('es-ES', {
        day: 'numeric', month: 'long', year: 'numeric',
      })
    : null

  return (
    <motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="bg-surface rounded-2xl shadow-sm border border-border overflow-hidden flex flex-col h-full"
    >
      {image && (
        <div className="aspect-video overflow-hidden bg-border">
          <img src={image} alt={title} className="w-full h-full object-cover" />
        </div>
      )}
      <div className="p-5 flex flex-col gap-2 flex-1">
        {formatted && (
          <span className="text-xs font-semibold text-gold uppercase tracking-wide">{formatted}</span>
        )}
        <h3 className="font-bold text-text text-lg leading-snug">{title}</h3>
        <p className="text-muted text-sm leading-relaxed flex-1">{description}</p>
      </div>
    </motion.article>
  )
}
```

- [ ] **Step 3: Write `src/components/Carousel/Carousel.jsx`**

```jsx
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Carousel({ images }) {
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (images.length <= 1) return
    const timer = setInterval(() => setCurrent(c => (c + 1) % images.length), 4500)
    return () => clearInterval(timer)
  }, [images.length])

  if (!images?.length) return null

  return (
    <div className="relative w-full aspect-[16/7] rounded-2xl overflow-hidden bg-border">
      <AnimatePresence mode="wait">
        <motion.img
          key={current}
          src={images[current]}
          alt=""
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>

      {images.length > 1 && (
        <>
          <button
            onClick={() => setCurrent(c => (c - 1 + images.length) % images.length)}
            className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full w-9 h-9 flex items-center justify-center transition"
            aria-label="Anterior"
          >
            ‹
          </button>
          <button
            onClick={() => setCurrent(c => (c + 1) % images.length)}
            className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full w-9 h-9 flex items-center justify-center transition"
            aria-label="Siguiente"
          >
            ›
          </button>
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                aria-label={`Ir a imagen ${i + 1}`}
                className={`rounded-full transition-all duration-300 ${
                  i === current
                    ? 'bg-gold w-5 h-2'
                    : 'bg-white/60 hover:bg-white/90 w-2 h-2'
                }`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  )
}
```

- [ ] **Step 4: Write `src/components/Navbar/Navbar.jsx`**

```jsx
import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { FaBars, FaXmark } from 'react-icons/fa6'
import logo from '../../assets/logo1.svg'

const NAV_LINKS = [
  { label: 'Inicio', to: '/' },
  { label: 'Sobre Mí', to: '/sobremi' },
  { label: 'Programas Educativos', to: '/ecs' },
  { label: 'Talleres', to: '/talleres' },
  { label: 'Contacto', to: '/contacto' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  useEffect(() => setOpen(false), [location.pathname])

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-white/80 backdrop-blur-sm'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <img src={logo} alt="Logo" className="h-8 w-8" />
          <span className="font-semibold text-text hidden sm:block text-sm">
            Cristina Núñez
          </span>
        </Link>

        <ul className="hidden md:flex gap-7 text-sm font-medium">
          {NAV_LINKS.map(({ label, to }) => (
            <li key={to}>
              <Link
                to={to}
                className={`transition-colors ${
                  location.pathname === to
                    ? 'text-gold font-semibold'
                    : 'text-muted hover:text-text'
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          className="md:hidden p-2 text-text rounded-lg hover:bg-border transition"
          onClick={() => setOpen(o => !o)}
          aria-label="Menú"
        >
          {open ? <FaXmark size={20} /> : <FaBars size={20} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-border px-6 py-5 flex flex-col gap-4">
          {NAV_LINKS.map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              className={`text-sm font-medium transition-colors ${
                location.pathname === to ? 'text-gold' : 'text-muted hover:text-text'
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  )
}
```

- [ ] **Step 5: Write `src/components/Footer/Footer.jsx`**

```jsx
import { Link } from 'react-router-dom'
import { FaInstagram, FaFacebook, FaLinkedin } from 'react-icons/fa6'

export default function Footer() {
  return (
    <footer className="bg-surface border-t border-border mt-auto">
      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8 text-sm text-muted">
        <div>
          <p className="font-semibold text-text mb-2">Cristina Núñez Touceda</p>
          <p className="leading-relaxed">
            Terapeuta corporal · Coach educativa
          </p>
        </div>
        <div>
          <p className="font-semibold text-text mb-3">Legal</p>
          <ul className="space-y-2">
            <li><Link to="/aviso-legal" className="hover:text-gold transition-colors">Aviso legal</Link></li>
            <li><Link to="/privacidad" className="hover:text-gold transition-colors">Política de privacidad</Link></li>
            <li><Link to="/cookies" className="hover:text-gold transition-colors">Política de cookies</Link></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-text mb-3">Redes sociales</p>
          <div className="flex gap-4 mt-1">
            <a href="https://www.instagram.com/crisnuneztouceda/" target="_blank" rel="noreferrer"
               className="hover:text-gold transition-colors" aria-label="Instagram">
              <FaInstagram size={18} />
            </a>
            <a href="https://www.facebook.com/cristina.nuneztouceda" target="_blank" rel="noreferrer"
               className="hover:text-gold transition-colors" aria-label="Facebook">
              <FaFacebook size={18} />
            </a>
            <a href="https://www.linkedin.com/in/crisnuneztouceda/" target="_blank" rel="noreferrer"
               className="hover:text-gold transition-colors" aria-label="LinkedIn">
              <FaLinkedin size={18} />
            </a>
          </div>
        </div>
      </div>
      <div className="text-center text-xs text-muted pb-6 px-6">
        © {new Date().getFullYear()} Cristina Núñez Touceda. Todos los derechos reservados.
      </div>
    </footer>
  )
}
```

- [ ] **Step 6: Update `src/layout/Layout.jsx` with Navbar and Footer**

```jsx
import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar/Navbar'
import Footer from '../components/Footer/Footer'

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 pt-16">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
```

- [ ] **Step 7: Verify in browser**

```bash
npm run dev
```

Expected: Navbar with links appears at top (blur effect on scroll), Footer with legal links and social icons at bottom, gold color active on the current route link.

- [ ] **Step 8: Run all tests**

```bash
npm test
```

Expected: All 11 tests PASS (components have no tests; existing tests must not break).

- [ ] **Step 9: Commit**

```bash
git add src/components/ src/layout/Layout.jsx
git commit -m "feat: add Navbar, Footer, TallerCard, Carousel, Button shared components"
```

---

### Task 6: Home page

**Files:**
- Modify: `src/pages/Home/Home.jsx` (replace stub)
- Create: `src/pages/Talleres/TallerDetalleModal.jsx` (needed by Home too)

**Interfaces:**
- Consumes: `useGetTalleres()`, `useGetCarousel()`, `Carousel`, `TallerCard`, `TallerDetalleModal`
- Produces: fully functional landing page

- [ ] **Step 1: Write `src/pages/Talleres/TallerDetalleModal.jsx`**

```jsx
import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaXmark } from 'react-icons/fa6'

export default function TallerDetalleModal({ taller, onClose }) {
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [onClose])

  const formatted = taller.date
    ? new Date(taller.date + 'T00:00:00').toLocaleDateString('es-ES', {
        weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
      })
    : null

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.2 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-surface rounded-2xl shadow-xl max-w-lg w-full overflow-hidden"
        >
          {taller.image && (
            <div className="aspect-video overflow-hidden">
              <img src={taller.image} alt={taller.name} className="w-full h-full object-cover" />
            </div>
          )}
          <div className="p-6">
            <div className="flex justify-between items-start gap-4 mb-3">
              <h2 className="text-2xl font-bold text-text">{taller.name}</h2>
              <button
                onClick={onClose}
                className="shrink-0 text-muted hover:text-text transition-colors"
                aria-label="Cerrar"
              >
                <FaXmark size={20} />
              </button>
            </div>
            {formatted && (
              <p className="text-xs font-semibold text-gold uppercase tracking-wide mb-4">{formatted}</p>
            )}
            <p className="text-muted text-sm leading-relaxed mb-3">{taller.description}</p>
            {taller.text && (
              <p className="text-text text-sm leading-relaxed whitespace-pre-line">{taller.text}</p>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
```

- [ ] **Step 2: Write `src/pages/Home/Home.jsx`**

```jsx
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Carousel from '../../components/Carousel/Carousel'
import TallerCard from '../../components/TallerCard/TallerCard'
import TallerDetalleModal from '../Talleres/TallerDetalleModal'
import { useGetTalleres } from '../../services/talleres'
import { useGetCarousel } from '../../services/carousel'
import heroPic from '../../assets/main_page_pic1.jpg'
import p1 from '../../assets/Carousel/carousel_pic_1.jpg'
import p2 from '../../assets/Carousel/carousel_pic_2.jpg'
import p3 from '../../assets/Carousel/carousel_pic_3.jpg'
import p4 from '../../assets/Carousel/carousel_pic_4.jpg'

const STATIC_CAROUSEL = [p1, p2, p3, p4]

function toDate(str) {
  const [y, m, d] = str.split('-').map(Number)
  return new Date(y, m - 1, d)
}

export default function Home() {
  const { data: talleres } = useGetTalleres()
  const { data: carouselData } = useGetCarousel()
  const [selected, setSelected] = useState(null)

  const carouselImages =
    carouselData?.length > 0 ? carouselData.map(c => c.image) : STATIC_CAROUSEL

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const cercanos = talleres
    ? [...talleres]
        .filter(t => t.date)
        .sort((a, b) => Math.abs(toDate(a.date) - today) - Math.abs(toDate(b.date) - today))
        .slice(0, 3)
        .sort((a, b) => toDate(a.date) - toDate(b.date))
    : []

  return (
    <>
      {/* Hero */}
      <section className="relative h-[90vh] flex items-center justify-center overflow-hidden">
        <img
          src={heroPic}
          alt="Cristina Núñez Touceda"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="relative z-10 text-center px-6"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white drop-shadow-lg mb-4">
            Cristina Núñez Touceda
          </h1>
          <p className="text-gold text-lg sm:text-xl font-medium drop-shadow mb-8">
            Terapeuta corporal · Coach educativa
          </p>
          <Link
            to="/sobremi"
            className="inline-flex items-center gap-2 bg-gold hover:bg-gold-hover text-white font-semibold px-8 py-3 rounded-full transition-colors duration-200"
          >
            Conoce más sobre mí
          </Link>
        </motion.div>
      </section>

      <div className="max-w-5xl mx-auto px-6 py-20 flex flex-col gap-20">

        {/* Bienvenida */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-2xl mx-auto"
        >
          <h2 className="text-3xl font-bold text-gold mb-5">Bienvenida</h2>
          <p className="text-muted text-lg leading-relaxed">
            Soy Cris, terapeuta corporal y coach educativa. Acompaño a personas,
            estudiantes y familias en sus procesos de cambio hacia el bienestar,
            el aprendizaje y la autonomía.
          </p>
          <Link
            to="/sobremi"
            className="inline-block mt-7 border border-gold text-gold hover:bg-gold hover:text-white font-medium px-6 py-2 rounded-full transition-colors duration-200"
          >
            Conoce más sobre mí
          </Link>
        </motion.section>

        {/* Carrusel */}
        <motion.section
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Carousel images={carouselImages} />
        </motion.section>

        {/* Próximos talleres */}
        {cercanos.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="text-2xl font-bold text-gold mb-8 text-center">
              Próximos talleres
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {cercanos.map(taller => (
                <div
                  key={taller.id}
                  onClick={() => setSelected(taller)}
                  className="cursor-pointer"
                >
                  <TallerCard
                    title={taller.name}
                    description={taller.description}
                    image={taller.image}
                    date={taller.date}
                  />
                </div>
              ))}
            </div>
            <div className="text-center mt-8">
              <Link
                to="/talleres"
                className="inline-flex bg-gold hover:bg-gold-hover text-white font-semibold px-8 py-3 rounded-full transition-colors duration-200"
              >
                Ver todos los talleres
              </Link>
            </div>
          </motion.section>
        )}
      </div>

      {selected && (
        <TallerDetalleModal taller={selected} onClose={() => setSelected(null)} />
      )}
    </>
  )
}
```

- [ ] **Step 3: Verify in browser**

```bash
npm run dev
```

Expected: Landing page shows hero image with name and subtitle, bienvenida card, carousel with navigation arrows and dots, upcoming talleres grid (if API running) or empty section. All sections animate in on scroll.

- [ ] **Step 4: Commit**

```bash
git add src/pages/Home/ src/pages/Talleres/TallerDetalleModal.jsx
git commit -m "feat: implement Home page with hero, carousel and upcoming talleres"
```

---

### Task 7: Sobre Mí page

**Files:**
- Modify: `src/pages/SobreMi/SobreMi.jsx` (replace stub)

**Interfaces:**
- Consumes: `about_me_pic1.jpg` asset

- [ ] **Step 1: Write `src/pages/SobreMi/SobreMi.jsx`**

```jsx
import { motion } from 'framer-motion'
import aboutPic from '../../assets/about_me_pic1.jpg'

const BLOQUES = [
  {
    icono: '📚',
    titulo: 'Acompañamiento educativo',
    texto:
      'Acompaño a niños, adolescentes y opositores en sus procesos de aprendizaje desde una mirada integral y respetuosa. A través del programa Estudiar con Sentido, ayudo a transformar la experiencia de estudio en un proceso consciente, motivador y alineado con las necesidades reales de cada estudiante.',
  },
  {
    icono: '👨‍👩‍👧',
    titulo: 'Familias y cuidadores',
    texto:
      'También acompaño a familias y cuidadores que desean educar desde el respeto, fomentando la autonomía y la comunicación.',
  },
  {
    icono: '🌿',
    titulo: 'Cuerpo, movimiento y juego',
    texto:
      'Como facilitadora del Sistema Ludocorporal (Juego Corporal Expresivo y Meditación de la Risa) y Terapia Corporal Evolutiva, integro el cuerpo, el movimiento y el juego como herramientas fundamentales para el autoconocimiento, la regulación emocional y el bienestar.',
  },
]

export default function SobreMi() {
  return (
    <div className="pb-20">
      {/* Hero */}
      <section className="relative h-72 sm:h-96 overflow-hidden">
        <img src={aboutPic} alt="Cristina Núñez Touceda" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent flex flex-col items-center justify-end px-4 pb-10 text-center">
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-4xl font-bold text-white drop-shadow-lg"
          >
            Sobre mí
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="text-gold text-lg font-medium mt-1 drop-shadow"
          >
            Cristina Núñez Touceda
          </motion.p>
        </div>
      </section>

      {/* Intro */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto text-center px-6 py-12"
      >
        <p className="text-muted text-lg leading-relaxed">
          Acompaño personas en sus procesos de cambio y aprendizaje desde una mirada
          integral, respetuosa y centrada en cada individuo. Mi trabajo une el
          acompañamiento educativo, el trabajo con familias y la terapia corporal.
        </p>
      </motion.div>

      {/* Bloques de servicios */}
      <div className="max-w-5xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-6">
        {BLOQUES.map((bloque, i) => (
          <motion.div
            key={bloque.titulo}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            className="bg-surface rounded-2xl shadow-sm border border-border p-8 flex flex-col items-center text-center"
          >
            <span className="text-5xl mb-5">{bloque.icono}</span>
            <h2 className="text-base font-bold text-gold mb-3">{bloque.titulo}</h2>
            <p className="text-muted leading-relaxed text-sm">{bloque.texto}</p>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Verify in browser** — navigate to `/sobremi`; hero photo with gradient, intro text, 3 service cards visible.

- [ ] **Step 3: Commit**

```bash
git add src/pages/SobreMi/
git commit -m "feat: implement Sobre Mí page"
```

---

### Task 8: ECS page

**Files:**
- Modify: `src/pages/ECS/ECS.jsx` (replace stub)

**Interfaces:**
- Consumes: `ecs_page_pic1.jpg` asset

- [ ] **Step 1: Write `src/pages/ECS/ECS.jsx`**

```jsx
import { useState } from 'react'
import { motion } from 'framer-motion'
import ecsPic from '../../assets/ecs_page_pic1.jpg'

const AREAS = [
  {
    id: 1,
    titulo: 'Planificación',
    items: ['Organiza tu tiempo y tus actividades', 'Mejora tu concentración y productividad'],
  },
  {
    id: 2,
    titulo: 'Contenidos',
    items: ['Estrategias activas de estudio', 'Aprendizaje significativo', 'Repasa poco y recuerda mejor'],
  },
  {
    id: 3,
    titulo: 'Motivación',
    items: [
      'Siéntete orgulloso de tu trabajo sin depender de otras personas',
      'La gestión emocional está presente durante todo el proceso',
    ],
  },
]

export default function ECS() {
  const [open, setOpen] = useState(null)
  const toggle = (id) => setOpen(o => o === id ? null : id)

  return (
    <div className="max-w-5xl mx-auto px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-surface rounded-2xl shadow-sm border border-border overflow-hidden flex flex-col md:flex-row gap-0"
      >
        {/* Texto */}
        <div className="flex-1 p-8 md:p-10">
          <h1 className="text-2xl font-bold text-gold mb-6">Estudiar con Sentido</h1>
          <p className="text-muted leading-relaxed mb-4">
            Acompaño a estudiantes de todas las edades, ofreciendo recursos prácticos y
            personalizados con el objetivo de optimizar el proceso de estudio, mejorar la
            motivación, conseguir mayor autonomía y productividad y alcanzar mejores resultados.
          </p>
          <p className="text-muted leading-relaxed mb-6">
            Estudiar con Sentido es un programa personalizado, con una estructura que se adapta a
            cada estudiante y sus circunstancias, por eso trabajamos en sesiones individuales de
            una hora a la semana.
          </p>
          <p className="text-text font-medium mb-4">Seguimos 3 áreas de trabajo:</p>

          <div className="space-y-3 mb-8">
            {AREAS.map(area => (
              <div key={area.id} className="border border-border rounded-xl overflow-hidden">
                <button
                  onClick={() => toggle(area.id)}
                  className="w-full flex items-center justify-between px-5 py-3 bg-gold/10 hover:bg-gold/20 transition text-left"
                >
                  <span className="font-semibold text-text text-sm">{area.titulo}</span>
                  <span className="text-gold font-bold text-lg">{open === area.id ? '−' : '+'}</span>
                </button>
                {open === area.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    transition={{ duration: 0.2 }}
                    className="px-5 py-4 bg-surface"
                  >
                    <ul className="list-disc pl-4 space-y-1.5 text-muted text-sm">
                      {area.items.map(item => <li key={item}>{item}</li>)}
                    </ul>
                  </motion.div>
                )}
              </div>
            ))}
          </div>

          <button
            onClick={() => window.open('https://www.estudiarconsentido.com', '_blank')}
            className="w-full bg-gold hover:bg-gold-hover text-white font-semibold py-3 rounded-xl transition-colors duration-200"
          >
            Saber más…
          </button>
        </div>

        {/* Imagen */}
        <div className="md:w-80 lg:w-96 shrink-0">
          <img
            src={ecsPic}
            alt="Estudiar con Sentido"
            className="w-full h-64 md:h-full object-cover"
          />
        </div>
      </motion.div>
    </div>
  )
}
```

- [ ] **Step 2: Verify in browser** — navigate to `/ecs`; card with text + accordion + image visible.

- [ ] **Step 3: Commit**

```bash
git add src/pages/ECS/
git commit -m "feat: implement ECS (Estudiar con Sentido) page"
```

---

### Task 9: Talleres page

**Files:**
- Modify: `src/pages/Talleres/Talleres.jsx` (replace stub)
- `src/pages/Talleres/TallerDetalleModal.jsx` already created in Task 6

**Interfaces:**
- Consumes: `useGetTalleres()`, `TallerCard`, `TallerDetalleModal`

- [ ] **Step 1: Write `src/pages/Talleres/Talleres.jsx`**

```jsx
import { useState } from 'react'
import { motion } from 'framer-motion'
import TallerCard from '../../components/TallerCard/TallerCard'
import TallerDetalleModal from './TallerDetalleModal'
import { useGetTalleres } from '../../services/talleres'

export default function Talleres() {
  const { data: talleres, isLoading } = useGetTalleres()
  const [selected, setSelected] = useState(null)

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-bold text-gold mb-10 text-center"
      >
        Talleres
      </motion.h1>

      {isLoading && (
        <p className="text-center text-muted py-20">Cargando talleres…</p>
      )}

      {!isLoading && (!talleres || talleres.length === 0) && (
        <p className="text-center text-muted py-20">
          No hay talleres disponibles en este momento.
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {talleres?.map((taller, i) => (
          <motion.div
            key={taller.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05, duration: 0.4 }}
            onClick={() => setSelected(taller)}
            className="cursor-pointer"
          >
            <TallerCard
              title={taller.name}
              description={taller.description}
              image={taller.image}
              date={taller.date}
            />
          </motion.div>
        ))}
      </div>

      {selected && (
        <TallerDetalleModal taller={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  )
}
```

- [ ] **Step 2: Verify in browser** — navigate to `/talleres`; grid of cards, clicking a card opens the detail modal, Escape closes it.

- [ ] **Step 3: Commit**

```bash
git add src/pages/Talleres/Talleres.jsx
git commit -m "feat: implement Talleres list page with detail modal"
```

---

### Task 10: Contacto page

**Files:**
- Modify: `src/pages/Contacto/Contacto.jsx` (replace stub)

**Interfaces:**
- Consumes: `POST /api/contact/` with `{ nombre, email, mensaje }`

- [ ] **Step 1: Write `src/pages/Contacto/Contacto.jsx`**

```jsx
import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaEnvelope, FaPhone, FaInstagram, FaFacebook, FaLinkedin, FaLocationDot } from 'react-icons/fa6'
import { apiFetch } from '../../services/api'

export default function Contacto() {
  const [form, setForm] = useState({ nombre: '', email: '', mensaje: '' })
  const [estado, setEstado] = useState(null) // null | 'enviando' | 'ok' | 'error'
  const [errorMsg, setErrorMsg] = useState('')

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setEstado('enviando')
    setErrorMsg('')
    try {
      await apiFetch('/api/contact/', { method: 'POST', body: JSON.stringify(form) })
      setEstado('ok')
      setForm({ nombre: '', email: '', mensaje: '' })
    } catch {
      setErrorMsg('No se pudo enviar el mensaje. Inténtalo de nuevo.')
      setEstado('error')
    }
  }

  const inputClass = 'w-full border border-border rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition'

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <motion.h1
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-3xl font-bold text-gold mb-10 text-center"
      >
        Contacto
      </motion.h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Info */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col gap-6"
        >
          <p className="text-muted leading-relaxed">
            Gracias por tu interés en ponerte en contacto conmigo. Estaré encantada de
            escucharte, resolver tus dudas o acompañarte en tu proceso.
          </p>

          <div className="space-y-3 text-sm text-muted">
            <a href="mailto:info@crisnuneztouceda.com"
               className="flex items-center gap-3 hover:text-gold transition-colors">
              <FaEnvelope className="text-gold shrink-0" /> info@crisnuneztouceda.com
            </a>
            <a href="tel:+34623123049"
               className="flex items-center gap-3 hover:text-gold transition-colors">
              <FaPhone className="text-gold shrink-0" /> +34 623 123 049
            </a>
            <a href="https://www.linkedin.com/in/crisnuneztouceda/" target="_blank" rel="noreferrer"
               className="flex items-center gap-3 hover:text-gold transition-colors">
              <FaLinkedin className="text-gold shrink-0" /> LinkedIn
            </a>
            <a href="https://www.instagram.com/crisnuneztouceda/" target="_blank" rel="noreferrer"
               className="flex items-center gap-3 hover:text-gold transition-colors">
              <FaInstagram className="text-gold shrink-0" /> Instagram
            </a>
            <a href="https://www.facebook.com/cristina.nuneztouceda" target="_blank" rel="noreferrer"
               className="flex items-center gap-3 hover:text-gold transition-colors">
              <FaFacebook className="text-gold shrink-0" /> Facebook
            </a>
          </div>

          <div className="text-sm text-muted space-y-2">
            <p className="font-semibold text-text flex items-center gap-2">
              <FaLocationDot className="text-gold" /> Dónde encontrarme
            </p>
            <p>Cangas: Rúa Andalucía, 10, Espazo Trebella, Cangas do Morrazo</p>
            <p>Caldas de Reis: Rúa José Salgado 41, 1F, Caldas de Reis</p>
          </div>
        </motion.div>

        {/* Formulario */}
        <motion.form
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          onSubmit={handleSubmit}
          className="bg-surface rounded-2xl border border-border p-6 flex flex-col gap-5"
        >
          <div>
            <label className="block text-sm font-medium text-text mb-1.5">Nombre</label>
            <input type="text" value={form.nombre} onChange={set('nombre')}
                   placeholder="Tu nombre" required className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-text mb-1.5">Correo electrónico</label>
            <input type="email" value={form.email} onChange={set('email')}
                   placeholder="tu@correo.com" required className={inputClass} />
          </div>
          <div>
            <label className="block text-sm font-medium text-text mb-1.5">Mensaje</label>
            <textarea rows={5} value={form.mensaje} onChange={set('mensaje')}
                      placeholder="Tu mensaje" required
                      className={`${inputClass} resize-none`} />
          </div>

          {estado === 'ok' && (
            <p className="text-green-600 text-sm font-medium text-center">
              ✓ Mensaje enviado correctamente. ¡Gracias!
            </p>
          )}
          {estado === 'error' && (
            <p className="text-red-500 text-sm text-center">{errorMsg}</p>
          )}

          <button
            type="submit"
            disabled={estado === 'enviando'}
            className="bg-gold hover:bg-gold-hover disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors duration-200"
          >
            {estado === 'enviando' ? 'Enviando…' : 'Enviar mensaje'}
          </button>
        </motion.form>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Verify in browser** — navigate to `/contacto`; two-column layout, form submits (check Network tab that POST hits `/api/contact/`).

- [ ] **Step 3: Commit**

```bash
git add src/pages/Contacto/
git commit -m "feat: implement Contacto page with form and contact info"
```

---

### Task 11: Login page

**Files:**
- Modify: `src/pages/Login/Login.jsx` (replace stub)

**Interfaces:**
- Consumes: `useLogin()`, `useAuth()`, `login_page_pic1.jpg`
- On success: redirect to `/admin`; already authenticated: redirect to `/admin`

- [ ] **Step 1: Write `src/pages/Login/Login.jsx`**

```jsx
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useLogin } from '../../services/auth'
import { useAuth } from '../../context/AuthContext'
import loginPic from '../../assets/login_page_pic1.jpg'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const { user, isLoading } = useAuth()
  const login = useLogin()

  useEffect(() => {
    if (!isLoading && user) navigate('/admin', { replace: true })
  }, [user, isLoading, navigate])

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      await login.mutateAsync(form)
      navigate('/admin', { replace: true })
    } catch {
      setError('Credenciales incorrectas. Inténtalo de nuevo.')
    }
  }

  const inputClass = 'w-full border border-border rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition'

  return (
    <div className="min-h-screen flex">
      {/* Imagen lateral */}
      <div className="hidden md:block md:w-1/2 relative">
        <img src={loginPic} alt="" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/30" />
      </div>

      {/* Formulario */}
      <div className="flex-1 flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-sm"
        >
          <h1 className="text-2xl font-bold text-text mb-2">Acceso</h1>
          <p className="text-muted text-sm mb-8">Área privada de administración</p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div>
              <label className="block text-sm font-medium text-text mb-1.5">
                Correo electrónico
              </label>
              <input type="email" value={form.email} onChange={set('email')}
                     required autoComplete="email" className={inputClass} />
            </div>
            <div>
              <label className="block text-sm font-medium text-text mb-1.5">
                Contraseña
              </label>
              <input type="password" value={form.password} onChange={set('password')}
                     required autoComplete="current-password" className={inputClass} />
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button
              type="submit"
              disabled={login.isPending}
              className="bg-gold hover:bg-gold-hover disabled:opacity-60 text-white font-semibold py-3 rounded-xl transition-colors duration-200 mt-1"
            >
              {login.isPending ? 'Entrando…' : 'Entrar'}
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  )
}
```

- [ ] **Step 2: Verify in browser** — navigate to `/login`; split layout, form shown; with backend running submit with valid credentials redirects to `/admin`.

- [ ] **Step 3: Commit**

```bash
git add src/pages/Login/
git commit -m "feat: implement Login page with redirect on auth"
```

---

### Task 12: Admin page

**Files:**
- Modify: `src/pages/Admin/Admin.jsx` (replace stub)
- Create: `src/pages/Admin/TallerFormModal.jsx`

**Interfaces:**
- Consumes: `useGetTalleres`, `useCreateTaller`, `useUpdateTaller`, `useDeleteTaller`, `useUploadTallerImage`, `useGetCarousel`, `useUploadCarouselImage`, `useDeleteCarouselImage`, `useLogout`, `TallerCard`
- Produces: full CRUD for talleres and carousel management

- [ ] **Step 1: Write `src/pages/Admin/TallerFormModal.jsx`**

```jsx
import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaXmark, FaImage } from 'react-icons/fa6'
import { useCreateTaller, useUpdateTaller, useUploadTallerImage } from '../../services/talleres'

const EMPTY = { name: '', description: '', text: '', image: '', date: '' }

export default function TallerFormModal({ taller = null, isOpen, onClose }) {
  const [form, setForm] = useState(EMPTY)
  const [uploading, setUploading] = useState(false)
  const fileRef = useRef(null)
  const createTaller = useCreateTaller()
  const updateTaller = useUpdateTaller()
  const uploadImage = useUploadTallerImage()

  useEffect(() => {
    if (isOpen) {
      setForm(taller
        ? { name: taller.name, description: taller.description, text: taller.text ?? '', image: taller.image ?? '', date: taller.date ?? '' }
        : EMPTY
      )
    }
  }, [isOpen, taller])

  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', handler)
    return () => document.removeEventListener('keydown', handler)
  }, [onClose])

  const set = (field) => (e) => setForm(f => ({ ...f, [field]: e.target.value }))

  const handleImageUpload = async (e) => {
    const file = e.target.files[0]
    if (!file) return
    setUploading(true)
    const fd = new FormData()
    fd.append('image', file)
    try {
      const { url } = await uploadImage.mutateAsync(fd)
      setForm(f => ({ ...f, image: url }))
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const payload = {
      name: form.name,
      description: form.description,
      text: form.text,
      image: form.image || null,
      date: form.date || null,
    }
    try {
      if (taller) {
        await updateTaller.mutateAsync({ id: taller.id, data: payload })
      } else {
        await createTaller.mutateAsync(payload)
      }
      onClose()
    } catch (err) {
      console.error('Error guardando taller:', err)
    }
  }

  const isPending = createTaller.isPending || updateTaller.isPending

  const inputClass = 'w-full border border-border rounded-xl px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-gold/50 focus:border-gold transition'

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-surface rounded-2xl shadow-xl w-full max-w-lg overflow-y-auto max-h-[90vh]"
          >
            <div className="flex justify-between items-center px-6 py-4 border-b border-border">
              <h2 className="font-bold text-text">
                {taller ? 'Editar taller' : 'Nuevo taller'}
              </h2>
              <button onClick={onClose} className="text-muted hover:text-text transition-colors">
                <FaXmark size={18} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 flex flex-col gap-5">
              <div>
                <label className="block text-sm font-medium text-text mb-1.5">Nombre</label>
                <input type="text" value={form.name} onChange={set('name')} required className={inputClass} />
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-1.5">Descripción corta</label>
                <input type="text" value={form.description} onChange={set('description')} required maxLength={255} className={inputClass} />
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-1.5">Texto completo</label>
                <textarea rows={4} value={form.text} onChange={set('text')} className={`${inputClass} resize-none`} />
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-1.5">Fecha</label>
                <input type="date" value={form.date} onChange={set('date')} className={inputClass} />
              </div>
              <div>
                <label className="block text-sm font-medium text-text mb-1.5">Imagen</label>
                {form.image && (
                  <div className="mb-2 rounded-xl overflow-hidden aspect-video bg-border">
                    <img src={form.image} alt="" className="w-full h-full object-cover" />
                  </div>
                )}
                <div className="flex gap-2 items-center">
                  <input type="text" value={form.image} onChange={set('image')}
                         placeholder="URL de imagen" className={`${inputClass} flex-1`} />
                  <button type="button" onClick={() => fileRef.current?.click()}
                          disabled={uploading}
                          className="shrink-0 flex items-center gap-1.5 border border-gold text-gold hover:bg-gold hover:text-white px-3 py-2.5 rounded-xl text-sm font-medium transition disabled:opacity-50">
                    <FaImage size={13} />
                    {uploading ? 'Subiendo…' : 'Subir'}
                  </button>
                  <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={handleImageUpload} />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={onClose}
                        className="flex-1 border border-border text-muted hover:text-text py-2.5 rounded-xl text-sm font-medium transition">
                  Cancelar
                </button>
                <button type="submit" disabled={isPending}
                        className="flex-1 bg-gold hover:bg-gold-hover disabled:opacity-60 text-white font-semibold py-2.5 rounded-xl text-sm transition">
                  {isPending ? 'Guardando…' : (taller ? 'Guardar cambios' : 'Crear taller')}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
```

- [ ] **Step 2: Write `src/pages/Admin/Admin.jsx`**

```jsx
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
```

- [ ] **Step 3: Verify in browser** — log in, navigate to `/admin`; talleres grid with edit/delete, carousel grid with upload/delete, all mutations update the UI immediately via cache invalidation.

- [ ] **Step 4: Commit**

```bash
git add src/pages/Admin/
git commit -m "feat: implement Admin panel with taller CRUD and carousel management"
```

---

### Task 13: Legal pages + copy assets

**Files:**
- Modify: `src/pages/Legal/AvisoLegal.jsx`, `src/pages/Legal/PoliticaPrivacidad.jsx`, `src/pages/Legal/PoliticaCookies.jsx`
- Copy: static image assets from the original project

**Interfaces:**
- Produces: readable legal pages; all static images available for components

- [ ] **Step 1: Copy static assets**

```bash
cp -r /home/andres/Code/Proxecto/proxecto-front/src/assets/. /home/andres/Code/web-cris/src/assets/
cp /home/andres/Code/Proxecto/proxecto-front/public/favicon.svg /home/andres/Code/web-cris/public/
```

- [ ] **Step 2: Write `src/pages/Legal/AvisoLegal.jsx`**

```jsx
export default function AvisoLegal() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-gold mb-8">Aviso Legal</h1>
      <div className="prose prose-sm text-muted space-y-5 leading-relaxed">
        <p>
          En cumplimiento con el deber de información recogido en el artículo 10 de la Ley 34/2002,
          de 11 de julio, de Servicios de la Sociedad de la Información y del Comercio Electrónico,
          a continuación se facilitan los datos de identificación del titular de este sitio web.
        </p>
        <p><strong>Titular:</strong> Cristina Núñez Touceda</p>
        <p><strong>Contacto:</strong> info@crisnuneztouceda.com</p>
        <p>
          El usuario se compromete a hacer un uso adecuado de los contenidos y servicios que se
          ofrecen a través de este sitio web, con sujeción a la Ley, a la moral y al orden público.
        </p>
        <p>
          El titular se reserva el derecho a realizar cambios en el sitio web sin previo aviso,
          pudiendo cambiar, suprimir o añadir tanto los contenidos y servicios que se presten a
          través del mismo como la forma en que éstos aparezcan.
        </p>
      </div>
    </div>
  )
}
```

- [ ] **Step 3: Write `src/pages/Legal/PoliticaPrivacidad.jsx`**

```jsx
export default function PoliticaPrivacidad() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-gold mb-8">Política de Privacidad</h1>
      <div className="text-muted space-y-5 leading-relaxed text-sm">
        <p>
          En cumplimiento del Reglamento (UE) 2016/679 (RGPD) y la Ley Orgánica 3/2018
          (LOPDGDD), se informa que los datos personales facilitados a través del formulario
          de contacto son tratados por Cristina Núñez Touceda con la finalidad de responder
          a las consultas recibidas.
        </p>
        <p>
          <strong>Responsable del tratamiento:</strong> Cristina Núñez Touceda<br />
          <strong>Finalidad:</strong> Gestión de consultas y comunicaciones<br />
          <strong>Legitimación:</strong> Consentimiento del interesado<br />
          <strong>Destinatarios:</strong> No se cederán datos a terceros salvo obligación legal<br />
          <strong>Derechos:</strong> Puede ejercer sus derechos de acceso, rectificación, supresión
          y portabilidad dirigiéndose a info@crisnuneztouceda.com
        </p>
        <p>
          Los datos se conservarán el tiempo necesario para la prestación del servicio solicitado
          y en cumplimiento de las obligaciones legales aplicables.
        </p>
      </div>
    </div>
  )
}
```

- [ ] **Step 4: Write `src/pages/Legal/PoliticaCookies.jsx`**

```jsx
export default function PoliticaCookies() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="text-3xl font-bold text-gold mb-8">Política de Cookies</h1>
      <div className="text-muted space-y-5 leading-relaxed text-sm">
        <p>
          Este sitio web utiliza cookies técnicas necesarias para su funcionamiento. Las cookies
          son pequeños archivos de texto que se almacenan en su dispositivo cuando visita una
          página web.
        </p>
        <h2 className="text-base font-semibold text-text">Tipos de cookies utilizadas</h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Cookies de sesión (csrftoken, sessionid):</strong> utilizadas por el servidor
            para mantener la sesión del usuario autenticado y proteger contra ataques CSRF.
            Son cookies técnicas necesarias y no requieren consentimiento.
          </li>
        </ul>
        <p>
          Puede configurar su navegador para bloquear o eliminar cookies, aunque esto puede
          afectar al funcionamiento de algunas partes del sitio.
        </p>
        <p>
          Para más información sobre cómo gestionar cookies, consulte la documentación de
          su navegador.
        </p>
      </div>
    </div>
  )
}
```

- [ ] **Step 5: Verify all pages in browser**

```bash
npm run dev
```

Navigate to `/aviso-legal`, `/privacidad`, `/cookies` — readable text pages with correct heading color. Navigate to `/` — hero image, carousel images, and about page photo all load.

- [ ] **Step 6: Run all tests**

```bash
npm test
```

Expected: All 11 tests PASS.

- [ ] **Step 7: Commit**

```bash
git add src/pages/Legal/ src/assets/ public/
git commit -m "feat: add legal pages and copy static assets from original project"
```

---

## Done

At this point the application is complete. All public and private pages are implemented, all API endpoints connected, and the design system (gold accent, warm off-white bg, Inter font, blur navbar) is applied consistently throughout.

To run against the existing backend:
1. Start the Django backend: `cd /home/andres/Code/Proxecto/proxecto-back && python manage.py runserver`
2. Set `VITE_API_BASE_URL=http://localhost:8000` in `.env`
3. `npm run dev` in `web-cris`
