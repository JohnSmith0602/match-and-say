import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  Timestamp,
} from 'firebase/firestore'
import { db } from './firebase'
import type { MatchGame, MatchStep, ApiResponse } from '@/types'

const COLLECTION_NAME = 'games'

/**
 * Get all games
 */
export const getAllGames = async (): Promise<ApiResponse<MatchGame[]>> => {
  try {
    const querySnapshot = await getDocs(collection(db, COLLECTION_NAME))

    const games: MatchGame[] = querySnapshot.docs.map((doc) => {
      const data = doc.data()
      return {
        id: doc.id,
        storyId: data.storyId,
        title: data.title,
        steps: data.steps || [],
        totalScore: data.totalScore,
        createdAt: data.createdAt?.toDate() || new Date(),
        updatedAt: data.updatedAt?.toDate() || new Date(),
      }
    })

    return { data: games, error: null, success: true }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to fetch games'
    console.error('Error fetching games:', error)
    return { data: null, error: errorMessage, success: false }
  }
}

/**
 * Get games by story ID
 */
export const getGamesByStoryId = async (storyId: string): Promise<ApiResponse<MatchGame[]>> => {
  try {
    const q = query(collection(db, COLLECTION_NAME), where('storyId', '==', storyId))
    const querySnapshot = await getDocs(q)

    const games: MatchGame[] = querySnapshot.docs.map((doc) => {
      const data = doc.data()
      return {
        id: doc.id,
        storyId: data.storyId,
        title: data.title,
        steps: data.steps || [],
        totalScore: data.totalScore,
        createdAt: data.createdAt?.toDate() || new Date(),
        updatedAt: data.updatedAt?.toDate() || new Date(),
      }
    })

    return { data: games, error: null, success: true }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to fetch games'
    console.error('Error fetching games:', error)
    return { data: null, error: errorMessage, success: false }
  }
}

/**
 * Get game by ID
 */
export const getGameById = async (id: string): Promise<ApiResponse<MatchGame>> => {
  try {
    const docRef = doc(db, COLLECTION_NAME, id)
    const docSnap = await getDoc(docRef)

    if (!docSnap.exists()) {
      return { data: null, error: 'Game not found', success: false }
    }

    const data = docSnap.data()
    const game: MatchGame = {
      id: docSnap.id,
      storyId: data.storyId,
      title: data.title,
      steps: data.steps || [],
      totalScore: data.totalScore,
      createdAt: data.createdAt?.toDate() || new Date(),
      updatedAt: data.updatedAt?.toDate() || new Date(),
    }

    return { data: game, error: null, success: true }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to fetch game'
    console.error('Error fetching game:', error)
    return { data: null, error: errorMessage, success: false }
  }
}

/**
 * Create new game
 */
export const createGame = async (
  storyId: string,
  title: string,
  steps: MatchStep[]
): Promise<ApiResponse<MatchGame>> => {
  try {
    // Calculate total score
    const totalScore = steps.reduce(
      (sum, step) => sum + step.words.length * step.scorePerMatch,
      0
    )

    const now = Timestamp.now()
    const newGame = {
      storyId,
      title,
      steps,
      totalScore,
      createdAt: now,
      updatedAt: now,
    }

    const docRef = await addDoc(collection(db, COLLECTION_NAME), newGame)

    const game: MatchGame = {
      id: docRef.id,
      storyId,
      title,
      steps,
      totalScore,
      createdAt: now.toDate(),
      updatedAt: now.toDate(),
    }

    return { data: game, error: null, success: true }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to create game'
    console.error('Error creating game:', error)
    return { data: null, error: errorMessage, success: false }
  }
}

/**
 * Update game
 */
export const updateGame = async (
  id: string,
  updates: Partial<Pick<MatchGame, 'title' | 'steps' | 'storyId'>>
): Promise<ApiResponse<MatchGame>> => {
  try {
    const docRef = doc(db, COLLECTION_NAME, id)

    // Recalculate total score if steps were updated
    let updateData: any = {
      ...updates,
      updatedAt: Timestamp.now(),
    }

    if (updates.steps) {
      updateData.totalScore = updates.steps.reduce(
        (sum, step) => sum + step.words.length * step.scorePerMatch,
        0
      )
    }

    await updateDoc(docRef, updateData)

    const result = await getGameById(id)
    return result
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to update game'
    console.error('Error updating game:', error)
    return { data: null, error: errorMessage, success: false }
  }
}

/**
 * Delete game
 */
export const deleteGame = async (id: string): Promise<ApiResponse<boolean>> => {
  try {
    const docRef = doc(db, COLLECTION_NAME, id)
    await deleteDoc(docRef)

    return { data: true, error: null, success: true }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to delete game'
    console.error('Error deleting game:', error)
    return { data: false, error: errorMessage, success: false }
  }
}
