import { clsx } from 'clsx'
import { UploadFile } from '@types/index'

interface UploadProgressItemProps {
  uploadFile: UploadFile
  onRemove: (fileId: string) => void
  onRetry: (fileId: string) => void
}

export function UploadProgressItem({
  uploadFile,
  onRemove,
  onRetry,
}: UploadProgressItemProps) {
  const { file, progress, status, error } = uploadFile

  const formatFileSize = (bytes: number) => {
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    if (bytes === 0) return '0 Bytes'
    const i = Math.floor(Math.log(bytes) / Math.log(1024))
    return Math.round((bytes / Math.pow(1024, i)) * 100) / 100 + ' ' + sizes[i]
  }

  const getStatusIcon = () => {
    switch (status) {
      case 'pending':
        return (
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        )
      case 'uploading':
        return (
          <div className="w-5 h-5">
            <div className="spinner w-5 h-5 border-2 border-primary-200 border-t-primary-600"></div>
          </div>
        )
      case 'success':
        return (
          <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        )
      case 'error':
        return (
          <svg className="w-5 h-5 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        )
      default:
        return null
    }
  }

  const getStatusText = () => {
    switch (status) {
      case 'pending':
        return 'Waiting...'
      case 'uploading':
        return `Uploading... ${progress}%`
      case 'success':
        return 'Upload complete'
      case 'error':
        return error || 'Upload failed'
      default:
        return ''
    }
  }

  const getProgressBarColor = () => {
    switch (status) {
      case 'uploading':
        return 'bg-primary-600'
      case 'success':
        return 'bg-green-500'
      case 'error':
        return 'bg-red-500'
      default:
        return 'bg-gray-300'
    }
  }

  return (
    <div className="border border-gray-200 rounded-lg p-4 bg-white">
      <div className="flex items-start space-x-3">
        {/* File icon */}
        <div className="flex-shrink-0 mt-1">
          <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
            <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
            </svg>
          </div>
        </div>

        {/* File info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-gray-900 truncate">
              {file.name}
            </p>
            <div className="flex items-center space-x-2 ml-2">
              {getStatusIcon()}
              
              {/* Action buttons */}
              <div className="flex space-x-1">
                {status === 'error' && (
                  <button
                    onClick={() => onRetry(uploadFile.id)}
                    className="text-xs text-primary-600 hover:text-primary-700 font-medium"
                  >
                    Retry
                  </button>
                )}
                {(status === 'pending' || status === 'error') && (
                  <button
                    onClick={() => onRemove(uploadFile.id)}
                    className="text-xs text-gray-500 hover:text-gray-700"
                  >
                    Remove
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="mt-1 flex items-center justify-between text-xs text-gray-500">
            <span>{formatFileSize(file.size)}</span>
            <span>{getStatusText()}</span>
          </div>

          {/* Progress bar */}
          {(status === 'uploading' || status === 'success') && (
            <div className="mt-2">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className={clsx('h-2 rounded-full transition-all duration-300', getProgressBarColor())}
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {/* Error message */}
          {status === 'error' && error && (
            <div className="mt-2 text-xs text-red-600 bg-red-50 p-2 rounded">
              {error}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default UploadProgressItem
