import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { videoService } from '@services/index'
import { UploadFile } from '@types/index'

import { VideoUploadDropzone } from './video-upload-dropzone'
import { UploadProgressItem } from './upload-progress-item'
import { VideoMetadataForm, VideoMetadataFormData } from './video-metadata-form'

type UploadStep = 'select' | 'metadata' | 'uploading' | 'complete'

export function VideoUploadManager() {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState<UploadStep>('select')
  const [uploadFiles, setUploadFiles] = useState<UploadFile[]>([])
  const [selectedFile, setSelectedFile] = useState<UploadFile | null>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadedVideoId, setUploadedVideoId] = useState<string | null>(null)

  const handleFilesAdded = useCallback((files: UploadFile[]) => {
    setUploadFiles(prev => [...prev, ...files])
    if (currentStep === 'select') {
      setCurrentStep('metadata')
      setSelectedFile(files[0]) // For now, handle one file at a time
    }
  }, [currentStep])

  const handleRemoveFile = useCallback((fileId: string) => {
    setUploadFiles(prev => prev.filter(f => f.id !== fileId))
    if (selectedFile?.id === fileId) {
      setSelectedFile(null)
      setCurrentStep('select')
    }
  }, [selectedFile])

  const handleRetryUpload = useCallback(async (fileId: string) => {
    const file = uploadFiles.find(f => f.id === fileId)
    if (!file) return

    // Reset file status
    setUploadFiles(prev =>
      prev.map(f =>
        f.id === fileId
          ? { ...f, status: 'pending', progress: 0, error: undefined }
          : f
      )
    )

    // Retry upload with existing metadata
    // This would need the metadata to be stored somewhere
    // For now, just reset to metadata step
    setSelectedFile(file)
    setCurrentStep('metadata')
  }, [uploadFiles])

  const handleUploadProgress = useCallback((fileId: string, progress: number) => {
    setUploadFiles(prev =>
      prev.map(f =>
        f.id === fileId
          ? { ...f, progress, status: 'uploading' as const }
          : f
      )
    )
  }, [])

  const handleUploadComplete = useCallback((fileId: string, videoId: string) => {
    setUploadFiles(prev =>
      prev.map(f =>
        f.id === fileId
          ? { ...f, progress: 100, status: 'success' as const }
          : f
      )
    )
    setUploadedVideoId(videoId)
    setCurrentStep('complete')
    setIsUploading(false)
  }, [])

  const handleUploadError = useCallback((fileId: string, error: string) => {
    setUploadFiles(prev =>
      prev.map(f =>
        f.id === fileId
          ? { ...f, status: 'error' as const, error }
          : f
      )
    )
    setIsUploading(false)
  }, [])

  const handleMetadataSubmit = async (metadata: VideoMetadataFormData) => {
    if (!selectedFile) return

    setIsUploading(true)
    setCurrentStep('uploading')

    try {
      // Validate file
      const validation = videoService.validateVideoFile(selectedFile.file)
      if (!validation.isValid) {
        throw new Error(validation.error)
      }

      // Start upload
      const video = await videoService.uploadVideo(
        selectedFile.file,
        metadata,
        (progress) => handleUploadProgress(selectedFile.id, progress)
      )

      handleUploadComplete(selectedFile.id, video.id)
    } catch (error: any) {
      handleUploadError(selectedFile.id, error.message || 'Upload failed')
    }
  }

  const handleStartOver = () => {
    setCurrentStep('select')
    setUploadFiles([])
    setSelectedFile(null)
    setIsUploading(false)
    setUploadedVideoId(null)
  }

  const handleViewVideo = () => {
    if (uploadedVideoId) {
      navigate(`/videos/${uploadedVideoId}`)
    }
  }

  const handleGoToGallery = () => {
    navigate('/videos')
  }

  const renderStepContent = () => {
    switch (currentStep) {
      case 'select':
        return (
          <div className="space-y-6">
            <VideoUploadDropzone
              onFilesAdded={handleFilesAdded}
              onUploadProgress={handleUploadProgress}
              onUploadComplete={handleUploadComplete}
              onUploadError={handleUploadError}
              maxFiles={1}
            />
            
            {uploadFiles.length > 0 && (
              <div className="space-y-3">
                <h3 className="text-lg font-medium text-gray-900">Selected Files</h3>
                {uploadFiles.map((uploadFile) => (
                  <UploadProgressItem
                    key={uploadFile.id}
                    uploadFile={uploadFile}
                    onRemove={handleRemoveFile}
                    onRetry={handleRetryUpload}
                  />
                ))}
              </div>
            )}
          </div>
        )

      case 'metadata':
        return (
          <div className="space-y-6">
            <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
              <h3 className="text-lg font-medium text-gray-900 mb-2">Selected File</h3>
              {selectedFile && (
                <UploadProgressItem
                  uploadFile={selectedFile}
                  onRemove={handleRemoveFile}
                  onRetry={handleRetryUpload}
                />
              )}
            </div>

            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-4">Video Information</h3>
              <VideoMetadataForm
                onSubmit={handleMetadataSubmit}
                onCancel={handleStartOver}
                isSubmitting={isUploading}
                initialData={{
                  title: selectedFile?.file.name.replace(/\.[^/.]+$/, '') || '',
                }}
              />
            </div>
          </div>
        )

      case 'uploading':
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="mx-auto w-16 h-16 flex items-center justify-center mb-4">
                <div className="spinner w-12 h-12 border-4 border-primary-200 border-t-primary-600"></div>
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Uploading Your Video</h3>
              <p className="text-gray-600">Please don't close this page while your video is uploading.</p>
            </div>

            {selectedFile && (
              <UploadProgressItem
                uploadFile={selectedFile}
                onRemove={handleRemoveFile}
                onRetry={handleRetryUpload}
              />
            )}
          </div>
        )

      case 'complete':
        return (
          <div className="text-center space-y-6">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">Upload Complete!</h3>
              <p className="text-gray-600">Your video has been successfully uploaded and is ready to view.</p>
            </div>

            <div className="flex items-center justify-center space-x-4">
              <button
                onClick={handleViewVideo}
                className="btn btn-primary btn-md"
              >
                View Video
              </button>
              <button
                onClick={handleGoToGallery}
                className="btn btn-outline btn-md"
              >
                Go to Gallery
              </button>
              <button
                onClick={handleStartOver}
                className="btn btn-ghost btn-md"
              >
                Upload Another
              </button>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress indicator */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-sm text-gray-500 mb-2">
          <span className={currentStep === 'select' ? 'text-primary-600 font-medium' : ''}>
            Select Files
          </span>
          <span className={currentStep === 'metadata' ? 'text-primary-600 font-medium' : ''}>
            Add Details
          </span>
          <span className={currentStep === 'uploading' ? 'text-primary-600 font-medium' : ''}>
            Upload
          </span>
          <span className={currentStep === 'complete' ? 'text-primary-600 font-medium' : ''}>
            Complete
          </span>
        </div>
        
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div
            className="bg-primary-600 h-2 rounded-full transition-all duration-300"
            style={{
              width: 
                currentStep === 'select' ? '25%' :
                currentStep === 'metadata' ? '50%' :
                currentStep === 'uploading' ? '75%' :
                currentStep === 'complete' ? '100%' : '0%'
            }}
          />
        </div>
      </div>

      {/* Step content */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
        {renderStepContent()}
      </div>
    </div>
  )
}

export default VideoUploadManager
