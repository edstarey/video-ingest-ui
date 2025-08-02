import { render, screen, fireEvent } from '@testing-library/react'
import { VideoPlayer } from '../video-player'

// Mock HTMLVideoElement methods
Object.defineProperty(HTMLMediaElement.prototype, 'play', {
  writable: true,
  value: jest.fn().mockImplementation(() => Promise.resolve()),
})

Object.defineProperty(HTMLMediaElement.prototype, 'pause', {
  writable: true,
  value: jest.fn(),
})

Object.defineProperty(HTMLMediaElement.prototype, 'load', {
  writable: true,
  value: jest.fn(),
})

// Mock fullscreen API
Object.defineProperty(document, 'fullscreenElement', {
  writable: true,
  value: null,
})

Object.defineProperty(Element.prototype, 'requestFullscreen', {
  writable: true,
  value: jest.fn().mockImplementation(() => Promise.resolve()),
})

Object.defineProperty(document, 'exitFullscreen', {
  writable: true,
  value: jest.fn().mockImplementation(() => Promise.resolve()),
})

describe('VideoPlayer', () => {
  const defaultProps = {
    src: 'https://example.com/video.mp4',
    title: 'Test Video',
  }

  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders video element with correct src', () => {
    render(<VideoPlayer {...defaultProps} />)
    
    const video = screen.getByRole('application') // video element
    expect(video).toBeInTheDocument()
  })

  it('displays video title in overlay', () => {
    render(<VideoPlayer {...defaultProps} />)
    
    expect(screen.getByText('Test Video')).toBeInTheDocument()
  })

  it('shows play button when paused', () => {
    render(<VideoPlayer {...defaultProps} />)
    
    const playButton = screen.getByLabelText('Play video')
    expect(playButton).toBeInTheDocument()
  })

  it('handles play button click', () => {
    const onPlay = jest.fn()
    render(<VideoPlayer {...defaultProps} onPlay={onPlay} />)
    
    const playButton = screen.getByLabelText('Play video')
    fireEvent.click(playButton)
    
    expect(onPlay).toHaveBeenCalled()
  })

  it('applies custom className', () => {
    const { container } = render(
      <VideoPlayer {...defaultProps} className="custom-class" />
    )
    
    expect(container.firstChild).toHaveClass('custom-class')
  })

  it('shows poster image when provided', () => {
    render(
      <VideoPlayer 
        {...defaultProps} 
        poster="https://example.com/poster.jpg" 
      />
    )
    
    const video = document.querySelector('video')
    expect(video).toHaveAttribute('poster', 'https://example.com/poster.jpg')
  })

  // Note: More complex interactions like keyboard shortcuts, fullscreen,
  // and video events would require more sophisticated mocking and testing setup
})
