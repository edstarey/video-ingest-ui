import { Video, VideoFilters, PaginatedResponse, VideoStatus } from '@types/index'

// Mock video data
const MOCK_VIDEOS: Video[] = [
  {
    id: '1',
    title: 'Introduction to React',
    description: 'A comprehensive guide to getting started with React development',
    filename: 'react-intro.mp4',
    originalName: 'React Introduction Tutorial.mp4',
    mimeType: 'video/mp4',
    size: 45678912, // ~43.5 MB
    duration: 1245, // 20:45
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=320&h=180&fit=crop',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    status: VideoStatus.READY,
    uploadedBy: '1',
    createdAt: '2024-01-15T10:30:00Z',
    updatedAt: '2024-01-15T10:35:00Z',
  },
  {
    id: '2',
    title: 'Advanced TypeScript Patterns',
    description: 'Deep dive into advanced TypeScript patterns and best practices',
    filename: 'typescript-advanced.mp4',
    originalName: 'TypeScript Advanced Patterns.mp4',
    mimeType: 'video/mp4',
    size: 78234567, // ~74.6 MB
    duration: 2134, // 35:34
    thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=320&h=180&fit=crop',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    status: VideoStatus.READY,
    uploadedBy: '1',
    createdAt: '2024-01-14T14:20:00Z',
    updatedAt: '2024-01-14T14:25:00Z',
  },
  {
    id: '3',
    title: 'Building REST APIs',
    description: 'Learn how to build scalable REST APIs with Node.js and Express',
    filename: 'rest-api-tutorial.mp4',
    originalName: 'REST API Development Tutorial.mp4',
    mimeType: 'video/mp4',
    size: 92345678, // ~88.1 MB
    duration: 2856, // 47:36
    thumbnail: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=320&h=180&fit=crop',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    status: VideoStatus.PROCESSING,
    uploadedBy: '2',
    createdAt: '2024-01-13T09:15:00Z',
    updatedAt: '2024-01-13T09:20:00Z',
  },
  {
    id: '4',
    title: 'CSS Grid Layout Masterclass',
    description: 'Master CSS Grid layout with practical examples and real-world projects',
    filename: 'css-grid-masterclass.mp4',
    originalName: 'CSS Grid Layout Complete Guide.mp4',
    mimeType: 'video/mp4',
    size: 67891234, // ~64.7 MB
    duration: 1987, // 33:07
    thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=320&h=180&fit=crop',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    status: VideoStatus.READY,
    uploadedBy: '3',
    createdAt: '2024-01-12T16:45:00Z',
    updatedAt: '2024-01-12T16:50:00Z',
  },
  {
    id: '5',
    title: 'Docker for Developers',
    description: 'Complete Docker tutorial for web developers',
    filename: 'docker-tutorial.mp4',
    originalName: 'Docker Complete Tutorial.mp4',
    mimeType: 'video/mp4',
    size: 123456789, // ~117.7 MB
    duration: 3421, // 57:01
    thumbnail: 'https://images.unsplash.com/photo-1605745341112-85968b19335b?w=320&h=180&fit=crop',
    url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    status: VideoStatus.UPLOADING,
    uploadedBy: '1',
    createdAt: '2024-01-11T11:30:00Z',
    updatedAt: '2024-01-11T11:35:00Z',
  },
]

