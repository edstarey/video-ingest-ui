import { useRef, useState, useEffect, useCallback } from 'react'
import { clsx } from 'clsx'
import { VideoPlayerControls } from './video-player-controls'
import { VideoPlayerOverlay } from './video-player-overlay'

export interface VideoPlayerProps {
  src: string
  poster?: string
  title?: string
  autoPlay?: boolean
  muted?: boolean
  loop?: boolean
  className?: string
  onPlay?: () => void
  onPause?: () => void
  onEnded?: () => void
  onTimeUpdate?: (currentTime: number, duration: number) => void
  onVolumeChange?: (volume: number) => void
}

export interface VideoPlayerState {
  isPlaying: boolean
  currentTime: number
  duration: number
  volume: number
  isMuted: boolean
  isFullscreen: boolean
  isLoading: boolean
  hasError: boolean
  errorMessage?: string
  buffered: number
  playbackRate: number
}

export function VideoPlayer({
  src,
  poster,
  title,
  autoPlay = false,
  muted = false,
  loop = false,
  className,
  onPlay,
  onPause,
  onEnded,
  onTimeUpdate,
  onVolumeChange,
}: VideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const [showControls, setShowControls] = useState(true)
  const [controlsTimeout, setControlsTimeout] = useState<NodeJS.Timeout | null>(null)

  const [state, setState] = useState<VideoPlayerState>({
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    volume: 1,
    isMuted: muted,
    isFullscreen: false,
    isLoading: true,
    hasError: false,
    buffered: 0,
    playbackRate: 1,
  })

  // Show/hide controls logic
  const showControlsTemporarily = useCallback(() => {
    setShowControls(true)
    if (controlsTimeout) {
      clearTimeout(controlsTimeout)
    }
    const timeout = setTimeout(() => {
      if (state.isPlaying) {
        setShowControls(false)
      }
    }, 3000)
    setControlsTimeout(timeout)
  }, [controlsTimeout, state.isPlaying])

  // Video event handlers
  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setState(prev => ({
        ...prev,
        duration: videoRef.current!.duration,
        isLoading: false,
      }))
    }
  }

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const currentTime = videoRef.current.currentTime
      const duration = videoRef.current.duration
      
      setState(prev => ({
        ...prev,
        currentTime,
      }))
      
      onTimeUpdate?.(currentTime, duration)
    }
  }

  const handleProgress = () => {
    if (videoRef.current && videoRef.current.buffered.length > 0) {
      const buffered = videoRef.current.buffered.end(videoRef.current.buffered.length - 1)
      setState(prev => ({
        ...prev,
        buffered,
      }))
    }
  }

  const handlePlay = () => {
    setState(prev => ({ ...prev, isPlaying: true }))
    onPlay?.()
    showControlsTemporarily()
  }

  const handlePause = () => {
    setState(prev => ({ ...prev, isPlaying: false }))
    setShowControls(true)
    onPause?.()
  }

  const handleEnded = () => {
    setState(prev => ({ ...prev, isPlaying: false }))
    setShowControls(true)
    onEnded?.()
  }

  const handleError = () => {
    setState(prev => ({
      ...prev,
      hasError: true,
      isLoading: false,
      errorMessage: 'Failed to load video',
    }))
  }

  const handleVolumeChange = () => {
    if (videoRef.current) {
      const volume = videoRef.current.volume
      const isMuted = videoRef.current.muted
      
      setState(prev => ({
        ...prev,
        volume,
        isMuted,
      }))
      
      onVolumeChange?.(volume)
    }
  }

  // Player control functions
  const togglePlay = () => {
    if (videoRef.current) {
      if (state.isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
    }
  }

  const seek = (time: number) => {
    if (videoRef.current) {
      videoRef.current.currentTime = time
    }
  }

  const setVolume = (volume: number) => {
    if (videoRef.current) {
      videoRef.current.volume = Math.max(0, Math.min(1, volume))
    }
  }

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted
    }
  }

  const setPlaybackRate = (rate: number) => {
    if (videoRef.current) {
      videoRef.current.playbackRate = rate
      setState(prev => ({ ...prev, playbackRate: rate }))
    }
  }

  const toggleFullscreen = async () => {
    if (!containerRef.current) return

    try {
      if (!state.isFullscreen) {
        if (containerRef.current.requestFullscreen) {
          await containerRef.current.requestFullscreen()
        }
      } else {
        if (document.exitFullscreen) {
          await document.exitFullscreen()
        }
      }
    } catch (error) {
      console.error('Fullscreen error:', error)
    }
  }

  // Fullscreen change handler
  useEffect(() => {
    const handleFullscreenChange = () => {
      setState(prev => ({
        ...prev,
        isFullscreen: !!document.fullscreenElement,
      }))
    }

    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange)
  }, [])

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!containerRef.current?.contains(document.activeElement)) return

      switch (e.code) {
        case 'Space':
          e.preventDefault()
          togglePlay()
          break
        case 'ArrowLeft':
          e.preventDefault()
          seek(Math.max(0, state.currentTime - 10))
          break
        case 'ArrowRight':
          e.preventDefault()
          seek(Math.min(state.duration, state.currentTime + 10))
          break
        case 'ArrowUp':
          e.preventDefault()
          setVolume(Math.min(1, state.volume + 0.1))
          break
        case 'ArrowDown':
          e.preventDefault()
          setVolume(Math.max(0, state.volume - 0.1))
          break
        case 'KeyM':
          e.preventDefault()
          toggleMute()
          break
        case 'KeyF':
          e.preventDefault()
          toggleFullscreen()
          break
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [state.currentTime, state.duration, state.volume])

  // Mouse movement handler
  const handleMouseMove = () => {
    showControlsTemporarily()
  }

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (controlsTimeout) {
        clearTimeout(controlsTimeout)
      }
    }
  }, [controlsTimeout])

  return (
    <div
      ref={containerRef}
      className={clsx(
        'relative bg-black rounded-lg overflow-hidden group focus:outline-none',
        state.isFullscreen ? 'w-screen h-screen' : 'w-full aspect-video',
        className
      )}
      tabIndex={0}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => state.isPlaying && setShowControls(false)}
    >
      {/* Video element */}
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        autoPlay={autoPlay}
        muted={muted}
        loop={loop}
        className="w-full h-full object-contain"
        onLoadedMetadata={handleLoadedMetadata}
        onTimeUpdate={handleTimeUpdate}
        onProgress={handleProgress}
        onPlay={handlePlay}
        onPause={handlePause}
        onEnded={handleEnded}
        onError={handleError}
        onVolumeChange={handleVolumeChange}
        playsInline
      />

      {/* Overlay for loading, error, and play button */}
      <VideoPlayerOverlay
        state={state}
        title={title}
        onPlay={togglePlay}
        showControls={showControls}
      />

      {/* Controls */}
      <VideoPlayerControls
        state={state}
        visible={showControls || !state.isPlaying}
        onPlay={togglePlay}
        onSeek={seek}
        onVolumeChange={setVolume}
        onMute={toggleMute}
        onPlaybackRateChange={setPlaybackRate}
        onFullscreen={toggleFullscreen}
      />
    </div>
  )
}

export default VideoPlayer
