import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { clsx } from 'clsx'
import { videoService } from '@services/index'
import { UploadFile } from '@types/index'

interface VideoUploadDropzoneProps {
  onFilesAdded: (files: UploadFile[]) => void
  onUploadProgress: (fileId: string, progress: number) => void
  onUploadComplete: (fileId: string, videoId: string) => void
  onUploadError: (fileId: string, error: string) => void
  disabled?: boolean
  maxFiles?: number
}

export function VideoUploadDropzone({
  onFilesAdded,
  onUploadProgress,
  onUploadComplete,
  onUploadError,
  disabled = false,
  maxFiles = 5,
}: VideoUploadDropzoneProps) {
  const [isDragActive, setIsDragActive] = useState(false)

  const onDrop = useCallback(
    (acceptedFiles: File[], rejectedFiles: any[]) => {
      // Handle rejected files
      rejectedFiles.forEach((rejection) => {
        const error = rejection.errors[0]?.message || 'File rejected'
        console.error('File rejected:', rejection.file.name, error)
      })

      // Process accepted files
      const uploadFiles: UploadFile[] = acceptedFiles.map((file) => ({
        file,
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        progress: 0,
        status: 'pending',
      }))

      onFilesAdded(uploadFiles)
    },
    [onFilesAdded]
  )

  const {
    getRootProps,
    getInputProps,
    isDragActive: dropzoneIsDragActive,
    isDragReject,
    isDragAccept,
  } = useDropzone({
    onDrop,
    accept: {
      'video/*': ['.mp4', '.mpeg', '.mov', '.avi', '.webm'],
    },
    maxFiles,
    maxSize: 500 * 1024 * 1024, // 500MB
    disabled,
    onDragEnter: () => setIsDragActive(true),
    onDragLeave: () => setIsDragActive(false),
    onDropAccepted: () => setIsDragActive(false),
    onDropRejected: () => setIsDragActive(false),
  })

  const dropzoneClasses = clsx(
    'border-2 border-dashed rounded-lg p-8 text-center transition-colors duration-200 cursor-pointer',
    {
      'border-gray-300 hover:border-gray-400': !dropzoneIsDragActive && !disabled,
      'border-primary-500 bg-primary-50': isDragAccept,
      'border-red-500 bg-red-50': isDragReject,
      'border-gray-200 bg-gray-50 cursor-not-allowed': disabled,
      'border-primary-400 bg-primary-25': isDragActive,
    }
  )

  return (
    <div {...getRootProps()} className={dropzoneClasses}>
      <input {...getInputProps()} />
      
      <div className="space-y-4">
        {/* Upload icon */}
        <div className="mx-auto w-16 h-16 flex items-center justify-center">
          {isDragActive ? (
            <svg
              className="w-12 h-12 text-primary-500 animate-bounce"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M9 12l3 3m0 0l3-3m-3 3V9"
              />
            </svg>
          ) : (
            <svg
              className={clsx('w-12 h-12', {
                'text-gray-400': !disabled,
                'text-gray-300': disabled,
              })}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
              />
            </svg>
          )}
        </div>

        {/* Upload text */}
        <div>
          {isDragActive ? (
            <p className="text-lg font-medium text-primary-600">
              Drop your videos here
            </p>
          ) : (
            <>
              <p className="text-lg font-medium text-gray-900">
                {disabled ? 'Upload disabled' : 'Drag & drop videos here'}
              </p>
              {!disabled && (
                <p className="text-sm text-gray-500 mt-1">
                  or <span className="text-primary-600 font-medium">browse files</span>
                </p>
              )}
            </>
          )}
        </div>

        {/* File requirements */}
        {!disabled && (
          <div className="text-xs text-gray-500 space-y-1">
            <p>Supported formats: MP4, MPEG, MOV, AVI, WebM</p>
            <p>Maximum file size: 500MB</p>
            <p>Maximum {maxFiles} files at once</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default VideoUploadDropzone
