import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import App from './app'
import { AuthProvider } from '@/providers/auth-provider'

// Mock the auth service
jest.mock('@services/auth-service', () => ({
  authService: {
    getStoredToken: jest.fn(() => null),
    getStoredUser: jest.fn(() => null),
    isAuthenticated: jest.fn(() => false),
    clearAuthData: jest.fn(),
  },
}))

// Create a test wrapper component
function TestWrapper({ children }: { children: React.ReactNode }) {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  })

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          {children}
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  )
}

describe('App', () => {
  it('renders without crashing', () => {
    render(
      <TestWrapper>
        <App />
      </TestWrapper>
    )
    
    // Should redirect to login page when not authenticated
    expect(screen.getByText(/sign in to video ingest/i)).toBeInTheDocument()
  })

  it('shows login form when not authenticated', () => {
    render(
      <TestWrapper>
        <App />
      </TestWrapper>
    )
    
    expect(screen.getByLabelText(/email address/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/password/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /sign in/i })).toBeInTheDocument()
  })
})
