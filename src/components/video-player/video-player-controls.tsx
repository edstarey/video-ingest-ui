import { useState, useRef } from 'react'
import { clsx } from 'clsx'
import { VideoPlayerState } from './video-player'

interface VideoPlayerControlsProps {
  state: VideoPlayerState
  visible: boolean
  onPlay: () => void
  onSeek: (time: number) => void
  onVolumeChange: (volume: number) => void
  onMute: () => void
  onPlaybackRateChange: (rate: number) => void
  onFullscreen: () => void
}

export function VideoPlayerControls({
  state,
  visible,
  onPlay,
  onSeek,
  onVolumeChange,
  onMute,
  onPlaybackRateChange,
  onFullscreen,
}: VideoPlayerControlsProps) {
  const [showVolumeSlider, setShowVolumeSlider] = useState(false)
  const [showPlaybackRates, setShowPlaybackRates] = useState(false)
  const progressRef = useRef<HTMLDivElement>(null)

  const formatTime = (seconds: number) => {
    if (isNaN(seconds)) return '0:00'
    
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor((seconds % 3600) / 60)
    const secs = Math.floor(seconds % 60)
    
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
    }
    return `${minutes}:${secs.toString().padStart(2, '0')}`
  }

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!progressRef.current) return
    
    const rect = progressRef.current.getBoundingClientRect()
    const clickX = e.clientX - rect.left
    const percentage = clickX / rect.width
    const newTime = percentage * state.duration
    
    onSeek(newTime)
  }

  const handleProgressDrag = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.buttons !== 1) return // Only handle left mouse button
    handleProgressClick(e)
  }

  const playbackRates = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2]

  const getVolumeIcon = () => {
    if (state.isMuted || state.volume === 0) {
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
        </svg>
      )
    } else if (state.volume < 0.5) {
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
        </svg>
      )
    } else {
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.536 8.464a5 5 0 010 7.072m2.828-9.9a9 9 0 010 12.728M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707C10.923 3.663 12 4.109 12 5v14c0 .891-1.077 1.337-1.707.707L5.586 15z" />
        </svg>
      )
    }
  }

  return (
    <div
      className={clsx(
        'absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 transition-opacity duration-300',
        visible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      )}
    >
      {/* Progress bar */}
      <div className="mb-4">
        <div
          ref={progressRef}
          className="relative h-1 bg-white/30 rounded-full cursor-pointer group"
          onClick={handleProgressClick}
          onMouseMove={handleProgressDrag}
        >
          {/* Buffered progress */}
          <div
            className="absolute top-0 left-0 h-full bg-white/50 rounded-full"
            style={{ width: `${(state.buffered / state.duration) * 100}%` }}
          />
          
          {/* Current progress */}
          <div
            className="absolute top-0 left-0 h-full bg-primary-500 rounded-full"
            style={{ width: `${(state.currentTime / state.duration) * 100}%` }}
          />
          
          {/* Progress handle */}
          <div
            className="absolute top-1/2 transform -translate-y-1/2 w-3 h-3 bg-primary-500 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            style={{ left: `${(state.currentTime / state.duration) * 100}%`, marginLeft: '-6px' }}
          />
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between text-white">
        {/* Left controls */}
        <div className="flex items-center space-x-4">
          {/* Play/Pause button */}
          <button
            onClick={onPlay}
            className="p-2 hover:bg-white/20 rounded-full transition-colors"
          >
            {state.isPlaying ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 9v6m4-6v6" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>

          {/* Volume controls */}
          <div className="relative flex items-center">
            <button
              onClick={onMute}
              onMouseEnter={() => setShowVolumeSlider(true)}
              className="p-2 hover:bg-white/20 rounded-full transition-colors"
            >
              {getVolumeIcon()}
            </button>
            
            {/* Volume slider */}
            <div
              className={clsx(
                'absolute left-full ml-2 bg-black/80 rounded-lg p-2 transition-opacity duration-200',
                showVolumeSlider ? 'opacity-100' : 'opacity-0 pointer-events-none'
              )}
              onMouseEnter={() => setShowVolumeSlider(true)}
              onMouseLeave={() => setShowVolumeSlider(false)}
            >
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={state.isMuted ? 0 : state.volume}
                onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                className="w-20 h-1 bg-white/30 rounded-lg appearance-none cursor-pointer slider"
              />
            </div>
          </div>

          {/* Time display */}
          <div className="text-sm font-mono">
            {formatTime(state.currentTime)} / {formatTime(state.duration)}
          </div>
        </div>

        {/* Right controls */}
        <div className="flex items-center space-x-4">
          {/* Playback speed */}
          <div className="relative">
            <button
              onClick={() => setShowPlaybackRates(!showPlaybackRates)}
              className="px-3 py-1 text-sm hover:bg-white/20 rounded transition-colors"
            >
              {state.playbackRate}x
            </button>
            
            {showPlaybackRates && (
              <div className="absolute bottom-full right-0 mb-2 bg-black/90 rounded-lg py-2 min-w-[80px]">
                {playbackRates.map((rate) => (
                  <button
                    key={rate}
                    onClick={() => {
                      onPlaybackRateChange(rate)
                      setShowPlaybackRates(false)
                    }}
                    className={clsx(
                      'block w-full px-3 py-1 text-sm text-left hover:bg-white/20 transition-colors',
                      state.playbackRate === rate && 'text-primary-400'
                    )}
                  >
                    {rate}x
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Fullscreen button */}
          <button
            onClick={onFullscreen}
            className="p-2 hover:bg-white/20 rounded-full transition-colors"
          >
            {state.isFullscreen ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 9V4.5M9 9H4.5M9 9L3.5 3.5M15 9h4.5M15 9V4.5M15 9l5.5-5.5M9 15v4.5M9 15H4.5M9 15l-5.5 5.5M15 15h4.5M15 15v4.5m0-4.5l5.5 5.5" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}

export default VideoPlayerControls
