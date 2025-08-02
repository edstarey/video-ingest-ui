import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { videoService } from '@services/index'
import { Video, VideoStatus } from '@types/index'
import { LoadingSpinner } from '@components/ui/loading-spinner'

export function VideoGalleryPage() {
  const [videos, setVideos] = useState<Video[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    loadVideos()
  }, [])

  const loadVideos = async () => {
    try {
      setLoading(true)
      const response = await videoService.getVideos({ limit: 20 })
      setVideos(response.data)
    } catch (err: any) {
      setError(err.message || 'Failed to load videos')
    } finally {
      setLoading(false)
    }
  }

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  const formatFileSize = (bytes: number) => {
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    if (bytes === 0) return '0 Bytes'
    const i = Math.floor(Math.log(bytes) / Math.log(1024))
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i]
  }

  const getStatusBadge = (status: VideoStatus) => {
    const statusConfig = {
      [VideoStatus.READY]: { color: 'bg-green-100 text-green-800', text: 'Ready' },
      [VideoStatus.PROCESSING]: { color: 'bg-yellow-100 text-yellow-800', text: 'Processing' },
      [VideoStatus.UPLOADING]: { color: 'bg-blue-100 text-blue-800', text: 'Uploading' },
      [VideoStatus.ERROR]: { color: 'bg-red-100 text-red-800', text: 'Error' },
    }

    const config = statusConfig[status]
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        {config.text}
      </span>
    )
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="lg" text="Loading videos..." />
      </div>
    )
  }

  if (error) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-900">Video Gallery</h1>
          <Link to="/upload" className="btn btn-primary btn-md">
            Upload New Video
          </Link>
        </div>
        <div className="rounded-md bg-red-50 p-4">
          <div className="text-sm text-red-700">{error}</div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Video Gallery</h1>
        <Link to="/upload" className="btn btn-primary btn-md">
          Upload New Video
        </Link>
      </div>

      {videos.length === 0 ? (
        <div className="card">
          <div className="card-content">
            <div className="text-center py-12">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              <h3 className="mt-2 text-lg font-medium text-gray-900">No videos yet</h3>
              <p className="mt-1 text-sm text-gray-500">
                Upload your first video to get started.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((video) => (
            <Link
              key={video.id}
              to={`/videos/${video.id}`}
              className="card hover:shadow-lg transition-shadow duration-200"
            >
              <div className="aspect-video bg-gray-200 rounded-t-lg overflow-hidden">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="card-content">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="text-lg font-semibold text-gray-900 line-clamp-2">
                    {video.title}
                  </h3>
                  {getStatusBadge(video.status)}
                </div>
                {video.description && (
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                    {video.description}
                  </p>
                )}
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{formatDuration(video.duration || 0)}</span>
                  <span>{formatFileSize(video.size)}</span>
                </div>
                <div className="mt-2 text-xs text-gray-400">
                  {new Date(video.createdAt).toLocaleDateString()}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}

export default VideoGalleryPage
