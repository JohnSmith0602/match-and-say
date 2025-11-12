import { useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

export default function GamePlayPage() {
  const { gameId } = useParams<{ gameId: string }>()

  useEffect(() => {
    // TODO: Load game data and initialize game engine
    console.log('Loading game:', gameId)
  }, [gameId])

  return (
    <div className="container mx-auto px-4 py-8">
      <Link to="/" className="mb-6 inline-flex items-center text-blue-600 transition hover:text-blue-700">
        <ArrowLeft className="mr-2 h-5 w-5" />
        Back
      </Link>

      <div className="rounded-lg bg-white p-8 text-center shadow-lg">
        <h1 className="mb-4 text-3xl font-bold text-gray-800">Game Play Page</h1>
        <p className="text-gray-600">Game ID: {gameId}</p>
        <p className="mt-4 text-sm text-gray-500">
          Game interface will be implemented in the next phase.
        </p>
      </div>
    </div>
  )
}
