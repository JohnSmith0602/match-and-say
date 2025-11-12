import type { MatchGame, MatchStep, GameResult } from '@/types'

/**
 * Game Engine for Match and Say
 * Handles game logic, matching, and scoring
 */
export class GameEngine {
  private game: MatchGame
  private currentStepIndex: number = 0
  private score: number = 0
  private matchedPairs: Set<string> = new Set()
  private attempts: Map<string, number> = new Map()

  constructor(game: MatchGame) {
    this.game = game
  }

  /**
   * Get current step
   */
  getCurrentStep(): MatchStep | null {
    if (this.currentStepIndex < 0 || this.currentStepIndex >= this.game.steps.length) {
      return null
    }
    return this.game.steps[this.currentStepIndex]
  }

  /**
   * Check if word and image match
   * @param wordId - Selected word ID
   * @param imageUrl - Selected image URL
   * @returns True if match is correct
   */
  checkMatch(wordId: string, imageUrl: string): boolean {
    const currentStep = this.getCurrentStep()
    if (!currentStep) return false

    const word = currentStep.words.find((w) => w.id === wordId)
    if (!word) return false

    return word.imageUrl === imageUrl
  }

  /**
   * Calculate score for a match attempt
   * @param isCorrect - Whether the match was correct
   * @param wordId - Word ID for tracking attempts
   * @returns Points earned
   */
  calculateScore(isCorrect: boolean, wordId: string): number {
    if (!isCorrect) {
      // Track attempts for this word
      const currentAttempts = this.attempts.get(wordId) || 0
      this.attempts.set(wordId, currentAttempts + 1)
      return 0
    }

    const currentStep = this.getCurrentStep()
    if (!currentStep) return 0

    // Calculate score based on attempts
    const attempts = this.attempts.get(wordId) || 0
    let points = currentStep.scorePerMatch

    // Reduce points for multiple attempts (optional penalty)
    if (attempts > 0) {
      points = Math.max(Math.floor(points * 0.7), 1)
    }

    this.score += points
    this.matchedPairs.add(wordId)

    return points
  }

  /**
   * Process a match attempt
   * @param wordId - Selected word ID
   * @param imageUrl - Selected image URL
   * @returns Object with match result and points earned
   */
  processMatch(wordId: string, imageUrl: string): { isCorrect: boolean; points: number } {
    const isCorrect = this.checkMatch(wordId, imageUrl)
    const points = this.calculateScore(isCorrect, wordId)

    return { isCorrect, points }
  }

  /**
   * Check if current step is complete
   */
  isStepComplete(): boolean {
    const currentStep = this.getCurrentStep()
    if (!currentStep) return false

    return currentStep.words.every((word) => this.matchedPairs.has(word.id))
  }

  /**
   * Move to next step
   * @returns True if successfully moved to next step
   */
  nextStep(): boolean {
    if (this.currentStepIndex >= this.game.steps.length - 1) {
      return false
    }

    this.currentStepIndex++
    this.matchedPairs.clear()
    this.attempts.clear()
    return true
  }

  /**
   * Move to previous step
   * @returns True if successfully moved to previous step
   */
  prevStep(): boolean {
    if (this.currentStepIndex <= 0) {
      return false
    }

    this.currentStepIndex--
    this.matchedPairs.clear()
    this.attempts.clear()
    return true
  }

  /**
   * Jump to a specific step
   * @param stepIndex - Target step index
   * @returns True if successfully jumped to step
   */
  goToStep(stepIndex: number): boolean {
    if (stepIndex < 0 || stepIndex >= this.game.steps.length) {
      return false
    }

    this.currentStepIndex = stepIndex
    this.matchedPairs.clear()
    this.attempts.clear()
    return true
  }

  /**
   * Check if game is complete
   */
  isGameComplete(): boolean {
    return this.currentStepIndex === this.game.steps.length - 1 && this.isStepComplete()
  }

  /**
   * Get game result
   */
  getGameResult(): GameResult {
    const maxScore = this.game.totalScore
    const percentage = maxScore > 0 ? Math.round((this.score / maxScore) * 100) : 0

    return {
      totalScore: this.score,
      maxScore,
      percentage,
      completedAt: new Date(),
    }
  }

  /**
   * Get current game state
   */
  getState() {
    return {
      game: this.game,
      currentStepIndex: this.currentStepIndex,
      score: this.score,
      matchedPairs: Array.from(this.matchedPairs),
      totalSteps: this.game.steps.length,
      isComplete: this.isGameComplete(),
    }
  }

  /**
   * Reset game to initial state
   */
  reset(): void {
    this.currentStepIndex = 0
    this.score = 0
    this.matchedPairs.clear()
    this.attempts.clear()
  }

  /**
   * Get current score
   */
  getScore(): number {
    return this.score
  }

  /**
   * Get matched pairs
   */
  getMatchedPairs(): Set<string> {
    return this.matchedPairs
  }

  /**
   * Get current step index
   */
  getCurrentStepIndex(): number {
    return this.currentStepIndex
  }

  /**
   * Check if word is already matched
   */
  isWordMatched(wordId: string): boolean {
    return this.matchedPairs.has(wordId)
  }
}
