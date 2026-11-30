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
