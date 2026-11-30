# Web Cris — Rediseño Frontend

## Contexto

Rediseño completo del frontend de la web de Cristina Núñez Touceda (terapeuta corporal y coach educativa). El proyecto original está en `Code/Proxecto` con backend Django + frontend React. Se rehace solo el frontend en `Code/web-cris`, reutilizando el backend Django existente sin modificaciones.

---

## Stack técnico

| Herramienta | Versión | Rol |
|---|---|---|
| Vite | ^7 | Bundler / dev server |
| React | ^19 | UI framework |
| Tailwind CSS | ^4 | Estilos |
| TanStack Query | ^5 | Fetching y caché de datos del API |
| React Router | ^7 | Enrutamiento |
| Framer Motion | ^12 | Animaciones |
| react-icons | ^5 | Iconos |

**Estado de autenticación:** `AuthContext` propio (sin Redux). En el mount verifica sesión activa llamando a `GET /api/auth/me/`. Sin Redux Toolkit ni RTK Query.

---

## Sistema visual

### Paleta de colores

| Token | Valor | Uso |
|---|---|---|
| `--color-bg` | `#faf9f7` | Fondo de página |
| `--color-surface` | `#ffffff` | Cards, modales, formularios |
| `--color-gold` | `#d4af37` | Acento principal (títulos, botones, bordes activos) |
| `--color-gold-hover` | `#b8962e` | Hover de elementos dorados |
| `--color-text` | `#1c1917` | Texto principal / headings |
| `--color-muted` | `#6b7280` | Texto secundario / descripciones |
| `--color-border` | `#e8e4de` | Bordes de cards y separadores |

### Tipografía

- Fuente: **Inter** (Google Fonts)
- Headings: `font-bold`, tamaños `text-3xl` a `text-5xl`
- Body: `text-base` / `text-lg`, `leading-relaxed`

### Patrones de UI

- Cards: `bg-white rounded-2xl shadow-sm border border-[#e8e4de]`
- Botón primario: `bg-[#d4af37] hover:bg-[#b8962e] text-white rounded-full px-6 py-2 font-semibold`
- Botón secundario: `border border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-white rounded-full px-6 py-2`
- Secciones: `py-20` mínimo, fondo `#faf9f7`
- Navbar: sticky, `backdrop-blur-md bg-white/80`, sombra sutil al hacer scroll
- Animaciones de entrada: `fade + slide-up` con Framer Motion, `duration: 0.5`, `y: 20`

---

## Estructura de proyecto

```
web-cris/
├── public/
├── src/
│   ├── assets/              # Imágenes estáticas
│   ├── components/
│   │   ├── Navbar/          # TopMenu con efecto blur al scroll
│   │   ├── Footer/          # Links legales + redes
│   │   ├── Carousel/        # Carrusel de imágenes con Framer Motion
│   │   ├── TallerCard/      # Tarjeta de taller (imagen, título, fecha, descripción)
│   │   ├── ProtectedRoute/  # Redirige a /login si no hay sesión
│   │   └── ui/              # Button, Badge, Modal (componentes genéricos)
│   ├── context/
│   │   └── AuthContext.jsx  # Estado de sesión (user, login, logout)
│   ├── layout/
│   │   └── Layout.jsx       # Navbar + <Outlet> + Footer
│   ├── pages/
│   │   ├── Home/            # Landing
│   │   ├── SobreMi/
│   │   ├── ECS/             # Estudiar con Sentido
│   │   ├── Talleres/        # Lista + modal detalle
│   │   ├── Contacto/
│   │   ├── Login/
│   │   ├── Admin/           # Panel privado (talleres + carrusel)
│   │   └── Legal/           # AvisoLegal, Privacidad, Cookies
│   ├── services/
│   │   ├── talleres.js      # useGetTalleres, useCreateTaller, useUpdateTaller, useDeleteTaller
│   │   ├── carousel.js      # useGetCarousel, useUploadCarousel, useDeleteCarousel
│   │   └── auth.js          # useMe, useLogin, useLogout
│   ├── App.jsx              # Router + QueryClientProvider + AuthProvider
│   └── main.jsx
├── index.html
├── vite.config.js
└── package.json
```

