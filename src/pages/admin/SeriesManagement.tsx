import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function SeriesManagement() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        to="/admin"
        className="mb-6 inline-flex items-center text-blue-600 transition hover:text-blue-700"
      >
        <ArrowLeft className="mr-2 h-5 w-5" />
        Back to Dashboard
      </Link>

      <header className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Series Management</h1>
        <p className="text-gray-600">Create, edit, and manage series</p>
      </header>

      <div className="rounded-lg bg-white p-8 shadow-lg">
        <p className="text-center text-gray-600">
          Series management interface will be implemented in Phase 2.
        </p>
      </div>
    </div>
  )
}
