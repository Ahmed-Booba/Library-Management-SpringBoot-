"use client"

import type React from "react"

import { useState, useMemo, useEffect } from "react"
import Link from "next/link"
import { Sidebar } from "@/components/sidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Plus, Pencil, Trash2, Search } from "lucide-react"
import { useLibraryStore, type Book } from "@/lib/store"
import { BookDialog } from "@/components/book-dialog"
import { BookDetailDialog } from "@/components/book-detail-dialog"
import { AuthorDialog } from "@/components/author-dialog"
import { PublisherDialog } from "@/components/publisher-dialog"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card"

export default function BooksPage() {
  const books = useLibraryStore((state) => state.books)
  const authors = useLibraryStore((state) => state.authors)
  const deleteBook = useLibraryStore((state) => state.deleteBook)
  const fetchBooks = useLibraryStore((state) => state.fetchBooks)
  const fetchAuthors = useLibraryStore((state) => state.fetchAuthors)
  const fetchPublishers = useLibraryStore((state) => state.fetchPublishers)

  useEffect(() => {
    fetchBooks()
    fetchAuthors()
    fetchPublishers()
  }, [])

  const [dialogOpen, setDialogOpen] = useState(false)
  const [selectedBook, setSelectedBook] = useState<Book | undefined>()
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)
  const [bookToDelete, setBookToDelete] = useState<string | null>(null)
  const [detailDialogOpen, setDetailDialogOpen] = useState(false)
  const [bookToView, setBookToView] = useState<Book | null>(null)

  const [authorDialogOpen, setAuthorDialogOpen] = useState(false)
  const [publisherDialogOpen, setPublisherDialogOpen] = useState(false)

  const [searchQuery, setSearchQuery] = useState("")
  const [categoryFilter, setCategoryFilter] = useState<string>("all")
  const [authorFilter, setAuthorFilter] = useState<string>("all")

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const author = authors.find((a) => a.id === book.authorId)
      const matchesSearch =
        searchQuery === "" ||
        book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        book.isbn.toLowerCase().includes(searchQuery.toLowerCase()) ||
        author?.name.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesCategory = categoryFilter === "all" || book.category === categoryFilter
      // authorFilter is string "all" or number ID. book.authorId is number.
      const matchesAuthor = authorFilter === "all" || book.authorId.toString() === authorFilter

      return matchesSearch && matchesCategory && matchesAuthor
    })
  }, [books, authors, searchQuery, categoryFilter, authorFilter])

  const categories = Array.from(new Set(books.map((book) => book.category)))

  const handleEdit = (book: Book, e: React.MouseEvent) => {
    e.stopPropagation()
    setSelectedBook(book)
    setDialogOpen(true)
  }

  const handleAdd = () => {
    setSelectedBook(undefined)
    setDialogOpen(true)
  }

  // Use ISBN for deletion
  const handleDeleteClick = (isbn: string, e: React.MouseEvent) => {
    e.stopPropagation()
    setBookToDelete(isbn)
    setDeleteDialogOpen(true)
  }

  const handleDeleteConfirm = () => {
    if (bookToDelete) {
      deleteBook(bookToDelete)
      setBookToDelete(null)
    }
    setDeleteDialogOpen(false)
  }

  const handleViewBook = (book: Book) => {
    setBookToView(book)
    setDetailDialogOpen(true)
  }

  return (
    <div className="flex">
      <Sidebar />
      <main className="flex-1 overflow-auto">
        <div className="border-b border-border bg-card">
          <div className="px-8 py-6 flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-balance text-foreground">Books</h1>
              <p className="mt-2 text-sm text-muted-foreground">Manage your library collection</p>
            </div>
            <div className="flex gap-2">
              <Button onClick={() => setAuthorDialogOpen(true)} variant="outline">
                <Plus className="mr-2 h-4 w-4" />
                Add Author
              </Button>
              <Button onClick={() => setPublisherDialogOpen(true)} variant="outline">
                <Plus className="mr-2 h-4 w-4" />
                Add Publisher
              </Button>
              <Button onClick={handleAdd}>
                <Plus className="mr-2 h-4 w-4" />
                Add Book
              </Button>
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder="Search by title, ISBN, or author..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 bg-background"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full md:w-[180px] bg-background">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories.map((category) => (
                  <SelectItem key={category} value={category}>
                    {category}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select value={authorFilter} onValueChange={setAuthorFilter}>
              <SelectTrigger className="w-full md:w-[180px] bg-background">
                <SelectValue placeholder="Author" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Authors</SelectItem>
                {authors.map((author) => (
                  <SelectItem key={author.id} value={author.id.toString()}>
                    {author.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="mb-4">
            <p className="text-sm text-muted-foreground">
              Showing {filteredBooks.length} of {books.length} books
            </p>
          </div>

          {filteredBooks.length === 0 ? (
            <Card>
              <CardContent className="flex items-center justify-center py-12">
                <p className="text-muted-foreground">No books found matching your criteria</p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredBooks.map((book) => {
                const author = authors.find((a) => a.id === book.authorId)
                return (
                  <Card
                    key={book.id}
                    className="group cursor-pointer overflow-hidden transition-all hover:shadow-lg hover:scale-[1.02]"
                    onClick={() => handleViewBook(book)}
                  >
                    <CardContent className="p-0">
                      <div className="aspect-[3/4] relative overflow-hidden bg-muted">
                        <img
                          src={book.coverImage || "/placeholder.svg?height=400&width=300&query=book cover"}
                          alt={book.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Button
                            variant="secondary"
                            size="icon"
                            className="h-8 w-8 shadow-lg"
                            onClick={(e) => handleEdit(book, e)}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="secondary"
                            size="icon"
                            className="h-8 w-8 shadow-lg"
                            onClick={(e) => handleDeleteClick(book.isbn, e)}
                          >
                            <Trash2 className="h-4 w-4 text-destructive" />
                          </Button>
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-semibold text-lg text-balance text-foreground line-clamp-2 mb-1">
                          {book.title}
                        </h3>
                        <Link
                          href="/authors"
                          onClick={(e) => e.stopPropagation()}
                          className="text-sm text-muted-foreground hover:text-primary hover:underline transition-colors"
                        >
                          {author?.name}
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          )}
        </div>
      </main>

      <BookDialog open={dialogOpen} onOpenChange={setDialogOpen} book={selectedBook} />
      <BookDetailDialog open={detailDialogOpen} onOpenChange={setDetailDialogOpen} book={bookToView} />
      <AuthorDialog open={authorDialogOpen} onOpenChange={setAuthorDialogOpen} />
      <PublisherDialog open={publisherDialogOpen} onOpenChange={setPublisherDialogOpen} />

      <AlertDialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the book from your library.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDeleteConfirm}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
