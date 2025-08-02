import { config } from '@/config'

// Import real services
import { authService as realAuthService } from './auth-service'
import { videoService as realVideoService } from './video-service'

// Import mock services
import { mockAuthService } from './mock-auth-service'
import { mockVideoService } from './mock-video-service'

// Export the appropriate services based on configuration
export const authService = config.features.enableMockAuth 
  ? mockAuthService 
  : realAuthService

export const videoService = config.features.enableMockVideos 
  ? mockVideoService 
  : realVideoService

// Re-export API client for direct use when needed
export { apiClient } from './api'

// Export types for convenience
export type { 
  User, 
  Video, 
  LoginCredentials, 
  AuthResponse, 
  VideoFilters,
  PaginatedResponse 
} from '@types/index'

// Development helpers
export const isDevelopment = config.isDevelopment
export const isUsingMockServices = config.useMockServices

// Log which services are being used (development only)
if (config.isDevelopment) {
  console.log('🔧 Development Mode Active')
  console.log(`📡 Auth Service: ${config.features.enableMockAuth ? 'MOCK' : 'REAL'}`)
  console.log(`🎥 Video Service: ${config.features.enableMockVideos ? 'MOCK' : 'REAL'}`)
  
  if (config.features.enableMockAuth) {
    console.log('🔑 Demo Credentials Available:')
    console.log('   • demo@example.com / demo123')
    console.log('   • admin@example.com / admin123') 
    console.log('   • test@example.com / test123')
  }
}
