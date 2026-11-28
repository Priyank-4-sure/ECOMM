import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { authService } from '@services/auth'
import type { AuthState, User } from '../types/index'

interface AuthContextType extends AuthState {
  login: (phone: string, password: string) => Promise<void>
  signup: (phone: string, fullName: string, password: string, confirmPassword: string) => Promise<void>
  logout: () => Promise<void>
  isInitializing: boolean
  user: User | null
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: false,
  })
  const [isInitializing, setIsInitializing] = useState(true)

  // Check auth status on mount
  useEffect(() => {
    const checkAuth = async () => {
      const token = localStorage.getItem('access_token')
      if (token) {
        try {
          const user = await authService.getCurrentUser()
          if (user) {
            setState({
              user: user,
              isAuthenticated: true,
              isLoading: false,
            })
          }
        } catch {
          localStorage.removeItem('access_token')
          setState({
            user: null,
            isAuthenticated: false,
            isLoading: false,
          })
        }
      } else {
        setState({
          user: null,
          isAuthenticated: false,
          isLoading: false,
        })
      }
      setIsInitializing(false)
    }

    checkAuth()
  }, [])

  const login = async (phone: string, password: string) => {
    setState(prev => ({ ...prev, isLoading: true }))
    try {
      await authService.login(phone, password)
      const user = await authService.getCurrentUser()
      setState({
        user: user || null,
        isAuthenticated: !!user,
        isLoading: false,
      })
    } catch (error) {
      setState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
      })
      throw error
    }
  }

  const signup = async (phone: string, fullName: string, password: string, confirmPassword: string) => {
    setState(prev => ({ ...prev, isLoading: true }))
    try {
      await authService.signup(phone, fullName, password, confirmPassword)
      const user = await authService.getCurrentUser()
      setState({
        user: user || null,
        isAuthenticated: !!user,
        isLoading: false,
      })
    } catch (error) {
      setState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
      })
      throw error
    }
  }

  const logout = async () => {
    setState(prev => ({ ...prev, isLoading: true }))
    try {
      await authService.logout()
      setState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
      })
    } catch (error) {
      setState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
      })
      throw error
    }
  }

  return (
    <AuthContext.Provider value={{ ...state, login, signup, logout, isInitializing }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}
