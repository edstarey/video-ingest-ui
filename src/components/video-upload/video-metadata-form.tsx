import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const videoMetadataSchema = z.object({
  title: z.string().min(1, 'Title is required').max(100, 'Title must be less than 100 characters'),
  description: z.string().max(500, 'Description must be less than 500 characters').optional(),
})

export type VideoMetadataFormData = z.infer<typeof videoMetadataSchema>

interface VideoMetadataFormProps {
  onSubmit: (data: VideoMetadataFormData) => void
  onCancel: () => void
  isSubmitting?: boolean
  initialData?: Partial<VideoMetadataFormData>
}

export function VideoMetadataForm({
  onSubmit,
  onCancel,
  isSubmitting = false,
  initialData,
}: VideoMetadataFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    watch,
  } = useForm<VideoMetadataFormData>({
    resolver: zodResolver(videoMetadataSchema),
    defaultValues: {
      title: initialData?.title || '',
      description: initialData?.description || '',
    },
    mode: 'onChange',
  })

  const description = watch('description')
  const descriptionLength = description?.length || 0

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
          Video Title *
        </label>
        <input
          {...register('title')}
          type="text"
          className="input"
          placeholder="Enter a descriptive title for your video"
          disabled={isSubmitting}
        />
        {errors.title && (
          <p className="mt-1 text-sm text-red-600">{errors.title.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-2">
          Description
        </label>
        <textarea
          {...register('description')}
          rows={4}
          className="input resize-none"
          placeholder="Add a description to help viewers understand your video content"
          disabled={isSubmitting}
        />
        <div className="mt-1 flex justify-between items-center">
          <div>
            {errors.description && (
              <p className="text-sm text-red-600">{errors.description.message}</p>
            )}
          </div>
          <p className="text-xs text-gray-500">
            {descriptionLength}/500 characters
          </p>
        </div>
      </div>

      <div className="flex items-center justify-end space-x-3 pt-4 border-t border-gray-200">
        <button
          type="button"
          onClick={onCancel}
          disabled={isSubmitting}
          className="btn btn-outline btn-md"
        >
          Cancel
        </button>
        <button
          type="submit"
          disabled={isSubmitting || !isValid}
          className="btn btn-primary btn-md"
        >
          {isSubmitting ? (
            <div className="flex items-center">
              <div className="spinner w-4 h-4 border-2 border-white border-t-transparent mr-2"></div>
              Uploading...
            </div>
          ) : (
            'Start Upload'
          )}
        </button>
      </div>
    </form>
  )
}

export default VideoMetadataForm
