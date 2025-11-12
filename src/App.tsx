import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import SeriesDetailPage from './pages/SeriesDetailPage'
import StoryDetailPage from './pages/StoryDetailPage'
import GamePlayPage from './pages/GamePlayPage'
import AdminDashboard from './pages/admin/Dashboard'
import SeriesManagement from './pages/admin/SeriesManagement'
import GameManagement from './pages/admin/GameManagement'

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-purple-50">
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/series/:seriesId" element={<SeriesDetailPage />} />
        <Route path="/story/:storyId" element={<StoryDetailPage />} />
        <Route path="/game/:gameId" element={<GamePlayPage />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/series" element={<SeriesManagement />} />
        <Route path="/admin/series/:id" element={<SeriesManagement />} />
        <Route path="/admin/story/:id" element={<SeriesManagement />} />
        <Route path="/admin/game/:id" element={<GameManagement />} />
      </Routes>
    </div>
  )
}

export default App
