import { useState, useEffect } from 'react'
import { VideoPlayer } from './video-player'
import { Video } from '@types/index'
import { videoService } from '@services/index'
import { LoadingSpinner } from '@components/ui/loading-spinner'

interface VideoPlayerWrapperProps {
  video: Video
  autoPlay?: boolean
  className?: string
  onPlaybackStart?: () => void
  onPlaybackEnd?: () => void
}

export function VideoPlayerWrapper({
  video,
  autoPlay = false,
  className,
  onPlaybackStart,
  onPlaybackEnd,
}: VideoPlayerWrapperProps) {
  const [videoUrl, setVideoUrl] = useState<string | null>(null)
  const [thumbnailUrl, setThumbnailUrl] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [playbackStats, setPlaybackStats] = useState({
    totalWatchTime: 0,
    lastPosition: 0,
    hasStarted: false,
    hasEnded: false,
  })

  useEffect(() => {
    loadVideoUrls()
  }, [video.id])

  const loadVideoUrls = async () => {
    try {
      setLoading(true)
      setError(null)

      // Load video URL and thumbnail in parallel
      const [videoUrlResult, thumbnailUrlResult] = await Promise.allSettled([
        videoService.getVideoUrl(video.id),
        video.thumbnail ? Promise.resolve(video.thumbnail) : videoService.getThumbnailUrl(video.id),
      ])

      if (videoUrlResult.status === 'fulfilled') {
        setVideoUrl(videoUrlResult.value)
      } else {
        throw new Error('Failed to load video URL')
      }

      if (thumbnailUrlResult.status === 'fulfilled') {
        setThumbnailUrl(thumbnailUrlResult.value)
      }
    } catch (err: any) {
      setError(err.message || 'Failed to load video')
    } finally {
      setLoading(false)
    }
  }

  const handlePlay = () => {
    if (!playbackStats.hasStarted) {
      setPlaybackStats(prev => ({ ...prev, hasStarted: true }))
      onPlaybackStart?.()
    }
  }

  const handlePause = () => {
    // Track pause events if needed
  }

  const handleEnded = () => {
    if (!playbackStats.hasEnded) {
      setPlaybackStats(prev => ({ ...prev, hasEnded: true }))
      onPlaybackEnd?.()
    }
  }

  const handleTimeUpdate = (currentTime: number, duration: number) => {
    setPlaybackStats(prev => ({
      ...prev,
      lastPosition: currentTime,
      totalWatchTime: Math.max(prev.totalWatchTime, currentTime),
    }))
  }

  const handleVolumeChange = (volume: number) => {
    // Store volume preference in localStorage
    localStorage.setItem('video_player_volume', volume.toString())
  }

  // Get stored volume preference
  const getStoredVolume = () => {
    const stored = localStorage.getItem('video_player_volume')
    return stored ? parseFloat(stored) : 1
  }

  if (loading) {
    return (
      <div className="w-full aspect-video bg-gray-900 rounded-lg flex items-center justify-center">
        <div className="text-center text-white">
          <LoadingSpinner size="lg" />
          <p className="mt-4 text-lg">Loading video...</p>
        </div>
      </div>
    )
  }

  if (error || !videoUrl) {
    return (
      <div className="w-full aspect-video bg-gray-900 rounded-lg flex items-center justify-center">
        <div className="text-center text-white max-w-md px-6">
          <div className="mx-auto w-16 h-16 mb-4 flex items-center justify-center bg-red-500/20 rounded-full">
            <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold mb-2">Unable to Load Video</h3>
          <p className="text-gray-300 mb-4">
            {error || 'The video could not be loaded. Please try again later.'}
          </p>
          <button
            onClick={loadVideoUrls}
            className="btn btn-primary btn-md"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <VideoPlayer
      src={videoUrl}
      poster={thumbnailUrl || undefined}
      title={video.title}
      autoPlay={autoPlay}
      className={className}
      onPlay={handlePlay}
      onPause={handlePause}
      onEnded={handleEnded}
      onTimeUpdate={handleTimeUpdate}
      onVolumeChange={handleVolumeChange}
    />
  )
}

export default VideoPlayerWrapper
