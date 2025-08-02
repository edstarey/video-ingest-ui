import { clsx } from 'clsx'
import { VideoPlayerState } from './video-player'
import { LoadingSpinner } from '@components/ui/loading-spinner'

interface VideoPlayerOverlayProps {
  state: VideoPlayerState
  title?: string
  onPlay: () => void
  showControls: boolean
}

export function VideoPlayerOverlay({
  state,
  title,
  onPlay,
  showControls,
}: VideoPlayerOverlayProps) {
  // Loading state
  if (state.isLoading) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-black/50">
        <div className="text-center text-white">
          <LoadingSpinner size="lg" />
          <p className="mt-4 text-lg">Loading video...</p>
        </div>
      </div>
    )
  }

  // Error state
  if (state.hasError) {
    return (
      <div className="absolute inset-0 flex items-center justify-center bg-black/80">
        <div className="text-center text-white max-w-md px-6">
          <div className="mx-auto w-16 h-16 mb-4 flex items-center justify-center bg-red-500/20 rounded-full">
            <svg className="w-8 h-8 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold mb-2">Video Error</h3>
          <p className="text-gray-300 mb-4">
            {state.errorMessage || 'Unable to load video. Please try again.'}
          </p>
          <button
            onClick={() => window.location.reload()}
            className="btn btn-primary btn-md"
          >
            Reload Page
          </button>
        </div>
      </div>
    )
  }

  // Play button overlay (when paused)
  if (!state.isPlaying && !state.isLoading && !state.hasError) {
    return (
      <div className="absolute inset-0 flex items-center justify-center">
        {/* Title overlay */}
        {title && (
          <div
            className={clsx(
              'absolute top-0 left-0 right-0 bg-gradient-to-b from-black/80 to-transparent p-6 transition-opacity duration-300',
              showControls ? 'opacity-100' : 'opacity-0'
            )}
          >
            <h2 className="text-white text-xl font-semibold truncate">{title}</h2>
          </div>
        )}

        {/* Large play button */}
        <button
          onClick={onPlay}
          className="group flex items-center justify-center w-20 h-20 bg-black/50 hover:bg-black/70 rounded-full transition-all duration-200 hover:scale-110"
          aria-label="Play video"
        >
          <svg 
            className="w-8 h-8 text-white ml-1 group-hover:scale-110 transition-transform" 
            fill="currentColor" 
            viewBox="0 0 24 24"
          >
            <path d="M8 5v14l11-7z" />
          </svg>
        </button>

        {/* Video info overlay */}
        <div className="absolute bottom-20 left-6 right-6 text-white">
          <div className="flex items-center justify-between text-sm opacity-75">
            <span>Click to play</span>
            <span>Duration: {formatTime(state.duration)}</span>
          </div>
        </div>
      </div>
    )
  }

  // Title overlay when playing (only show when controls are visible)
  if (state.isPlaying && title && showControls) {
    return (
      <div className="absolute top-0 left-0 right-0 bg-gradient-to-b from-black/80 to-transparent p-6 transition-opacity duration-300">
        <h2 className="text-white text-xl font-semibold truncate">{title}</h2>
      </div>
    )
  }

  return null
}

function formatTime(seconds: number) {
  if (isNaN(seconds)) return '0:00'
  
  const hours = Math.floor(seconds / 3600)
  const minutes = Math.floor((seconds % 3600) / 60)
  const secs = Math.floor(seconds % 60)
  
  if (hours > 0) {
    return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
  }
  return `${minutes}:${secs.toString().padStart(2, '0')}`
}

export default VideoPlayerOverlay
