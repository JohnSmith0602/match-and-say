import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { MatchGame, GameState, FeedbackMessage } from '@/types'

const initialState: GameState = {
  currentGame: null,
  currentStepIndex: 0,
  score: 0,
  selectedWord: null,
  selectedImage: null,
  isChecking: false,
  matchedPairs: new Set<string>(),
  feedback: null,
}

const gameSlice = createSlice({
  name: 'game',
  initialState,
  reducers: {
    setCurrentGame: (state, action: PayloadAction<MatchGame>) => {
      state.currentGame = action.payload
      state.currentStepIndex = 0
      state.score = 0
      state.matchedPairs = new Set()
      state.selectedWord = null
      state.selectedImage = null
      state.feedback = null
    },

    selectWord: (state, action: PayloadAction<string>) => {
      state.selectedWord = action.payload
      state.feedback = null
    },

    selectImage: (state, action: PayloadAction<string>) => {
      state.selectedImage = action.payload
      state.feedback = null
    },

    setChecking: (state, action: PayloadAction<boolean>) => {
      state.isChecking = action.payload
    },

    addMatchedPair: (state, action: PayloadAction<string>) => {
      state.matchedPairs.add(action.payload)
    },

    clearSelection: (state) => {
      state.selectedWord = null
      state.selectedImage = null
    },

    updateScore: (state, action: PayloadAction<number>) => {
      state.score += action.payload
    },

    setFeedback: (state, action: PayloadAction<FeedbackMessage>) => {
      state.feedback = action.payload
    },

    clearFeedback: (state) => {
      state.feedback = null
    },

    nextStep: (state) => {
      if (state.currentGame && state.currentStepIndex < state.currentGame.steps.length - 1) {
        state.currentStepIndex += 1
        state.selectedWord = null
        state.selectedImage = null
        state.matchedPairs = new Set()
        state.feedback = null
      }
    },

    prevStep: (state) => {
      if (state.currentStepIndex > 0) {
        state.currentStepIndex -= 1
        state.selectedWord = null
        state.selectedImage = null
        state.matchedPairs = new Set()
        state.feedback = null
      }
    },

    goToStep: (state, action: PayloadAction<number>) => {
      if (state.currentGame && action.payload >= 0 && action.payload < state.currentGame.steps.length) {
        state.currentStepIndex = action.payload
        state.selectedWord = null
        state.selectedImage = null
        state.matchedPairs = new Set()
        state.feedback = null
      }
    },

    resetGame: () => {
      return { ...initialState }
    },
  },
})

export const {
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
} = gameSlice.actions

export default gameSlice.reducer
