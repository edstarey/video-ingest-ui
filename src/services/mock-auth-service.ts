import { LoginCredentials, AuthResponse, User } from '@types/index'

// Mock user data
const MOCK_USERS: User[] = [
  {
    id: '1',
    email: 'demo@example.com',
    name: 'Demo User',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    email: 'admin@example.com',
    name: 'Admin User',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=32&h=32&fit=crop&crop=face',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '3',
    email: 'test@example.com',
    name: 'Test User',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face',
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
  },
]

// Mock credentials (for demo purposes)
const VALID_CREDENTIALS = [
  { email: 'demo@example.com', password: 'demo123' },
  { email: 'admin@example.com', password: 'admin123' },
  { email: 'test@example.com', password: 'test123' },
]

export class MockAuthService {
  private delay(ms: number = 1000): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms))
  }

  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    // Simulate network delay
    await this.delay(800)

    // Check if credentials are valid
    const validCredential = VALID_CREDENTIALS.find(
      cred => cred.email === credentials.email && cred.password === credentials.password
    )

    if (!validCredential) {
      throw new Error('Invalid email or password')
    }

    // Find the user
    const user = MOCK_USERS.find(u => u.email === credentials.email)
    if (!user) {
      throw new Error('User not found')
    }

    // Generate mock tokens
    const token = `mock-jwt-token-${Date.now()}`
    const refreshToken = `mock-refresh-token-${Date.now()}`

    const authResponse: AuthResponse = {
      user,
      token,
      refreshToken,
    }

    // Store tokens in localStorage
    localStorage.setItem('auth_token', token)
    localStorage.setItem('refresh_token', refreshToken)
    localStorage.setItem('user', JSON.stringify(user))

    return authResponse
  }

  async logout(): Promise<void> {
    // Simulate network delay
    await this.delay(300)
    
    // Clear local storage
    this.clearAuthData()
  }

  async getProfile(): Promise<User> {
    // Simulate network delay
    await this.delay(500)

    const token = this.getStoredToken()
    if (!token) {
      throw new Error('No authentication token')
    }

    const user = this.getStoredUser()
    if (!user) {
      throw new Error('User not found')
    }

    return user
  }

  async refreshToken(): Promise<AuthResponse> {
    // Simulate network delay
    await this.delay(600)

    const refreshToken = localStorage.getItem('refresh_token')
    if (!refreshToken) {
      throw new Error('No refresh token available')
    }

    const user = this.getStoredUser()
    if (!user) {
      throw new Error('User not found')
    }

    // Generate new mock tokens
    const newToken = `mock-jwt-token-${Date.now()}`
    const newRefreshToken = `mock-refresh-token-${Date.now()}`

    const authResponse: AuthResponse = {
      user,
      token: newToken,
      refreshToken: newRefreshToken,
    }

    // Update tokens in localStorage
    localStorage.setItem('auth_token', newToken)
    localStorage.setItem('refresh_token', newRefreshToken)

    return authResponse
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

  // Helper method to get all available demo credentials
  getDemoCredentials() {
    return VALID_CREDENTIALS.map(cred => ({
      email: cred.email,
      password: cred.password,
      user: MOCK_USERS.find(u => u.email === cred.email)?.name || 'Unknown',
    }))
  }
}

export const mockAuthService = new MockAuthService()
export default mockAuthService
