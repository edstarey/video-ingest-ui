import React, { createContext, useContext, useEffect, useState } from 'react'
import { User, AuthState, LoginCredentials } from '@types/index'
import { authService } from '@services/index'

interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>
  logout: () => Promise<void>
  refreshUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

interface AuthProviderProps {
  children: React.ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    token: null,
    isAuthenticated: false,
    isLoading: true,
  })

  // Initialize auth state from localStorage
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const token = authService.getStoredToken()
        const user = authService.getStoredUser()

        if (token && user) {
          // Verify token is still valid by fetching user profile
          try {
            const currentUser = await authService.getProfile()
            setAuthState({
              user: currentUser,
              token,
              isAuthenticated: true,
              isLoading: false,
            })
          } catch (error) {
            // Token is invalid, clear auth data
            authService.clearAuthData()
            setAuthState({
              user: null,
              token: null,
              isAuthenticated: false,
              isLoading: false,
            })
          }
        } else {
          setAuthState({
            user: null,
            token: null,
            isAuthenticated: false,
            isLoading: false,
          })
        }
      } catch (error) {
        console.error('Auth initialization error:', error)
        setAuthState({
          user: null,
          token: null,
          isAuthenticated: false,
          isLoading: false,
        })
      }
    }

    initializeAuth()
  }, [])

  const login = async (credentials: LoginCredentials) => {
    try {
      const authResponse = await authService.login(credentials)
      setAuthState({
        user: authResponse.user,
        token: authResponse.token,
        isAuthenticated: true,
        isLoading: false,
      })
    } catch (error) {
      setAuthState(prev => ({
        ...prev,
        isLoading: false,
      }))
      throw error
    }
  }

  const logout = async () => {
    try {
      await authService.logout()
    } catch (error) {
      console.error('Logout error:', error)
    } finally {
      setAuthState({
        user: null,
        token: null,
        isAuthenticated: false,
        isLoading: false,
      })
    }
  }

  const refreshUser = async () => {
    try {
      const user = await authService.getProfile()
      setAuthState(prev => ({
        ...prev,
        user,
      }))
    } catch (error) {
      console.error('Refresh user error:', error)
      // If refresh fails, logout user
      await logout()
    }
  }

  const contextValue: AuthContextType = {
    ...authState,
    login,
    logout,
    refreshUser,
  }

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export default AuthProvider
