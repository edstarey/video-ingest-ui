import { apiClient } from './api'
import { Video, VideoFilters, PaginatedResponse } from '@types/index'

export class VideoService {
  async getVideos(filters: VideoFilters = {}): Promise<PaginatedResponse<Video>> {
    const params = new URLSearchParams()
    
    if (filters.search) params.append('search', filters.search)
    if (filters.status) params.append('status', filters.status)
    if (filters.sortBy) params.append('sortBy', filters.sortBy)
    if (filters.sortOrder) params.append('sortOrder', filters.sortOrder)
    if (filters.page) params.append('page', filters.page.toString())
    if (filters.limit) params.append('limit', filters.limit.toString())

    const queryString = params.toString()
    const url = queryString ? `/api/videos?${queryString}` : '/api/videos'
    
    const response = await apiClient.get<PaginatedResponse<Video>>(url)
    return response.data
  }

  async getVideo(id: string): Promise<Video> {
    const response = await apiClient.get<Video>(`/api/videos/${id}`)
    return response.data
  }

  async uploadVideo(
    file: File,
    metadata: { title: string; description?: string },
    onProgress?: (progress: number) => void
  ): Promise<Video> {
    const formData = new FormData()
    formData.append('video', file)
    formData.append('title', metadata.title)
    if (metadata.description) {
      formData.append('description', metadata.description)
    }

    const response = await apiClient.upload<Video>(
      '/api/videos/upload',
      formData,
      onProgress
    )
    return response.data
  }

  async updateVideo(
    id: string,
    updates: { title?: string; description?: string }
  ): Promise<Video> {
    const response = await apiClient.patch<Video>(`/api/videos/${id}`, updates)
    return response.data
  }

  async deleteVideo(id: string): Promise<void> {
    await apiClient.delete(`/api/videos/${id}`)
  }

  async getVideoUrl(id: string): Promise<string> {
    const response = await apiClient.get<{ url: string }>(`/api/videos/${id}/url`)
    return response.data.url
  }

  async getThumbnailUrl(id: string): Promise<string> {
    const response = await apiClient.get<{ url: string }>(`/api/videos/${id}/thumbnail`)
    return response.data.url
  }

  // Helper method to validate video file
  validateVideoFile(file: File): { isValid: boolean; error?: string } {
    const maxSize = 500 * 1024 * 1024 // 500MB
    const allowedTypes = [
      'video/mp4',
      'video/mpeg',
      'video/quicktime',
      'video/x-msvideo',
      'video/webm',
    ]

    if (!allowedTypes.includes(file.type)) {
      return {
        isValid: false,
        error: 'Invalid file type. Please upload MP4, MPEG, MOV, AVI, or WebM files.',
      }
    }

    if (file.size > maxSize) {
      return {
        isValid: false,
        error: 'File size too large. Maximum size is 500MB.',
      }
    }

    return { isValid: true }
  }
}

export const videoService = new VideoService()
export default videoService
