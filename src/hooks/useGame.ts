import { useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from '@/store'
import {
  setCurrentGame,
  selectWord,
  selectImage,
  setChecking,
  addMatchedPair,
  clearSelection,
  updateScore,
  setFeedback,
  clearFeedback,
  nextStep,
  prevStep,
  goToStep,
  resetGame,
} from '@/store/slices/gameSlice'
import { GameEngine } from '@/utils/gameEngine'
import { useMemo } from 'react'

/**
 * Custom hook for game logic and state management
 */
export const useGame = () => {
  const dispatch = useDispatch<AppDispatch>()
  const gameState = useSelector((state: RootState) => state.game)

  // Create game engine instance
  const gameEngine = useMemo(() => {
    if (!gameState.currentGame) return null
    return new GameEngine(gameState.currentGame)
  }, [gameState.currentGame])

  // Load game
  const loadGame = (game: Parameters<typeof setCurrentGame>[0]) => {
    dispatch(setCurrentGame(game))
  }

  // Handle word selection
  const handleSelectWord = (wordId: string) => {
    dispatch(selectWord(wordId))
  }

  // Handle image selection
  const handleSelectImage = (imageUrl: string) => {
    dispatch(selectImage(imageUrl))
  }

  // Check match
  const checkMatch = () => {
    if (!gameState.selectedWord || !gameState.selectedImage || !gameEngine) {
      return
    }

    dispatch(setChecking(true))

    const { isCorrect, points } = gameEngine.processMatch(
      gameState.selectedWord,
      gameState.selectedImage
    )

    if (isCorrect) {
      dispatch(addMatchedPair(gameState.selectedWord))
      dispatch(updateScore(points))
      dispatch(
        setFeedback({
          type: 'success',
          message: `Correct! +${points} points`,
        })
      )
    } else {
      dispatch(
        setFeedback({
          type: 'error',
          message: 'Try again!',
        })
      )
    }

    // Clear selection after delay
    setTimeout(() => {
      dispatch(clearSelection())
      dispatch(setChecking(false))
    }, 1000)
  }

  // Navigation
  const handleNextStep = () => {
    dispatch(nextStep())
  }

  const handlePrevStep = () => {
    dispatch(prevStep())
  }

  const handleGoToStep = (stepIndex: number) => {
    dispatch(goToStep(stepIndex))
  }

  // Reset game
  const handleResetGame = () => {
    dispatch(resetGame())
  }

  // Clear feedback
  const handleClearFeedback = () => {
    dispatch(clearFeedback())
  }

  // Get current step
  const currentStep = useMemo(() => {
    if (!gameState.currentGame || !gameState.currentGame.steps[gameState.currentStepIndex]) {
      return null
    }
    return gameState.currentGame.steps[gameState.currentStepIndex]
  }, [gameState.currentGame, gameState.currentStepIndex])

  // Check if step is complete
  const isStepComplete = useMemo(() => {
    if (!currentStep) return false
    return currentStep.words.every((word) => gameState.matchedPairs.has(word.id))
  }, [currentStep, gameState.matchedPairs])

  // Check if game is complete
  const isGameComplete = useMemo(() => {
    if (!gameState.currentGame) return false
    return (
      gameState.currentStepIndex === gameState.currentGame.steps.length - 1 && isStepComplete
    )
  }, [gameState.currentGame, gameState.currentStepIndex, isStepComplete])

  return {
    // State
    gameState,
    currentStep,
    isStepComplete,
    isGameComplete,
    gameEngine,

    // Actions
    loadGame,
    handleSelectWord,
    handleSelectImage,
    checkMatch,
    handleNextStep,
    handlePrevStep,
    handleGoToStep,
    handleResetGame,
    handleClearFeedback,
  }
}