export class MockVideoService {
  private delay(ms: number = 800): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms))
  }

  async getVideos(filters: VideoFilters = {}): Promise<PaginatedResponse<Video>> {
    // Simulate network delay
    await this.delay(600)

    let filteredVideos = [...MOCK_VIDEOS]

    // Apply search filter
    if (filters.search) {
      const searchTerm = filters.search.toLowerCase()
      filteredVideos = filteredVideos.filter(video =>
        video.title.toLowerCase().includes(searchTerm) ||
        video.description?.toLowerCase().includes(searchTerm)
      )
    }

    // Apply status filter
    if (filters.status) {
      filteredVideos = filteredVideos.filter(video => video.status === filters.status)
    }

    // Apply sorting
    if (filters.sortBy) {
      filteredVideos.sort((a, b) => {
        let aValue: any = a[filters.sortBy!]
        let bValue: any = b[filters.sortBy!]

        if (filters.sortBy === 'createdAt' || filters.sortBy === 'updatedAt') {
          aValue = new Date(aValue).getTime()
          bValue = new Date(bValue).getTime()
        }

        if (filters.sortOrder === 'desc') {
          return bValue > aValue ? 1 : -1
        }
        return aValue > bValue ? 1 : -1
      })
    }

    // Apply pagination
    const page = filters.page || 1
    const limit = filters.limit || 10
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedVideos = filteredVideos.slice(startIndex, endIndex)

    return {
      data: paginatedVideos,
      pagination: {
        page,
        limit,
        total: filteredVideos.length,
        totalPages: Math.ceil(filteredVideos.length / limit),
      },
    }
  }

  async getVideo(id: string): Promise<Video> {
    // Simulate network delay
    await this.delay(400)

    const video = MOCK_VIDEOS.find(v => v.id === id)
    if (!video) {
      throw new Error('Video not found')
    }

    return video
  }

  async uploadVideo(
    file: File,
    metadata: { title: string; description?: string },
    onProgress?: (progress: number) => void
  ): Promise<Video> {
    // Simulate upload progress
    if (onProgress) {
      for (let progress = 0; progress <= 100; progress += 10) {
        await this.delay(200)
        onProgress(progress)
      }
    }

    // Create new video object
    const newVideo: Video = {
      id: `${Date.now()}`,
      title: metadata.title,
      description: metadata.description,
      filename: file.name.replace(/\s+/g, '-').toLowerCase(),
      originalName: file.name,
      mimeType: file.type,
      size: file.size,
      duration: Math.floor(Math.random() * 3600), // Random duration
      thumbnail: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=320&h=180&fit=crop',
      url: URL.createObjectURL(file), // Create temporary URL for demo
      status: VideoStatus.READY,
      uploadedBy: '1', // Current user
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }

    // Add to mock data
    MOCK_VIDEOS.unshift(newVideo)

    return newVideo
  }

  async updateVideo(
    id: string,
    updates: { title?: string; description?: string }
  ): Promise<Video> {
    // Simulate network delay
    await this.delay(500)

    const videoIndex = MOCK_VIDEOS.findIndex(v => v.id === id)
    if (videoIndex === -1) {
      throw new Error('Video not found')
    }

    // Update video
    MOCK_VIDEOS[videoIndex] = {
      ...MOCK_VIDEOS[videoIndex],
      ...updates,
      updatedAt: new Date().toISOString(),
    }

    return MOCK_VIDEOS[videoIndex]
  }

  async deleteVideo(id: string): Promise<void> {
    // Simulate network delay
    await this.delay(400)

    const videoIndex = MOCK_VIDEOS.findIndex(v => v.id === id)
    if (videoIndex === -1) {
      throw new Error('Video not found')
    }

    // Remove video
    MOCK_VIDEOS.splice(videoIndex, 1)
  }

  async getVideoUrl(id: string): Promise<string> {
    // Simulate network delay
    await this.delay(300)

    const video = MOCK_VIDEOS.find(v => v.id === id)
    if (!video) {
      throw new Error('Video not found')
    }

    return video.url
  }

  async getThumbnailUrl(id: string): Promise<string> {
    // Simulate network delay
    await this.delay(200)

    const video = MOCK_VIDEOS.find(v => v.id === id)
    if (!video) {
      throw new Error('Video not found')
    }

    return video.thumbnail || 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=320&h=180&fit=crop'
  }

  // Helper method to validate video file (same as real service)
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

export const mockVideoService = new MockVideoService()
export default mockVideoService
