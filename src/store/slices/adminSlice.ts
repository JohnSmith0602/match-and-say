import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { AdminState, Series, Story, MatchGame, EditingItem } from '@/types'

const initialState: AdminState = {
  series: [],
  stories: [],
  games: [],
  currentEditingItem: null,
  isLoading: false,
  error: null,
}

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    // Series Actions
    setSeries: (state, action: PayloadAction<Series[]>) => {
      state.series = action.payload
    },

    addSeries: (state, action: PayloadAction<Series>) => {
      state.series.push(action.payload)
      state.series.sort((a, b) => a.order - b.order)
    },

    updateSeries: (state, action: PayloadAction<Series>) => {
      const index = state.series.findIndex((s) => s.id === action.payload.id)
      if (index !== -1) {
        state.series[index] = action.payload
        state.series.sort((a, b) => a.order - b.order)
      }
    },

    deleteSeries: (state, action: PayloadAction<string>) => {
      state.series = state.series.filter((s) => s.id !== action.payload)
    },

    // Story Actions
    setStories: (state, action: PayloadAction<Story[]>) => {
      state.stories = action.payload
    },

    addStory: (state, action: PayloadAction<Story>) => {
      state.stories.push(action.payload)
      state.stories.sort((a, b) => a.order - b.order)
    },

    updateStory: (state, action: PayloadAction<Story>) => {
      const index = state.stories.findIndex((s) => s.id === action.payload.id)
      if (index !== -1) {
        state.stories[index] = action.payload
        state.stories.sort((a, b) => a.order - b.order)
      }
    },

    deleteStory: (state, action: PayloadAction<string>) => {
      state.stories = state.stories.filter((s) => s.id !== action.payload)
    },

    // Game Actions
    setGames: (state, action: PayloadAction<MatchGame[]>) => {
      state.games = action.payload
    },

    addGame: (state, action: PayloadAction<MatchGame>) => {
      state.games.push(action.payload)
    },

    updateGame: (state, action: PayloadAction<MatchGame>) => {
      const index = state.games.findIndex((g) => g.id === action.payload.id)
      if (index !== -1) {
        state.games[index] = action.payload
      }
    },

    deleteGame: (state, action: PayloadAction<string>) => {
      state.games = state.games.filter((g) => g.id !== action.payload)
    },

    // Editing Actions
    setEditingItem: (state, action: PayloadAction<EditingItem | null>) => {
      state.currentEditingItem = action.payload
    },

    clearEditingItem: (state) => {
      state.currentEditingItem = null
    },

    // Loading and Error Actions
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload
    },

    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
    },

    clearError: (state) => {
      state.error = null
    },
  },
})

export const {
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
} = adminSlice.actions

export default adminSlice.reducer
