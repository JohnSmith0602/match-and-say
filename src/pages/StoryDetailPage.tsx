import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ArrowLeft, Gamepad2 } from 'lucide-react'
import type { Story, MatchGame } from '@/types'
import { getStoryById } from '@/services/storyService'
import { getGamesByStoryId } from '@/services/gameService'

export default function StoryDetailPage() {
  const { storyId } = useParams<{ storyId: string }>()
  const [story, setStory] = useState<Story | null>(null)
  const [games, setGames] = useState<MatchGame[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const loadData = async () => {
      if (!storyId) return

      setLoading(true)

      const [storyResult, gamesResult] = await Promise.all([
        getStoryById(storyId),
        getGamesByStoryId(storyId),
      ])

      if (storyResult.success && storyResult.data) {
        setStory(storyResult.data)
      } else {
        setError(storyResult.error || 'Failed to load story')
      }

      if (gamesResult.success && gamesResult.data) {
        setGames(gamesResult.data)
      }

      setLoading(false)
    }

    loadData()
  }, [storyId])

  return (
    <div className="container mx-auto px-4 py-8">
      <Link
        to={story ? `/series/${story.seriesId}` : '/'}
        className="mb-6 inline-flex items-center text-blue-600 transition hover:text-blue-700"
      >
        <ArrowLeft className="mr-2 h-5 w-5" />
        Back to Stories
      </Link>

      {loading && (
        <div className="text-center">
          <p className="text-lg text-gray-600">Loading games...</p>
        </div>
      )}

      {error && (
        <div className="rounded-lg bg-red-50 p-4 text-center">
          <p className="text-red-600">{error}</p>
        </div>
      )}

      {!loading && story && (
        <>
          <header className="mb-12 text-center">
            <h1 className="mb-2 text-4xl font-bold text-purple-600">{story.title}</h1>
            <p className="text-lg text-gray-600">Choose a game to play</p>
          </header>

          {games.length === 0 && (
            <div className="rounded-lg bg-yellow-50 p-8 text-center">
              <p className="text-lg text-gray-700">No games available for this story yet.</p>
            </div>
          )}

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {games.map((game) => (
              <Link
                key={game.id}
                to={`/game/${game.id}`}
                className="game-card hover:border-green-400"
              >
                <div className="mb-4 flex items-center justify-between">
                  <Gamepad2 className="h-8 w-8 text-green-500" />
                  <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-semibold text-green-700">
                    {game.steps.length} steps
                  </span>
                </div>
                <h3 className="mb-2 text-xl font-bold text-gray-800">{game.title}</h3>
                <p className="mb-3 text-sm text-gray-500">
                  Total Score: {game.totalScore} points
                </p>
                <button className="child-button w-full bg-green-500 text-white hover:bg-green-600">
                  Start Game
                </button>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  )
}
