import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { TTSState } from '@/types'

const initialState: TTSState = {
  isPlaying: false,
  currentWord: null,
  isSupported: typeof window !== 'undefined' && 'speechSynthesis' in window,
  selectedVoice: null,
  error: null,
}

const ttsSlice = createSlice({
  name: 'tts',
  initialState,
  reducers: {
    setPlaying: (state, action: PayloadAction<boolean>) => {
      state.isPlaying = action.payload
      if (!action.payload) {
        state.currentWord = null
      }
    },

    setCurrentWord: (state, action: PayloadAction<string | null>) => {
      state.currentWord = action.payload
    },

    setSelectedVoice: (state, action: PayloadAction<SpeechSynthesisVoice | null>) => {
      state.selectedVoice = action.payload
    },

    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload
    },

    clearError: (state) => {
      state.error = null
    },

    stopSpeaking: (state) => {
      state.isPlaying = false
      state.currentWord = null
    },
  },
})

export const { setPlaying, setCurrentWord, setSelectedVoice, setError, clearError, stopSpeaking } =
  ttsSlice.actions

export default ttsSlice.reducer
