import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { videoService } from '@services/index'
import { Video } from '@types/index'
import { VideoPlayerWrapper } from '@components/video-player'
import { LoadingSpinner } from '@components/ui/loading-spinner'

export function VideoPlayerPage() {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const [video, setVideo] = useState<Video | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (id) {
      loadVideo(id)
    }
  }, [id])

  const loadVideo = async (videoId: string) => {
    try {
      setLoading(true)
      setError(null)
      const videoData = await videoService.getVideo(videoId)
      setVideo(videoData)
    } catch (err: any) {
      setError(err.message || 'Failed to load video')
    } finally {
      setLoading(false)
    }
  }

  const handlePlaybackStart = () => {
    console.log('Video playback started')
    // Track analytics, update view count, etc.
  }

  const handlePlaybackEnd = () => {
    console.log('Video playback ended')
    // Track completion, suggest next videos, etc.
  }

  const formatFileSize = (bytes: number) => {
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    if (bytes === 0) return '0 Bytes'
    const i = Math.floor(Math.log(bytes) / Math.log(1024))
    return Math.round((bytes / Math.pow(1024, i)) * 100) / 100 + ' ' + sizes[i]
  }

  const formatDuration = (seconds: number) => {
    if (!seconds) return 'Unknown'
    const minutes = Math.floor(seconds / 60)
    const remainingSeconds = seconds % 60
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="lg" text="Loading video..." />
      </div>
    )
  }

  if (error || !video) {
    return (
      <div className="space-y-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => navigate(-1)}
            className="btn btn-outline btn-md"
          >
            ← Back
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Video Not Found</h1>
            <p className="text-gray-600">The requested video could not be loaded.</p>
          </div>
        </div>

        <div className="card">
          <div className="card-content">
            <div className="text-center py-12">
              <svg className="mx-auto h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <h3 className="mt-2 text-lg font-medium text-gray-900">Unable to Load Video</h3>
              <p className="mt-1 text-sm text-gray-500 mb-4">
                {error || 'The video you requested could not be found.'}
              </p>
              <div className="space-x-3">
                <button
                  onClick={() => id && loadVideo(id)}
                  className="btn btn-primary btn-md"
                >
                  Try Again
                </button>
                <Link to="/videos" className="btn btn-outline btn-md">
                  Back to Gallery
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Navigation */}
      <div className="flex items-center space-x-4">
        <button
          onClick={() => navigate(-1)}
          className="btn btn-outline btn-md"
        >
          ← Back
        </button>
        <div className="flex-1">
          <h1 className="text-2xl font-bold text-gray-900">{video.title}</h1>
          <p className="text-gray-600">
            Uploaded {new Date(video.createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      {/* Video Player */}
      <div className="bg-black rounded-lg overflow-hidden">
        <VideoPlayerWrapper
          video={video}
          onPlaybackStart={handlePlaybackStart}
          onPlaybackEnd={handlePlaybackEnd}
        />
      </div>

      {/* Video Information */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="card">
            <div className="card-header">
              <h2 className="text-xl font-semibold text-gray-900">About this video</h2>
            </div>
            <div className="card-content">
              {video.description ? (
                <p className="text-gray-700 whitespace-pre-wrap">{video.description}</p>
              ) : (
                <p className="text-gray-500 italic">No description provided.</p>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar info */}
        <div className="space-y-6">
          <div className="card">
            <div className="card-header">
              <h3 className="text-lg font-semibold text-gray-900">Video Details</h3>
            </div>
            <div className="card-content">
              <dl className="space-y-3">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Duration</dt>
                  <dd className="text-sm text-gray-900">{formatDuration(video.duration || 0)}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">File Size</dt>
                  <dd className="text-sm text-gray-900">{formatFileSize(video.size)}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Format</dt>
                  <dd className="text-sm text-gray-900">{video.mimeType}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Original Name</dt>
                  <dd className="text-sm text-gray-900 break-all">{video.originalName}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Status</dt>
                  <dd className="text-sm">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      video.status === 'ready' ? 'bg-green-100 text-green-800' :
                      video.status === 'processing' ? 'bg-yellow-100 text-yellow-800' :
                      video.status === 'uploading' ? 'bg-blue-100 text-blue-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {video.status.charAt(0).toUpperCase() + video.status.slice(1)}
                    </span>
                  </dd>
                </div>
              </dl>
            </div>
          </div>

          {/* Actions */}
          <div className="card">
            <div className="card-content">
              <div className="space-y-3">
                <Link
                  to="/videos"
                  className="btn btn-outline btn-md w-full"
                >
                  Back to Gallery
                </Link>
                <Link
                  to="/upload"
                  className="btn btn-primary btn-md w-full"
                >
                  Upload Another Video
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default VideoPlayerPage
