"use client"

import { create } from "zustand"

const API_URL = "http://localhost:8081/api"

export type Book = {
  id: number
  title: string
  authorId: number
  publisherId: number
  isbn: string
  price: number
  quantity: number
  category: string
  coverImage?: string
  // Optional fields for UI compatibility if needed, but not in backend
  authorName?: string
  publisherName?: string
}

export type Author = {
  id: number
  name: string
  email: string
  bio?: string
}

export type Publisher = {
  id: number
  name: string
  address: string
}

type LibraryStore = {
  books: Book[]
  authors: Author[]
  publishers: Publisher[]
  isLoading: boolean
  error: string | null

  fetchBooks: () => Promise<void>
  fetchAuthors: () => Promise<void>
  fetchPublishers: () => Promise<void>

  addBook: (book: Omit<Book, "id">) => Promise<void>
  deleteBook: (isbn: string) => Promise<void> // Backend uses ISBN for delete

  addAuthor: (author: Omit<Author, "id">) => Promise<void>
  addPublisher: (publisher: Omit<Publisher, "id">) => Promise<void>
}

export const useLibraryStore = create<LibraryStore>((set, get) => ({
  books: [],
  authors: [],
  publishers: [],
  isLoading: false,
  error: null,

  fetchBooks: async () => {
    set({ isLoading: true })
    try {
      const response = await fetch(`${API_URL}/books/getAll`)
      if (!response.ok) throw new Error("Failed to fetch books")
      const data = await response.json()
      // Map backend nested objects to frontend flat structure
      const books = data.map((book: any) => ({
        ...book,
        authorId: book.author?.id,
        publisherId: book.publisher?.id,
        authorName: book.author?.name,
        publisherName: book.publisher?.name,
      }))
      set({ books, isLoading: false })
    } catch (error) {
      set({ error: (error as Error).message, isLoading: false })
    }
  },

  fetchAuthors: async () => {
    try {
      const response = await fetch(`${API_URL}/author/getAll`)
      if (!response.ok) throw new Error("Failed to fetch authors")
      const authors = await response.json()
      set({ authors })
    } catch (error) {
      console.error(error)
    }
  },

  fetchPublishers: async () => {
    try {
      const response = await fetch(`${API_URL}/publisher/getAll`)
      if (!response.ok) throw new Error("Failed to fetch publishers")
      const publishers = await response.json()
      set({ publishers })
    } catch (error) {
      console.error(error)
    }
  },

  addBook: async (bookData) => {
    try {
      const response = await fetch(`${API_URL}/books/saveBook`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookData),
      })
      if (!response.ok) throw new Error("Failed to add book")
      // Refresh list
      get().fetchBooks()
    } catch (error) {
      console.error(error)
    }
  },

  deleteBook: async (isbn) => {
    try {
      const response = await fetch(`${API_URL}/books/deleteBook/${isbn}`, {
        method: "DELETE",
      })
      if (!response.ok) throw new Error("Failed to delete book")
      get().fetchBooks()
    } catch (error) {
      console.error(error)
    }
  },

  addAuthor: async (authorData) => {
    try {
      const response = await fetch(`${API_URL}/author/saveAuthor`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(authorData),
      })
      if (!response.ok) throw new Error("Failed to add author")
      get().fetchAuthors()
    } catch (error) {
      console.error(error)
    }
  },

  addPublisher: async (publisherData) => {
    try {
      const response = await fetch(`${API_URL}/publisher/savePublisher`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(publisherData),
      })
      if (!response.ok) throw new Error("Failed to add publisher")
      get().fetchPublishers()
    } catch (error) {
      console.error(error)
    }
  }

}))
