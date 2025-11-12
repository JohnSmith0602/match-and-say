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
  orderBy,
  Timestamp,
} from 'firebase/firestore'
import { db } from './firebase'
import type { Story, ApiResponse } from '@/types'

const COLLECTION_NAME = 'stories'

/**
 * Get all stories
 */
export const getAllStories = async (): Promise<ApiResponse<Story[]>> => {
  try {
    const q = query(collection(db, COLLECTION_NAME), orderBy('order', 'asc'))
    const querySnapshot = await getDocs(q)

    const stories: Story[] = querySnapshot.docs.map((doc) => {
      const data = doc.data()
      return {
        id: doc.id,
        seriesId: data.seriesId,
        title: data.title,
        order: data.order,
        createdAt: data.createdAt?.toDate() || new Date(),
        updatedAt: data.updatedAt?.toDate() || new Date(),
      }
    })

    return { data: stories, error: null, success: true }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to fetch stories'
    console.error('Error fetching stories:', error)
    return { data: null, error: errorMessage, success: false }
  }
}

/**
 * Get stories by series ID
 */
export const getStoriesBySeriesId = async (seriesId: string): Promise<ApiResponse<Story[]>> => {
  try {
    const q = query(
      collection(db, COLLECTION_NAME),
      where('seriesId', '==', seriesId),
      orderBy('order', 'asc')
    )
    const querySnapshot = await getDocs(q)

    const stories: Story[] = querySnapshot.docs.map((doc) => {
      const data = doc.data()
      return {
        id: doc.id,
        seriesId: data.seriesId,
        title: data.title,
        order: data.order,
        createdAt: data.createdAt?.toDate() || new Date(),
        updatedAt: data.updatedAt?.toDate() || new Date(),
      }
    })

    return { data: stories, error: null, success: true }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to fetch stories'
    console.error('Error fetching stories:', error)
    return { data: null, error: errorMessage, success: false }
  }
}

/**
 * Get story by ID
 */
export const getStoryById = async (id: string): Promise<ApiResponse<Story>> => {
  try {
    const docRef = doc(db, COLLECTION_NAME, id)
    const docSnap = await getDoc(docRef)

    if (!docSnap.exists()) {
      return { data: null, error: 'Story not found', success: false }
    }

    const data = docSnap.data()
    const story: Story = {
      id: docSnap.id,
      seriesId: data.seriesId,
      title: data.title,
      order: data.order,
      createdAt: data.createdAt?.toDate() || new Date(),
      updatedAt: data.updatedAt?.toDate() || new Date(),
    }

    return { data: story, error: null, success: true }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to fetch story'
    console.error('Error fetching story:', error)
    return { data: null, error: errorMessage, success: false }
  }
}

/**
 * Create new story
 */
export const createStory = async (
  seriesId: string,
  title: string,
  order: number
): Promise<ApiResponse<Story>> => {
  try {
    const now = Timestamp.now()
    const newStory = {
      seriesId,
      title,
      order,
      createdAt: now,
      updatedAt: now,
    }

    const docRef = await addDoc(collection(db, COLLECTION_NAME), newStory)

    const story: Story = {
      id: docRef.id,
      seriesId,
      title,
      order,
      createdAt: now.toDate(),
      updatedAt: now.toDate(),
    }

    return { data: story, error: null, success: true }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to create story'
    console.error('Error creating story:', error)
    return { data: null, error: errorMessage, success: false }
  }
}

/**
 * Update story
 */
export const updateStory = async (
  id: string,
  updates: Partial<Pick<Story, 'title' | 'order' | 'seriesId'>>
): Promise<ApiResponse<Story>> => {
  try {
    const docRef = doc(db, COLLECTION_NAME, id)
    const updateData = {
      ...updates,
      updatedAt: Timestamp.now(),
    }

    await updateDoc(docRef, updateData)

    const result = await getStoryById(id)
    return result
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to update story'
    console.error('Error updating story:', error)
    return { data: null, error: errorMessage, success: false }
  }
}

/**
 * Delete story
 */
export const deleteStory = async (id: string): Promise<ApiResponse<boolean>> => {
  try {
    const docRef = doc(db, COLLECTION_NAME, id)
    await deleteDoc(docRef)

    return { data: true, error: null, success: true }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to delete story'
    console.error('Error deleting story:', error)
    return { data: false, error: errorMessage, success: false }
  }
}
