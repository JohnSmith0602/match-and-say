import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { BookOpen } from 'lucide-react'
import type { Series } from '@/types'
import { getAllSeries } from '@/services/seriesService'

export default function HomePage() {
  const [series, setSeries] = useState<Series[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadSeries = async () => {
      setLoading(true)
      const result = await getAllSeries()

      if (result.success && result.data) {
        setSeries(result.data)
      } else {
        setError(result.error || 'Failed to load series')
      }

      setLoading(false)
    }

    loadSeries()
  }, [])

  return (
    <div className="container mx-auto px-4 py-8">
      <header className="mb-12 text-center">
        <h1 className="mb-4 text-5xl font-bold text-blue-600">Match and Say</h1>
        <p className="text-xl text-gray-600">Learn English with fun matching games!</p>
      </header>

      <div className="mb-8 flex items-center justify-between">
        <h2 className="text-3xl font-bold text-gray-800">Choose a Series</h2>
        <Link
          to="/admin"
          className="rounded-lg bg-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-300"
        >
          Admin
        </Link>
      </div>

      {loading && (
        <div className="text-center">
          <p className="text-lg text-gray-600">Loading series...</p>
        </div>
      )}

      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-center">
          <p className="text-red-600">{error}</p>
        </div>
      )}

      {!loading && !error && series.length === 0 && (
        <div className="rounded-lg bg-yellow-50 p-8 text-center">
          <p className="mb-4 text-lg text-gray-700">No series available yet.</p>
          <Link
            to="/admin"
            className="inline-block rounded-lg bg-blue-500 px-6 py-3 font-semibold text-white transition hover:bg-blue-600"
          >
            Go to Admin to Add Series
          </Link>
        </div>
      )}

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {series.map((item) => (
          <Link
            key={item.id}
            to={`/series/${item.id}`}
            className="game-card group flex items-center space-x-4 hover:border-blue-400"
          >
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 group-hover:bg-blue-200">
              <BookOpen className="h-8 w-8 text-blue-600" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gray-800">{item.name}</h3>
              <p className="text-sm text-gray-500">Tap to start learning</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