---

## Rutas

| Ruta | Componente | Acceso |
|---|---|---|
| `/` | `Home` | Público |
| `/sobremi` | `SobreMi` | Público |
| `/ecs` | `ECS` | Público |
| `/talleres` | `Talleres` | Público |
| `/contacto` | `Contacto` | Público |
| `/login` | `Login` | Público (redirige a /admin si ya autenticado) |
| `/admin` | `Admin` | Privado (ProtectedRoute) |
| `/aviso-legal` | `AvisoLegal` | Público |
| `/privacidad` | `PoliticaPrivacidad` | Público |
| `/cookies` | `PoliticaCookies` | Público |

---

## Páginas — detalle de contenido

### Landing (`/`)
1. **Hero** — imagen full-width con overlay gradiente, nombre "Cristina Núñez Touceda" y subtítulo centrados, botón "Conoce más" hacia /sobremi
2. **Bienvenida** — card con texto introductorio y link a /sobremi
3. **Carrusel** — carga imágenes del API (`GET /api/talleres/carousel/`); si está vacío usa 4 imágenes estáticas locales
4. **Próximos talleres** — los 3 talleres con fecha más próxima, en grid de cards; botón "Ver todos" hacia /talleres

### Sobre Mí (`/sobremi`)
- Hero con foto de perfil (full-width con overlay)
- Párrafo introductorio
- 3 cards de servicios: Acompañamiento educativo, Familias, Cuerpo/movimiento/juego

### ECS (`/ecs`)
- Hero/banner de sección
- Descripción del programa "Estudiar con Sentido"
- Acordeón con las 3 áreas: Planificación, Contenidos, Motivación
- Botón externo a estudiarconsentido.com

### Talleres (`/talleres`)
- Grid responsive de todas las TallerCards
- Al hacer click: modal con detalle completo (nombre, descripción, texto completo, imagen, fecha)

### Contacto (`/contacto`)
- Layout en dos columnas: info (email, teléfono, redes, dirección) + formulario
- El formulario hace `POST /api/contact/` con nombre, email, mensaje
- El backend Django envía el email (sin cambios)

### Login (`/login`)
- Formulario email + contraseña
- `POST /api/auth/login/`; en éxito redirige a `/admin`

### Admin (`/admin`) — privado
- **Gestión de talleres:** grid con TallerCards + botones Editar / Eliminar; modal para Crear y Editar
- **Gestión del carrusel:** grid de thumbnails con botón eliminar; botón "Añadir imagen" (upload de archivo)
- Botón logout en la cabecera

---

## Modelos de datos (sin cambios en el backend)

### TallerService
```
id, name, description (corta), text (larga), image (URL), date, created_at, updated_at
```

### CarouselImage
```
id, image (URL), order, created_at
```

---

## Autenticación

- Sesión cookie Django (sin JWT)
- `AuthContext` llama a `GET /api/auth/me/` en el mount para hidratar el estado
- `ProtectedRoute` comprueba `user !== null` antes de renderizar `/admin`
- Login: `POST /api/auth/login/` → Django session cookie
- Logout: `POST /api/auth/logout/`

---

## Conexión con el backend

- URL base del API configurada en `.env` como `VITE_API_BASE_URL`
- `credentials: 'include'` en todas las peticiones (sesión + CSRF)
- CSRF token leído de la cookie `csrftoken` y enviado en header `X-CSRFToken` en mutaciones
- TanStack Query gestiona caché e invalidación; no hay store global

---

## Lo que NO cambia

- Backend Django: modelos, views, URLs, auth — sin modificaciones
- Contenido textual (textos de Cris) — se migra tal cual del proyecto original
- Imágenes de assets estáticos — se copian de `proxecto-front/src/assets/`
