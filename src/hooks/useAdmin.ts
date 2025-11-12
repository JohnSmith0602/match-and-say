import { useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from '@/store'
import {
  setSeries,
  addSeries,
  updateSeries,
  deleteSeries,
  setStories,
  addStory,
  updateStory,
  deleteStory,
  setGames,
  addGame,
  updateGame,
  deleteGame,
  setEditingItem,
  clearEditingItem,
  setLoading,
  setError,
  clearError,
} from '@/store/slices/adminSlice'
import type { Series, Story, MatchGame, EditingItem } from '@/types'

/**
 * Custom hook for admin operations
 */
export const useAdmin = () => {
  const dispatch = useDispatch<AppDispatch>()
  const adminState = useSelector((state: RootState) => state.admin)

  // Series operations
  const loadSeries = (series: Series[]) => {
    dispatch(setSeries(series))
  }

  const createSeries = (series: Series) => {
    dispatch(addSeries(series))
  }

  const editSeries = (series: Series) => {
    dispatch(updateSeries(series))
  }

  const removeSeries = (seriesId: string) => {
    dispatch(deleteSeries(seriesId))
  }

  // Story operations
  const loadStories = (stories: Story[]) => {
    dispatch(setStories(stories))
  }

  const createStory = (story: Story) => {
    dispatch(addStory(story))
  }

  const editStory = (story: Story) => {
    dispatch(updateStory(story))
  }

  const removeStory = (storyId: string) => {
    dispatch(deleteStory(storyId))
  }

  // Game operations
  const loadGames = (games: MatchGame[]) => {
    dispatch(setGames(games))
  }

  const createGame = (game: MatchGame) => {
    dispatch(addGame(game))
  }

  const editGame = (game: MatchGame) => {
    dispatch(updateGame(game))
  }

  const removeGame = (gameId: string) => {
    dispatch(deleteGame(gameId))
  }

  // Editing operations
  const startEditing = (item: EditingItem) => {
    dispatch(setEditingItem(item))
  }

  const stopEditing = () => {
    dispatch(clearEditingItem())
  }

  // Loading and error operations
  const showLoading = (loading: boolean) => {
    dispatch(setLoading(loading))
  }

  const showError = (error: string) => {
    dispatch(setError(error))
  }

  const hideError = () => {
    dispatch(clearError())
  }

  // Helper: Get stories by series ID
  const getStoriesBySeriesId = (seriesId: string) => {
    return adminState.stories.filter((story) => story.seriesId === seriesId)
  }

  // Helper: Get games by story ID
  const getGamesByStoryId = (storyId: string) => {
    return adminState.games.filter((game) => game.storyId === storyId)
  }

  return {
    // State
    adminState,

    // Series operations
    loadSeries,
    createSeries,
    editSeries,
    removeSeries,

    // Story operations
    loadStories,
    createStory,
    editStory,
    removeStory,

    // Game operations
    loadGames,
    createGame,
    editGame,
    removeGame,

    // Editing operations
    startEditing,
    stopEditing,

    // Loading and error operations
    showLoading,
    showError,
    hideError,

    // Helpers
    getStoriesBySeriesId,
    getGamesByStoryId,
  }
}
