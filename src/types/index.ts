// Core Data Models

export interface Series {
  id: string
  name: string // e.g., "Bird and Kip"
  order: number // Sort order
  createdAt: Date
  updatedAt: Date
}

export interface Story {
  id: string
  seriesId: string // Parent series ID
  title: string // e.g., "A new neighbour"
  order: number // Order within series
  createdAt: Date
  updatedAt: Date
}

export interface MatchGame {
  id: string
  storyId: string // Parent story ID
  title: string // Game title
  steps: MatchStep[] // Game steps array
  totalScore: number // Total possible score
  createdAt: Date
  updatedAt: Date
}

export interface MatchStep {
  id: string
  stepNumber: number // Step number (1, 2, 3...) for pagination
  words: WordItem[] // Word list (typically 3)
  scorePerMatch: number // Points per correct match
}

export interface WordItem {
  id: string
  word: string // English word
  imageUrl: string // Corresponding image URL
  translation?: string // Chinese translation (optional)
}

// Game State Types

export interface GameState {
  currentGame: MatchGame | null
  currentStepIndex: number // Current step index for pagination
  score: number
  selectedWord: string | null
  selectedImage: string | null
  isChecking: boolean
  matchedPairs: Set<string> // Successfully matched word IDs
  feedback: FeedbackMessage | null
}

export interface FeedbackMessage {
  type: 'success' | 'error' | 'info'
  message: string
}

export interface GameResult {
  totalScore: number
  maxScore: number
  percentage: number
  completedAt: Date
}

// Admin State Types

export interface AdminState {
  series: Series[]
  stories: Story[]
  games: MatchGame[]
  currentEditingItem: EditingItem | null
  isLoading: boolean
  error: string | null
}

export interface EditingItem {
  type: 'series' | 'story' | 'game'
  data: Series | Story | MatchGame
}

// TTS Types

export interface TTSState {
  isPlaying: boolean
  currentWord: string | null
  isSupported: boolean
  selectedVoice: SpeechSynthesisVoice | null
  error: string | null
}

export interface TTSOptions {
  lang?: string
  rate?: number // 0.1-10, default 1
  pitch?: number // 0-2, default 1
  volume?: number // 0-1, default 1
}

// API Response Types

export interface ApiResponse<T> {
  data: T | null
  error: string | null
  success: boolean
}

// Form Types for Admin

export interface SeriesFormData {
  name: string
  order: number
}

export interface StoryFormData {
  seriesId: string
  title: string
  order: number
}

export interface GameFormData {
  storyId: string
  title: string
  steps: MatchStepFormData[]
}

export interface MatchStepFormData {
  stepNumber: number
  words: WordItemFormData[]
  scorePerMatch: number
}

export interface WordItemFormData {
  word: string
  imageUrl: string
  translation?: string
}

// Utility Types

export type LoadingState = 'idle' | 'loading' | 'succeeded' | 'failed'

export interface PaginationInfo {
  currentPage: number
  totalPages: number
  hasNext: boolean
  hasPrevious: boolean
}
