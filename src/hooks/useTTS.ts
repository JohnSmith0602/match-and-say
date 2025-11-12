import { useDispatch, useSelector } from 'react-redux'
import type { RootState, AppDispatch } from '@/store'
import { setPlaying, setCurrentWord, setError, clearError, stopSpeaking } from '@/store/slices/ttsSlice'
import { ttsManager } from '@/utils/ttsManager'
import type { TTSOptions } from '@/types'

/**
 * Custom hook for Text-to-Speech functionality
 */
export const useTTS = () => {
  const dispatch = useDispatch<AppDispatch>()
  const ttsState = useSelector((state: RootState) => state.tts)

  /**
   * Speak a word
   */
  const speak = async (word: string, options?: Partial<TTSOptions>) => {
    if (!ttsState.isSupported) {
      dispatch(setError('Text-to-Speech is not supported in this browser'))
      return
    }

    try {
      dispatch(setPlaying(true))
      dispatch(setCurrentWord(word))
      dispatch(clearError())

      await ttsManager.speak(word, options)

      dispatch(setPlaying(false))
      dispatch(setCurrentWord(null))
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to play speech'
      dispatch(setError(errorMessage))
      dispatch(setPlaying(false))
      dispatch(setCurrentWord(null))
    }
  }

  /**
   * Stop current speech
   */
  const stop = () => {
    ttsManager.stop()
    dispatch(stopSpeaking())
  }

  /**
   * Check if currently speaking
   */
  const isSpeaking = () => {
    return ttsManager.isSpeaking()
  }

  /**
   * Get available voices
   */
  const getVoices = () => {
    return ttsManager.getVoices()
  }

  return {
    // State
    ttsState,

    // Actions
    speak,
    stop,
    isSpeaking,
    getVoices,
  }
}
