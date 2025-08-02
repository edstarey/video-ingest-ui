import { VideoUploadManager } from '@components/video-upload/video-upload-manager'

export function VideoUploadPage() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900">Upload Video</h1>
        <p className="text-gray-600 mt-2">Add new videos to your collection</p>
      </div>

      <VideoUploadManager />
    </div>
  )
}

export default VideoUploadPage
