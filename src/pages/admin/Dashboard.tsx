import { Link } from 'react-router-dom'
import { BookOpen, FileText, Gamepad2, ArrowLeft } from 'lucide-react'

export default function AdminDashboard() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Link to="/" className="mb-6 inline-flex items-center text-blue-600 transition hover:text-blue-700">
        <ArrowLeft className="mr-2 h-5 w-5" />
        Back to Home
      </Link>

      <header className="mb-12 text-center">
        <h1 className="mb-4 text-4xl font-bold text-gray-800">Admin Dashboard</h1>
        <p className="text-lg text-gray-600">Manage series, stories, and games</p>
      </header>

      <div className="grid gap-6 md:grid-cols-3">
        <Link
          to="/admin/series"
          className="game-card hover:border-blue-400"
        >
          <BookOpen className="mb-4 h-12 w-12 text-blue-500" />
          <h3 className="mb-2 text-xl font-bold text-gray-800">Manage Series</h3>
          <p className="text-gray-600">Create and edit series</p>
        </Link>

        <div className="game-card opacity-50">
          <FileText className="mb-4 h-12 w-12 text-purple-500" />
          <h3 className="mb-2 text-xl font-bold text-gray-800">Manage Stories</h3>
          <p className="text-gray-600">Coming soon</p>
        </div>

        <Link
          to="/admin/game/new"
          className="game-card hover:border-green-400"
        >
          <Gamepad2 className="mb-4 h-12 w-12 text-green-500" />
          <h3 className="mb-2 text-xl font-bold text-gray-800">Manage Games</h3>
          <p className="text-gray-600">Create and edit games</p>
        </Link>
      </div>
    </div>
  )
}
