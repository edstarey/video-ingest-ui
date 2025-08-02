// Configuration for development vs production
export const config = {
  // Enable mock services in development
  useMockServices: import.meta.env.DEV || import.meta.env.VITE_USE_MOCK_SERVICES === 'true',
  
  // API configuration
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL || 'https://api.video-ingest.com',
  
  // App configuration
  appTitle: import.meta.env.VITE_APP_TITLE || 'Video Ingest UI',
  appVersion: import.meta.env.VITE_APP_VERSION || '1.0.0',
  
  // Development settings
  isDevelopment: import.meta.env.DEV,
  isProduction: import.meta.env.PROD,
  
  // Feature flags
  features: {
    enableMockAuth: import.meta.env.DEV || import.meta.env.VITE_ENABLE_MOCK_AUTH === 'true',
    enableMockVideos: import.meta.env.DEV || import.meta.env.VITE_ENABLE_MOCK_VIDEOS === 'true',
    showDemoCredentials: import.meta.env.DEV,
  },
}

export default config
