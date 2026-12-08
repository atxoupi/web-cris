import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import ProtectedRoute from './components/ProtectedRoute/ProtectedRoute'
import Layout from './layout/Layout'
import Home from './pages/Home/Home'
import SobreMi from './pages/SobreMi/SobreMi'
import ECS from './pages/ECS/ECS'
import Estudiantes from './pages/ECS/Estudiantes'
import Opositores from './pages/ECS/Opositores'
import Familias from './pages/ECS/Familias'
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
              <Route path="ecs/estudiantes" element={<Estudiantes />} />
              <Route path="ecs/opositores" element={<Opositores />} />
              <Route path="ecs/familias" element={<Familias />} />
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
