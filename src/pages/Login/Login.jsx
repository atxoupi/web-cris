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
              <label htmlFor="login-email" className="block text-sm font-medium text-text mb-1.5">
                Correo electrónico
              </label>
              <input id="login-email" type="email" value={form.email} onChange={set('email')}
                     required autoComplete="email" className={inputClass} />
            </div>
            <div>
              <label htmlFor="login-password" className="block text-sm font-medium text-text mb-1.5">
                Contraseña
              </label>
              <input id="login-password" type="password" value={form.password} onChange={set('password')}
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
