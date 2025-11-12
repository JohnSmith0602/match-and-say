import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, BookOpen } from 'lucide-react'
import type { Series, Story } from '@/types'
import { getSeriesById } from '@/services/seriesService'
import { getStoriesBySeriesId } from '@/services/storyService'

export default function SeriesDetailPage() {
  const { seriesId } = useParams<{ seriesId: string }>()
  const [series, setSeries] = useState<Series | null>(null)
  const [stories, setStories] = useState<Story[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadData = async () => {
      if (!seriesId) return

      setLoading(true)

      const [seriesResult, storiesResult] = await Promise.all([
        getSeriesById(seriesId),
        getStoriesBySeriesId(seriesId),
      ])

      if (seriesResult.success && seriesResult.data) {
        setSeries(seriesResult.data)
      } else {
        setError(seriesResult.error || 'Failed to load series')
      }

      if (storiesResult.success && storiesResult.data) {
        setStories(storiesResult.data)
      }

      setLoading(false)
    }

    loadData()
  }, [seriesId])

  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        to="/"
        className="mb-6 inline-flex items-center text-blue-600 transition hover:text-blue-700"
      >
        <ArrowLeft className="mr-2 h-5 w-5" />
        Back to Series
      </Link>

      {loading && (
        <div className="text-center">
          <p className="text-lg text-gray-600">Loading stories...</p>
        </div>
      )}

      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-center">
          <p className="text-red-600">{error}</p>
        </div>
      )}

      {!loading && series && (
        <>
          <header className="mb-12 text-center">
            <h1 className="mb-2 text-4xl font-bold text-blue-600">{series.name}</h1>
            <p className="text-lg text-gray-600">Choose a story to start learning</p>
          </header>

          {stories.length === 0 && (
            <div className="rounded-lg bg-yellow-50 p-8 text-center">
              <p className="text-lg text-gray-700">No stories available in this series yet.</p>
            </div>
          )}

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {stories.map((story, index) => (
              <Link
                key={story.id}
                to={`/story/${story.id}`}
                className="game-card hover:border-purple-400"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 text-sm font-bold text-purple-600">
                    {index + 1}
                  </span>
                  <BookOpen className="h-6 w-6 text-purple-400" />
                </div>
                <h3 className="text-lg font-bold text-gray-800">{story.title}</h3>
                <p className="mt-2 text-sm text-gray-500">Tap to view games</p>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
