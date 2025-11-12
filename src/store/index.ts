import { configureStore } from '@reduxjs/toolkit'
import gameReducer from './slices/gameSlice'
import adminReducer from './slices/adminSlice'
import ttsReducer from './slices/ttsSlice'

export const store = configureStore({
  reducer: {
    game: gameReducer,
    admin: adminReducer,
    tts: ttsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these paths in the state for serializability checks
        // Set and SpeechSynthesisVoice are not serializable
        ignoredActions: ['game/setCurrentGame', 'game/addMatchedPair'],
        ignoredPaths: ['game.matchedPairs', 'tts.selectedVoice'],
      },
    }),
})

// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
