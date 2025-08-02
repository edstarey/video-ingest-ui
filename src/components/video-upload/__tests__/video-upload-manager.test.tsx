import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { VideoUploadManager } from '../video-upload-manager'

// Mock the video service
jest.mock('@services/index', () => ({
  videoService: {
    validateVideoFile: jest.fn(() => ({ isValid: true })),
    uploadVideo: jest.fn(() => 
      Promise.resolve({
        id: 'test-video-id',
        title: 'Test Video',
        filename: 'test.mp4',
      })
    ),
  },
}))

// Mock react-router-dom
const mockNavigate = jest.fn()
jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: () => mockNavigate,
}))

function TestWrapper({ children }: { children: React.ReactNode }) {
  return <BrowserRouter>{children}</BrowserRouter>
}

describe('VideoUploadManager', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  it('renders the initial upload dropzone', () => {
    render(
      <TestWrapper>
        <VideoUploadManager />
      </TestWrapper>
    )

    expect(screen.getByText(/drag & drop videos here/i)).toBeInTheDocument()
    expect(screen.getByText(/supported formats/i)).toBeInTheDocument()
  })

  it('shows progress indicator with correct steps', () => {
    render(
      <TestWrapper>
        <VideoUploadManager />
      </TestWrapper>
    )

    expect(screen.getByText('Select Files')).toBeInTheDocument()
    expect(screen.getByText('Add Details')).toBeInTheDocument()
    expect(screen.getByText('Upload')).toBeInTheDocument()
    expect(screen.getByText('Complete')).toBeInTheDocument()
  })

  it('displays file requirements', () => {
    render(
      <TestWrapper>
        <VideoUploadManager />
      </TestWrapper>
    )

    expect(screen.getByText(/supported formats: mp4, mpeg, mov, avi, webm/i)).toBeInTheDocument()
    expect(screen.getByText(/maximum file size: 500mb/i)).toBeInTheDocument()
    expect(screen.getByText(/maximum 1 files at once/i)).toBeInTheDocument()
  })

  // Note: Testing file upload interactions would require more complex mocking
  // of the File API and drag-and-drop events, which is beyond the scope of this basic test
})
