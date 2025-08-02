import { apiClient } from './api'
import { LoginCredentials, AuthResponse, User } from '@types/index'

export class AuthService {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>('/api/auth/login', credentials)
    
    if (response.success && response.data) {
      // Store tokens in localStorage
      localStorage.setItem('auth_token', response.data.token)
      localStorage.setItem('refresh_token', response.data.refreshToken)
      localStorage.setItem('user', JSON.stringify(response.data.user))
    }
    
    return response.data
  }

  async logout(): Promise<void> {
    try {
      await apiClient.post('/api/auth/logout')
    } catch (error) {
      // Continue with logout even if API call fails
      console.warn('Logout API call failed:', error)
    } finally {
      // Always clear local storage
      this.clearAuthData()
    }
  }

  async getProfile(): Promise<User> {
    const response = await apiClient.get<User>('/api/auth/profile')
    
    if (response.success && response.data) {
      localStorage.setItem('user', JSON.stringify(response.data))
    }
    
    return response.data
  }

  async refreshToken(): Promise<AuthResponse> {
    const refreshToken = localStorage.getItem('refresh_token')
    
    if (!refreshToken) {
      throw new Error('No refresh token available')
    }

    const response = await apiClient.post<AuthResponse>('/api/auth/refresh', {
      refreshToken,
    })
    
    if (response.success && response.data) {
      localStorage.setItem('auth_token', response.data.token)
      localStorage.setItem('refresh_token', response.data.refreshToken)
      localStorage.setItem('user', JSON.stringify(response.data.user))
    }
    
    return response.data
  }

  getStoredToken(): string | null {
    return localStorage.getItem('auth_token')
  }

  getStoredUser(): User | null {
    const userStr = localStorage.getItem('user')
    if (!userStr) return null
    
    try {
      return JSON.parse(userStr)
    } catch {
      return null
    }
  }

  isAuthenticated(): boolean {
    const token = this.getStoredToken()
    const user = this.getStoredUser()
    return !!(token && user)
  }

  clearAuthData(): void {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('user')
  }
}

export const authService = new AuthService()
export default authService
