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
          <img src={logo} alt="Logo" className="h-16 w-16" />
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
