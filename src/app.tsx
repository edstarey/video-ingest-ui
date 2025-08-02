import { Routes, Route } from 'react-router-dom'
import { Suspense } from 'react'

import { Layout } from '@components/layout'
import { LoadingSpinner } from '@components/ui/loading-spinner'
import { ProtectedRoute } from '@components/protected-route'

// Lazy load pages for better performance
import { lazy } from 'react'

const HomePage = lazy(() => import('@pages/home-page'))
const LoginPage = lazy(() => import('@pages/login-page'))
const VideoGalleryPage = lazy(() => import('@pages/video-gallery-page'))
const VideoUploadPage = lazy(() => import('@pages/video-upload-page'))
const VideoPlayerPage = lazy(() => import('@pages/video-player-page'))
const ProfilePage = lazy(() => import('@pages/profile-page'))
const NotFoundPage = lazy(() => import('@pages/not-found-page'))

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          {/* Public routes */}
          <Route path="/login" element={<LoginPage />} />
          
          {/* Protected routes */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <Layout />
              </ProtectedRoute>
            }
          >
            <Route index element={<HomePage />} />
            <Route path="videos" element={<VideoGalleryPage />} />
            <Route path="videos/:id" element={<VideoPlayerPage />} />
            <Route path="upload" element={<VideoUploadPage />} />
            <Route path="profile" element={<ProfilePage />} />
          </Route>
          
          {/* 404 page */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </div>
  )
}

export default App
