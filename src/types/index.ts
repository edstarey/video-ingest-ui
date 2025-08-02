// User types
export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  createdAt: string
  updatedAt: string
}

// Authentication types
export interface LoginCredentials {
  email: string
  password: string
}

export interface AuthResponse {
  user: User
  token: string
  refreshToken: string
}

export interface AuthState {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
}

// Video types
export interface Video {
  id: string
  title: string
  description?: string
  filename: string
  originalName: string
  mimeType: string
  size: number
  duration?: number
  thumbnail?: string
  url: string
  status: VideoStatus
  uploadedBy: string
  createdAt: string
  updatedAt: string
}

export enum VideoStatus {
  UPLOADING = 'uploading',
  PROCESSING = 'processing',
  READY = 'ready',
  ERROR = 'error',
}

export interface VideoUploadProgress {
  videoId: string
  progress: number
  status: VideoStatus
  error?: string
}

// API types
export interface ApiResponse<T> {
  data: T
  message?: string
  success: boolean
}

export interface PaginatedResponse<T> {
  data: T[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export interface ApiError {
  message: string
  code?: string
  details?: Record<string, unknown>
}

// Upload types
export interface UploadFile {
  file: File
  id: string
  progress: number
  status: 'pending' | 'uploading' | 'success' | 'error'
  error?: string
}

// Filter and search types
export interface VideoFilters {
  search?: string
  status?: VideoStatus
  sortBy?: 'createdAt' | 'title' | 'size' | 'duration'
  sortOrder?: 'asc' | 'desc'
  page?: number
  limit?: number
}

// Component prop types
export interface BaseComponentProps {
  className?: string
  children?: React.ReactNode
}

// Form types
export interface FormFieldError {
  message: string
  type: string
}

export interface FormState<T> {
  values: T
  errors: Record<keyof T, FormFieldError | undefined>
  isSubmitting: boolean
  isValid: boolean
}
