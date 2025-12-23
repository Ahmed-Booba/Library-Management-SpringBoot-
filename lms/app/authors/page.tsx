"use client"

import { Sidebar } from "@/components/sidebar"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { BookOpen } from "lucide-react"
import { useLibraryStore } from "@/lib/store"
import { useEffect, useState } from "react"

export default function AuthorsPage() {
  const authors = useLibraryStore((state) => state.authors)
  const books = useLibraryStore((state) => state.books)
  const fetchAuthors = useLibraryStore((state) => state.fetchAuthors)
  const fetchBooks = useLibraryStore((state) => state.fetchBooks)
  const [selectedAuthor, setSelectedAuthor] = useState<number | null>(null)

  useEffect(() => {
    fetchAuthors()
    fetchBooks()
  }, [])

  const getAuthorBooks = (authorId: number) => {
    return books.filter((book) => book.authorId === authorId)
  }

  const selectedAuthorData = authors.find((a) => a.id === selectedAuthor)
  const selectedAuthorBooks = selectedAuthor ? getAuthorBooks(selectedAuthor) : []

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <div className="border-b border-border bg-card">
          <div className="px-8 py-6">
            <h1 className="text-3xl font-bold text-balance text-foreground">Authors</h1>
            <p className="mt-2 text-sm text-muted-foreground">Browse and view author information</p>
          </div>
        </div>

        <div className="p-8">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {authors.map((author) => {
              const authorBooks = getAuthorBooks(author.id)
              return (
                <Card
                  key={author.id}
                  className="cursor-pointer transition-colors hover:border-primary"
                  onClick={() => setSelectedAuthor(author.id)}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-foreground">{author.name}</CardTitle>
                      <Badge variant="secondary" className="ml-2">
                        {authorBooks.length} {authorBooks.length === 1 ? "book" : "books"}
                      </Badge>
                    </div>
                    <CardDescription>{author.bio}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <p className="text-sm font-medium text-muted-foreground">Books:</p>
                      <div className="space-y-1">
                        {authorBooks.slice(0, 3).map((book) => (
                          <div key={book.id} className="flex items-center gap-2 text-sm">
                            <BookOpen className="h-3 w-3 text-muted-foreground" />
                            <span className="text-foreground">{book.title}</span>
                          </div>
                        ))}
                        {authorBooks.length > 3 && (
                          <p className="text-xs text-muted-foreground">+{authorBooks.length - 3} more</p>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </main>

      {selectedAuthor && selectedAuthorData && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
          <Card className="w-full max-w-2xl mx-4 max-h-[90vh] overflow-auto">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                  <CardTitle className="text-2xl text-foreground">{selectedAuthorData.name}</CardTitle>
                  <CardDescription className="mt-2">{selectedAuthorData.bio}</CardDescription>
                </div>
                <Button variant="ghost" size="icon" onClick={() => setSelectedAuthor(null)}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4"
                  >
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </svg>
                </Button>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">Books by {selectedAuthorData.name}</h3>
                  <div className="space-y-3">
                    {selectedAuthorBooks.map((book) => (
                      <div
                        key={book.id}
                        className="flex items-start justify-between rounded-lg border border-border bg-muted/50 p-4"
                      >
                        <div className="space-y-1">
                          <p className="font-medium text-foreground">{book.title}</p>
                          <p className="text-sm text-muted-foreground">ISBN: {book.isbn}</p>
                          <div className="flex items-center gap-2">
                            <Badge variant="outline">{book.category}</Badge>
                            <span className="text-xs text-muted-foreground">Qty: {book.quantity}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-foreground">${book.price.toFixed(2)}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-t border-border pt-4">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <p className="text-2xl font-bold text-foreground">{selectedAuthorBooks.length}</p>
                      <p className="text-sm text-muted-foreground">Total Books</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">
                        {selectedAuthorBooks.reduce((sum, book) => sum + book.quantity, 0)}
                      </p>
                      <p className="text-sm text-muted-foreground">Total Copies</p>
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-foreground">
                        ${selectedAuthorBooks.reduce((sum, book) => sum + book.price * book.quantity, 0).toFixed(2)}
                      </p>
                      <p className="text-sm text-muted-foreground">Total Value</p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}
