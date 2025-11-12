import type { TTSOptions } from '@/types'

/**
 * Text-to-Speech Manager using Web Speech API
 * Handles word pronunciation with English voice
 */
export class TextToSpeechManager {
  private synth: SpeechSynthesis
  private voices: SpeechSynthesisVoice[] = []
  private selectedVoice: SpeechSynthesisVoice | null = null
  private defaultOptions: Required<TTSOptions> = {
    lang: 'en-US',
    rate: 0.9,
    pitch: 1,
    volume: 1,
  }

  constructor() {
    this.synth = window.speechSynthesis
    this.loadVoices()
  }

  /**
   * Load available voices and select English voice
   */
  private loadVoices(): void {
    this.voices = this.synth.getVoices()

    // Select English voice (prefer US English)
    this.selectedVoice =
      this.voices.find((voice) => voice.lang === 'en-US') ||
      this.voices.find((voice) => voice.lang.startsWith('en')) ||
      this.voices[0] ||
      null

    // Some browsers need to wait for voiceschanged event
    if (this.voices.length === 0) {
      this.synth.addEventListener('voiceschanged', () => {
        this.voices = this.synth.getVoices()
        this.selectedVoice =
          this.voices.find((v) => v.lang === 'en-US') ||
          this.voices.find((v) => v.lang.startsWith('en')) ||
          this.voices[0] ||
          null
      })
    }
  }

  /**
   * Speak a word with pronunciation
   * @param word - The word to pronounce
   * @param options - Optional TTS settings
   * @returns Promise that resolves when speech ends
   */
  speak(word: string, options?: Partial<TTSOptions>): Promise<void> {
    return new Promise((resolve, reject) => {
      // Stop current speech
      this.synth.cancel()

      const utterance = new SpeechSynthesisUtterance(word)
      const mergedOptions = { ...this.defaultOptions, ...options }

      utterance.voice = this.selectedVoice
      utterance.lang = mergedOptions.lang
      utterance.rate = mergedOptions.rate
      utterance.pitch = mergedOptions.pitch
      utterance.volume = mergedOptions.volume

      utterance.onend = () => resolve()
      utterance.onerror = (error) => reject(error)

      this.synth.speak(utterance)
    })
  }

  /**
   * Stop current speech
   */
  stop(): void {
    this.synth.cancel()
  }

  /**
   * Check if TTS is currently speaking
   */
  isSpeaking(): boolean {
    return this.synth.speaking
  }

  /**
   * Get all available voices
   */
  getVoices(): SpeechSynthesisVoice[] {
    return this.voices
  }

  /**
   * Set a specific voice
   */
  setVoice(voice: SpeechSynthesisVoice): void {
    this.selectedVoice = voice
  }

  /**
   * Get currently selected voice
   */
  getSelectedVoice(): SpeechSynthesisVoice | null {
    return this.selectedVoice
  }

  /**
   * Check if browser supports TTS
   */
  static isSupported(): boolean {
    return 'speechSynthesis' in window
  }
}

// Create singleton instance
export const ttsManager = new TextToSpeechManager()
