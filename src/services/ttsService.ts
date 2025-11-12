import { ttsManager } from '@/utils/ttsManager'
import type { TTSOptions } from '@/types'

/**
 * TTS Service - Wrapper around TTS Manager for easy use
 */

/**
 * Speak a word with pronunciation
 * @param word - The word to pronounce
 * @param options - Optional TTS settings
 */
export const speakWord = async (word: string, options?: Partial<TTSOptions>): Promise<void> => {
  return ttsManager.speak(word, options)
}

/**
 * Stop current speech
 */
export const stopSpeech = (): void => {
  ttsManager.stop()
}

/**
 * Check if TTS is currently speaking
 */
export const isSpeaking = (): boolean => {
  return ttsManager.isSpeaking()
}

/**
 * Get all available voices
 */
export const getAvailableVoices = (): SpeechSynthesisVoice[] => {
  return ttsManager.getVoices()
}

/**
 * Get currently selected voice
 */
export const getCurrentVoice = (): SpeechSynthesisVoice | null => {
  return ttsManager.getSelectedVoice()
}

/**
 * Set a specific voice
 */
export const setVoice = (voice: SpeechSynthesisVoice): void => {
  ttsManager.setVoice(voice)
}

/**
 * Check if browser supports TTS
 */
export const isTTSSupported = (): boolean => {
  return typeof window !== 'undefined' && 'speechSynthesis' in window
}

export default {
  speakWord,
  stopSpeech,
  isSpeaking,
  getAvailableVoices,
  getCurrentVoice,
  setVoice,
  isTTSSupported,
}
