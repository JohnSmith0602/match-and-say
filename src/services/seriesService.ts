import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  Timestamp,
} from 'firebase/firestore'
import { db } from './firebase'
import type { Series, ApiResponse } from '@/types'

const COLLECTION_NAME = 'series'

/**
 * Get all series
 */
export const getAllSeries = async (): Promise<ApiResponse<Series[]>> => {
  try {
    const q = query(collection(db, COLLECTION_NAME), orderBy('order', 'asc'))
    const querySnapshot = await getDocs(q)

    const series: Series[] = querySnapshot.docs.map((doc) => {
      const data = doc.data()
      return {
        id: doc.id,
        name: data.name,
        order: data.order,
        createdAt: data.createdAt?.toDate() || new Date(),
        updatedAt: data.updatedAt?.toDate() || new Date(),
      }
    })

    return { data: series, error: null, success: true }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to fetch series'
    console.error('Error fetching series:', error)
    return { data: null, error: errorMessage, success: false }
  }
}

/**
 * Get series by ID
 */
export const getSeriesById = async (id: string): Promise<ApiResponse<Series>> => {
  try {
    const docRef = doc(db, COLLECTION_NAME, id)
    const docSnap = await getDoc(docRef)

    if (!docSnap.exists()) {
      return { data: null, error: 'Series not found', success: false }
    }

    const data = docSnap.data()
    const series: Series = {
      id: docSnap.id,
      name: data.name,
      order: data.order,
      createdAt: data.createdAt?.toDate() || new Date(),
      updatedAt: data.updatedAt?.toDate() || new Date(),
    }

    return { data: series, error: null, success: true }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to fetch series'
    console.error('Error fetching series:', error)
    return { data: null, error: errorMessage, success: false }
  }
}

/**
 * Create new series
 */
export const createSeries = async (
  name: string,
  order: number
): Promise<ApiResponse<Series>> => {
  try {
    const now = Timestamp.now()
    const newSeries = {
      name,
      order,
      createdAt: now,
      updatedAt: now,
    }

    const docRef = await addDoc(collection(db, COLLECTION_NAME), newSeries)

    const series: Series = {
      id: docRef.id,
      name,
      order,
      createdAt: now.toDate(),
      updatedAt: now.toDate(),
    }

    return { data: series, error: null, success: true }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to create series'
    console.error('Error creating series:', error)
    return { data: null, error: errorMessage, success: false }
  }
}

/**
 * Update series
 */
export const updateSeries = async (
  id: string,
  updates: Partial<Pick<Series, 'name' | 'order'>>
): Promise<ApiResponse<Series>> => {
  try {
    const docRef = doc(db, COLLECTION_NAME, id)
    const updateData = {
      ...updates,
      updatedAt: Timestamp.now(),
    }

    await updateDoc(docRef, updateData)

    const result = await getSeriesById(id)
    return result
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to update series'
    console.error('Error updating series:', error)
    return { data: null, error: errorMessage, success: false }
  }
}

/**
 * Delete series
 */
export const deleteSeries = async (id: string): Promise<ApiResponse<boolean>> => {
  try {
    const docRef = doc(db, COLLECTION_NAME, id)
    await deleteDoc(docRef)

    return { data: true, error: null, success: true }
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : 'Failed to delete series'
    console.error('Error deleting series:', error)
    return { data: false, error: errorMessage, success: false }
  }
}
