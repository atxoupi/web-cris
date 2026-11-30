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
